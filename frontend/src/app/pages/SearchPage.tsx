import { useEffect, useRef, useState } from 'react';
import { useSearchParams, useNavigate } from 'react-router';
import { motion, AnimatePresence } from 'motion/react';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import { searchService } from '../../services/api';
import { ServiceResult } from '../../types';
import { SearchInput } from '../components/SearchInput';
import { ResultCard } from '../components/ResultCard';
import { SkeletonList } from '../components/SkeletonCard';
import { EmptyState } from '../components/EmptyState';
import { ErrorState } from '../components/ErrorState';
import { ProviderBadge } from '../components/ProviderBadge';
import { CloudProvider } from '../../types';

const PROVIDERS: CloudProvider[] = ['AWS', 'GCP', 'Azure'];

export default function SearchPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  const [activeProvider, setActiveProvider] = useState<CloudProvider | null>(null);
  const hasRunInitialSearch = useRef(false);

  const [query, setQuery] = useState('');
  const [results, setResults] = useState<ServiceResult[]>([]);
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [error, setError] = useState<string | null>(null);
  const [totalResults, setTotalResults] = useState(0);

  const handleSearch = async (overrideQuery?: string) => {
    const searchQuery = overrideQuery ?? query;
    if (!searchQuery.trim()) return;

    setStatus('loading');
    setError(null);

    try {
      const response = await searchService(searchQuery.trim());
      setResults(response.results);
      setTotalResults(response.total);
      setStatus('success');
    } catch (err: any) {
      setError('Failed to fetch results. Please try again.');
      setStatus('error');
    }
  };

  // Run initial search if query param exists
  useEffect(() => {
    const initialQuery = searchParams.get('q');
    if (initialQuery && !hasRunInitialSearch.current) {
      hasRunInitialSearch.current = true;
      setQuery(initialQuery);
      handleSearch(initialQuery);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function onSearch() {
    if (!query.trim()) return;
    setSearchParams({ q: query });
    setActiveProvider(null);
    handleSearch();
  }

  function onClear() {
    setResults([]);
    setStatus('idle');
    setError(null);
    setQuery('');
    setTotalResults(0);
    setSearchParams({});
    setActiveProvider(null);
    navigate('/search', { replace: true });
  }

  const filteredResults = activeProvider
    ? results.filter((r) => r.provider === activeProvider)
    : results;

  const showResults = status === 'success' && results.length > 0;
  const showEmpty = status === 'success' && results.length === 0;
  const showIdle = status === 'idle';

  return (
    <main className="flex-1 max-w-4xl mx-auto w-full px-4 sm:px-6 py-10 sm:py-14">
      {/* Page header */}
      <motion.div
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="mb-8"
      >
        <h1
          className="text-foreground mb-1.5"
          style={{ fontWeight: 800, fontSize: 'clamp(1.5rem, 4vw, 2rem)', letterSpacing: '-0.025em' }}
        >
          Search Services
        </h1>
        <p className="text-muted-foreground" style={{ fontSize: '0.9375rem' }}>
          Find definitions for cloud services across AWS, GCP, and Azure
        </p>
      </motion.div>

      {/* Search Input */}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.1 }}
        className="mb-6"
      >
        <label htmlFor="search-input" className="sr-only">
          Search cloud services
        </label>
        <SearchInput
          value={query}
          onChange={setQuery}
          onSearch={onSearch}
          isLoading={status === 'loading'}
          autoFocus
        />
      </motion.div>

      {/* Results header + filters */}
      <AnimatePresence>
        {showResults && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="mb-6 overflow-hidden"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <SlidersHorizontal className="w-4 h-4" aria-hidden="true" />
                <span>
                  <strong className="text-foreground" style={{ fontWeight: 600 }}>
                    {filteredResults.length}
                  </strong>{' '}
                  result{filteredResults.length !== 1 ? 's' : ''}
                  {totalResults !== filteredResults.length && (
                    <span> of {totalResults}</span>
                  )}{' '}
                  for <em className="not-italic text-foreground">"{searchParams.get('q')}"</em>
                </span>
              </div>

              {/* Provider filters */}
              <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter by provider">
                <span className="text-xs text-muted-foreground" style={{ fontWeight: 500 }}>Filter:</span>
                {PROVIDERS.map((provider) => {
                  const count = results.filter((r) => r.provider === provider).length;
                  if (count === 0) return null;
                  const isActive = activeProvider === provider;
                  return (
                    <button
                      key={provider}
                      type="button"
                      onClick={() => setActiveProvider(isActive ? null : provider)}
                      aria-pressed={isActive}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                        isActive
                          ? 'border-blue-400 dark:border-blue-700 bg-blue-50 dark:bg-blue-950/40'
                          : 'border-border bg-background hover:bg-accent'
                      }`}
                      style={{ fontWeight: 500 }}
                    >
                      <ProviderBadge provider={provider} size="sm" />
                      <span className="text-muted-foreground">({count})</span>
                      {isActive && <X className="w-3 h-3 text-muted-foreground" aria-label="Remove filter" />}
                    </button>
                  );
                })}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* States */}
      {status === 'loading' && <SkeletonList count={3} />}

      {showResults && (
        <div className="space-y-4" role="region" aria-label="Search results" aria-live="polite">
          {filteredResults.length === 0 ? (
            <EmptyState
              icon={<SlidersHorizontal className="w-7 h-7" />}
              title="No results for this filter"
              description={`No ${activeProvider} services match your search. Try removing the filter.`}
              action={
                <button
                  type="button"
                  onClick={() => setActiveProvider(null)}
                  className="px-4 py-2 rounded-xl bg-blue-50 dark:bg-blue-950/40 text-blue-600 dark:text-blue-400 text-sm hover:bg-blue-100 dark:hover:bg-blue-950/60 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  style={{ fontWeight: 600 }}
                >
                  Clear filter
                </button>
              }
            />
          ) : (
            filteredResults.map((result, i) => (
              <ResultCard key={result.id} result={result} index={i} />
            ))
          )}
        </div>
      )}

      {showEmpty && (
        <EmptyState
          icon={<Search className="w-7 h-7" />}
          title="No services found"
          description={`We couldn't find any cloud services matching "${query}". Try a different keyword or acronym.`}
          action={
            <button
              type="button"
              onClick={onClear}
              className="px-4 py-2 rounded-xl bg-muted hover:bg-accent text-foreground text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              style={{ fontWeight: 500 }}
            >
              Clear search
            </button>
          }
        />
      )}

      {status === 'error' && (
        <ErrorState message={error ?? undefined} onRetry={handleSearch} />
      )}

      {showIdle && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4, delay: 0.2 }}
          className="flex flex-col items-center justify-center py-20 text-center"
          aria-label="Search prompt"
        >
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500/10 to-indigo-500/10 border border-blue-200/50 dark:border-blue-900/50 flex items-center justify-center mb-5">
            <Search className="w-7 h-7 text-blue-500" aria-hidden="true" />
          </div>
          <p className="text-foreground mb-1.5" style={{ fontWeight: 600, fontSize: '1.0625rem' }}>
            Search for a cloud service
          </p>
          <p className="text-muted-foreground max-w-sm text-sm">
            Enter a service name, acronym, or category to find detailed definitions and descriptions.
          </p>
        </motion.div>
      )}
    </main>
  );
}