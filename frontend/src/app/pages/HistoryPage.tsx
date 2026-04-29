import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router';
import { motion, AnimatePresence } from 'motion/react';
import { History, Trash2, Search, Clock } from 'lucide-react';
import { getHistory } from '../../services/api';
import { HistoryItem } from '../../types';
import { HistoryList } from '../components/HistoryList';
import { EmptyState } from '../components/EmptyState';
import { SkeletonList } from '../components/SkeletonCard';

export default function HistoryPage() {
  const navigate = useNavigate();
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [pageCursors, setPageCursors] = useState<(string | null)[]>([null]);
  const [currentPage, setCurrentPage] = useState(0);
  const [totalResults, setTotalResults] = useState(0);
  const [totalUniqueTerms, setTotalUniqueTerms] = useState(0);

  // Set title on mount
  useEffect(() => {
    document.title = 'Search History — Cloud Dictionary';
    return () => {
      document.title = 'Cloud Dictionary';
    };
  }, []);

  // Fetch data when currentPage changes
  useEffect(() => {
    let mounted = true;
    setIsLoading(true);
    
    getHistory(pageCursors[currentPage])
      .then((data) => {
        if (mounted) {
          setHistory(data.items);
          if (data.totalResults !== undefined) setTotalResults(data.totalResults);
          if (data.totalUniqueTerms !== undefined) setTotalUniqueTerms(data.totalUniqueTerms);
          
          // Store nextCursor if we are at the end of the known pages
          if (currentPage === pageCursors.length - 1 && data.nextCursor) {
            setPageCursors(prev => {
              const newCursors = [...prev];
              newCursors[currentPage + 1] = data.nextCursor;
              return newCursors;
            });
          }
          
          setIsLoading(false);
        }
      })
      .catch((err) => {
        console.error(err);
        if (mounted) setIsLoading(false);
      });

    return () => {
      mounted = false;
    };
  }, [currentPage]);

  function handleSelectItem(query: string) {
    navigate(`/search?q=${encodeURIComponent(query)}`);
  }

  function handleClear() {
    if (window.confirm('Are you sure you want to clear all search history locally?')) {
      setHistory([]);
      setPageCursors([null]);
      setCurrentPage(0);
    }
  }

  return (
    <main className="flex-1 max-w-4xl mx-auto w-full px-4 sm:px-6 py-10 sm:py-14">
      {/* Page header */}
      <motion.div
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="flex items-start justify-between gap-4 mb-8"
      >
        <div>
          <h1
            className="text-foreground mb-1.5"
            style={{ fontWeight: 800, fontSize: 'clamp(1.5rem, 4vw, 2rem)', letterSpacing: '-0.025em' }}
          >
            Search History
          </h1>
          <p className="text-muted-foreground" style={{ fontSize: '0.9375rem' }}>
            {history.length > 0
              ? `${history.length} previous search${history.length !== 1 ? 'es' : ''} — click any to search again`
              : 'Your search history will appear here'}
          </p>
        </div>

        <AnimatePresence>
          {history.length > 0 && (
            <motion.button
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              type="button"
              onClick={handleClear}
              aria-label="Clear all history"
              className="flex-shrink-0 inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-border bg-background text-muted-foreground hover:text-red-500 hover:border-red-200 dark:hover:border-red-900 hover:bg-red-50 dark:hover:bg-red-950/20 text-sm transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              style={{ fontWeight: 500 }}
            >
              <Trash2 className="w-4 h-4" aria-hidden="true" />
              <span className="hidden sm:inline">Clear all</span>
            </motion.button>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Stats row */}
      <AnimatePresence>
        {history.length > 0 && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="mb-6 overflow-hidden"
          >
            <div className="flex flex-wrap gap-4 p-4 rounded-2xl bg-muted/50 border border-border">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-blue-100 dark:bg-blue-950/40 flex items-center justify-center">
                  <History className="w-4 h-4 text-blue-500" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-foreground" style={{ fontWeight: 600, fontSize: '0.9375rem' }}>{totalUniqueTerms}</p>
                  <p className="text-muted-foreground" style={{ fontSize: '0.75rem' }}>Total searches</p>
                </div>
              </div>
              <div className="w-px bg-border self-stretch hidden sm:block" aria-hidden="true" />
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-violet-100 dark:bg-violet-950/40 flex items-center justify-center">
                  <Clock className="w-4 h-4 text-violet-500" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-foreground" style={{ fontWeight: 600, fontSize: '0.9375rem' }}>
                    {new Date(history[0]?.SK).toLocaleDateString('en-US', {
                      month: 'short',
                      day: 'numeric',
                    })}
                  </p>
                  <p className="text-muted-foreground" style={{ fontSize: '0.75rem' }}>Last search</p>
                </div>
              </div>
              <div className="w-px bg-border self-stretch hidden sm:block" aria-hidden="true" />
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-green-100 dark:bg-green-950/40 flex items-center justify-center">
                  <Search className="w-4 h-4 text-green-500" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-foreground" style={{ fontWeight: 600, fontSize: '0.9375rem' }}>
                    {totalResults}
                  </p>
                  <p className="text-muted-foreground" style={{ fontSize: '0.75rem' }}>Total results</p>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Content */}
      {isLoading ? (
        <div aria-label="Loading history..." aria-busy="true">
          <SkeletonList count={4} />
        </div>
      ) : history.length === 0 ? (
        <EmptyState
          icon={<History className="w-7 h-7" />}
          title="No search history yet"
          description="Your previous searches will appear here. Start by searching for a cloud service."
          action={
            <button
              type="button"
              onClick={() => navigate('/search')}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-blue-500 to-indigo-600 text-white text-sm shadow-md shadow-blue-500/20 hover:shadow-blue-500/30 hover:scale-[1.02] transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              style={{ fontWeight: 600 }}
            >
              <Search className="w-4 h-4" aria-hidden="true" />
              Go to Search
            </button>
          }
        />
      ) : (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
          aria-live="polite"
        >
          <HistoryList items={history} onSelectItem={handleSelectItem} />
          
          {/* Pagination Controls */}
          {(pageCursors.length > 1 || currentPage > 0) && (
            <div className="mt-8 flex items-center justify-between border-t border-border pt-6">
              <button
                type="button"
                disabled={currentPage === 0 || isLoading}
                onClick={() => setCurrentPage(p => p - 1)}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-border bg-background text-sm font-medium hover:bg-muted disabled:opacity-50 disabled:cursor-not-allowed transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring text-foreground"
              >
                Anterior
              </button>
              <span className="text-sm font-medium text-muted-foreground">
                Página {currentPage + 1}
              </span>
              <button
                type="button"
                disabled={currentPage >= pageCursors.length - 1 || isLoading}
                onClick={() => setCurrentPage(p => p + 1)}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-border bg-background text-sm font-medium hover:bg-muted disabled:opacity-50 disabled:cursor-not-allowed transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring text-foreground"
              >
                Siguiente
              </button>
            </div>
          )}
        </motion.div>
      )}
    </main>
  );
}
