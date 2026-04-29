import { useState } from 'react';
import { motion } from 'motion/react';
import { ChevronDown, Tag, ExternalLink } from 'lucide-react';
import { ServiceResult } from '../../types';
import { ProviderBadge } from './ProviderBadge';

interface ResultCardProps {
  result: ServiceResult;
  index: number;
}

export function ResultCard({ result, index }: ResultCardProps) {
  const [expanded, setExpanded] = useState(false);
  const definitionText = result.definition || '';
  const shortDefinition = definitionText.slice(0, 180);
  const isLong = definitionText.length > 180;

  return (
    <motion.article
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.06, ease: 'easeOut' }}
      className="group relative bg-card border border-border rounded-2xl p-5 sm:p-6 hover:border-blue-200 dark:hover:border-blue-900 hover:shadow-lg hover:shadow-blue-500/5 transition-all duration-300"
      aria-label={`${result.name} - ${result.provider} ${result.category}`}
    >
      {/* Header */}
      <div className="flex items-start justify-between gap-3 mb-3">
        <div className="flex items-start gap-3 min-w-0">
          <div className="flex flex-col gap-2 min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="text-foreground truncate" style={{ fontWeight: 600, fontSize: '1rem' }}>
                {result.name}
                {result.acronym && result.acronym !== result.name && (
                  <span className="ml-2 text-muted-foreground" style={{ fontWeight: 400, fontSize: '0.875rem' }}>
                    ({result.acronym})
                  </span>
                )}
              </h3>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <ProviderBadge provider={result.provider} />
              <span className="inline-flex items-center gap-1 text-xs text-muted-foreground bg-muted px-2.5 py-0.5 rounded-full border border-transparent" style={{ fontWeight: 500 }}>
                {result.category}
              </span>
              {result.launched && (
                <span className="text-xs text-muted-foreground" style={{ fontWeight: 400 }}>
                  Since {result.launched}
                </span>
              )}
            </div>
          </div>
        </div>

        {result.link && (
          <a
            href={result.link}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Open ${result.name} documentation`}
            className="flex-shrink-0 w-8 h-8 flex items-center justify-center rounded-lg text-muted-foreground hover:text-blue-500 hover:bg-blue-50 dark:hover:bg-blue-950/40 transition-colors opacity-0 group-hover:opacity-100 focus-visible:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <ExternalLink className="w-4 h-4" />
          </a>
        )}
      </div>

      {/* Definition */}
      <div className="mb-4">
        <p className="text-muted-foreground leading-relaxed" style={{ fontSize: '0.9rem' }}>
          {expanded || !isLong ? definitionText : `${shortDefinition}...`}
        </p>
        {isLong && (
          <button
            type="button"
            onClick={() => setExpanded((v) => !v)}
            aria-expanded={expanded}
            className="inline-flex items-center gap-1 mt-2 text-sm text-blue-500 hover:text-blue-600 dark:hover:text-blue-400 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded"
            style={{ fontWeight: 500 }}
          >
            {expanded ? 'Show less' : 'Read more'}
            <motion.div
              animate={{ rotate: expanded ? 180 : 0 }}
              transition={{ duration: 0.2 }}
            >
              <ChevronDown className="w-4 h-4" />
            </motion.div>
          </button>
        )}
      </div>

      {/* Tags */}
      {result.tags && result.tags.length > 0 && (
        <div className="flex flex-wrap items-center gap-1.5">
          <Tag className="w-3.5 h-3.5 text-muted-foreground flex-shrink-0" aria-hidden="true" />
          {result.tags.slice(0, 6).map((tag) => (
            <span
              key={tag}
              className="text-xs px-2 py-0.5 rounded-md bg-muted text-muted-foreground border border-border"
              style={{ fontWeight: 400 }}
            >
              {tag}
            </span>
          ))}
        </div>
      )}
    </motion.article>
  );
}
