import { useState, useCallback, useRef } from 'react';
import { ServiceResult, SearchStatus } from '../types';
import { searchService } from '../services/api';
import { addToHistory, loadHistory } from '../utils';
import { HistoryItem } from '../types';

interface UseSearchReturn {
  query: string;
  results: ServiceResult[];
  status: SearchStatus;
  error: string | null;
  totalResults: number;
  setQuery: (q: string) => void;
  handleSearch: (q?: string) => Promise<void>;
  clearResults: () => void;
}

export function useSearch(onHistoryUpdate?: (history: HistoryItem[]) => void): UseSearchReturn {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<ServiceResult[]>([]);
  const [status, setStatus] = useState<SearchStatus>('idle');
  const [error, setError] = useState<string | null>(null);
  const [totalResults, setTotalResults] = useState(0);
  const abortRef = useRef<AbortController | null>(null);

  const handleSearch = useCallback(
    async (overrideQuery?: string) => {
      const searchQuery = overrideQuery ?? query;
      if (!searchQuery.trim()) return;

      // Cancel any in-flight request
      abortRef.current?.abort();
      abortRef.current = new AbortController();

      setStatus('loading');
      setError(null);

      try {
        const response = await searchService(searchQuery.trim());
        setResults(response.results);
        setTotalResults(response.total);
        setStatus('success');

        // Persist to history
        const currentHistory = loadHistory();
        const updated = addToHistory(currentHistory, searchQuery.trim(), response.total);
        onHistoryUpdate?.(updated);
      } catch (err: unknown) {
        if ((err as { name?: string })?.name === 'AbortError') return;
        setError('Failed to fetch results. Please try again.');
        setStatus('error');
      }
    },
    [query, onHistoryUpdate]
  );

  const clearResults = useCallback(() => {
    setResults([]);
    setStatus('idle');
    setError(null);
    setQuery('');
    setTotalResults(0);
  }, []);

  return {
    query,
    results,
    status,
    error,
    totalResults,
    setQuery,
    handleSearch,
    clearResults,
  };
}
