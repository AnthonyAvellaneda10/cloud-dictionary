import { useState, useEffect, useCallback } from 'react';
import { HistoryItem } from '../types';
import { loadHistory, saveHistory, clearHistory as clearStoredHistory } from '../utils';

interface UseHistoryReturn {
  history: HistoryItem[];
  isLoading: boolean;
  setHistory: (items: HistoryItem[]) => void;
  clearHistory: () => void;
}

export function useHistory(): UseHistoryReturn {
  const [history, setHistoryState] = useState<HistoryItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const items = loadHistory();
    setHistoryState(items);
    setIsLoading(false);
  }, []);

  const setHistory = useCallback((items: HistoryItem[]) => {
    setHistoryState(items);
    saveHistory(items);
  }, []);

  const clearHistory = useCallback(() => {
    setHistoryState([]);
    clearStoredHistory();
  }, []);

  return { history, isLoading, setHistory, clearHistory };
}
