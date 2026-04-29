import { motion } from 'motion/react';

function Shimmer({ className }: { className: string }) {
  return (
    <div className={`relative overflow-hidden bg-muted rounded ${className}`}>
      <motion.div
        className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 dark:via-white/5 to-transparent"
        initial={{ x: '-100%' }}
        animate={{ x: '100%' }}
        transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }}
        aria-hidden="true"
      />
    </div>
  );
}

export function SkeletonCard() {
  return (
    <div
      className="bg-card border border-border rounded-2xl p-5 sm:p-6 space-y-4"
      aria-hidden="true"
      role="presentation"
    >
      {/* Header */}
      <div className="flex items-start justify-between gap-3">
        <div className="flex flex-col gap-2 flex-1">
          <Shimmer className="h-5 w-48 max-w-[60%]" />
          <div className="flex gap-2">
            <Shimmer className="h-5 w-16 rounded-full" />
            <Shimmer className="h-5 w-20 rounded-full" />
          </div>
        </div>
        <Shimmer className="h-8 w-8 rounded-lg flex-shrink-0" />
      </div>

      {/* Definition lines */}
      <div className="space-y-2">
        <Shimmer className="h-4 w-full" />
        <Shimmer className="h-4 w-[92%]" />
        <Shimmer className="h-4 w-[85%]" />
        <Shimmer className="h-4 w-[70%]" />
      </div>

      {/* Tags */}
      <div className="flex gap-2 flex-wrap">
        {[1, 2, 3, 4].map((i) => (
          <Shimmer key={i} className={`h-5 rounded-md ${i === 1 ? 'w-14' : i === 2 ? 'w-20' : i === 3 ? 'w-16' : 'w-12'}`} />
        ))}
      </div>
    </div>
  );
}

export function SkeletonList({ count = 3 }: { count?: number }) {
  return (
    <div className="space-y-4" aria-label="Loading results..." aria-busy="true">
      {Array.from({ length: count }).map((_, i) => (
        <SkeletonCard key={i} />
      ))}
    </div>
  );
}