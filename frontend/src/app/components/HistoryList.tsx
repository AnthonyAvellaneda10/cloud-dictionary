import { motion, AnimatePresence } from 'motion/react';
import { Clock, Search, Hash } from 'lucide-react';
import { HistoryItem } from '../../types';
import { formatTimestamp } from '../../utils';

interface HistoryListProps {
  items: HistoryItem[];
  onSelectItem?: (query: string) => void;
}

export function HistoryList({ items, onSelectItem }: HistoryListProps) {
  return (
    <div className="space-y-2" role="list" aria-label="Search history">
      <AnimatePresence initial={false}>
        {items.map((item, index) => (
          <motion.div
            key={item.term_id}
            role="listitem"
            initial={{ opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 8, height: 0 }}
            transition={{ duration: 0.2, delay: index * 0.04 }}
            className={`group flex items-center gap-4 p-4 rounded-xl border border-border bg-card hover:border-blue-200 dark:hover:border-blue-900 hover:shadow-sm transition-all duration-200 ${
              onSelectItem ? 'cursor-pointer' : ''
            }`}
            onClick={() => onSelectItem?.(item.user_input)}
            tabIndex={onSelectItem ? 0 : undefined}
            onKeyDown={(e) => {
              if (onSelectItem && (e.key === 'Enter' || e.key === ' ')) {
                e.preventDefault();
                onSelectItem(item.user_input);
              }
            }}
            aria-label={`Search for "${item.user_input}", ${item.result_count ?? 1} result${item.result_count !== 1 ? 's' : ''}, ${formatTimestamp(item.SK)}`}
          >
            {/* Icon */}
            <div className="w-9 h-9 rounded-xl bg-blue-50 dark:bg-blue-950/40 flex items-center justify-center flex-shrink-0 group-hover:bg-blue-100 dark:group-hover:bg-blue-950/60 transition-colors">
              <Search className="w-4 h-4 text-blue-500" aria-hidden="true" />
            </div>

            {/* Content */}
            <div className="flex-1 min-w-0">
              <p className="text-foreground truncate" style={{ fontWeight: 500, fontSize: '0.9375rem' }}>
                {item.user_input}
              </p>
              <div className="flex items-center gap-3 mt-0.5">
                <span className="flex items-center gap-1 text-xs text-muted-foreground">
                  <Clock className="w-3 h-3" aria-hidden="true" />
                  {formatTimestamp(item.SK)}
                </span>
                <span className="flex items-center gap-1 text-xs text-muted-foreground">
                  <Hash className="w-3 h-3" aria-hidden="true" />
                  {item.result_count ?? 1} result{item.result_count !== 1 ? 's' : ''}
                </span>
              </div>
            </div>

            {/* Arrow */}
            {onSelectItem && (
              <div className="flex-shrink-0 opacity-0 group-hover:opacity-100 transition-opacity">
                <Search className="w-4 h-4 text-blue-400" aria-hidden="true" />
              </div>
            )}
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
