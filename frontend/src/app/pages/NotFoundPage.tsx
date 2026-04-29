import { useNavigate } from 'react-router';
import { motion } from 'motion/react';
import { Cloud, ArrowLeft, Search } from 'lucide-react';

export default function NotFoundPage() {
  const navigate = useNavigate();

  return (
    <main className="flex-1 flex items-center justify-center px-4 py-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center max-w-md"
      >
        {/* Illustration */}
        <div className="relative inline-flex items-center justify-center mb-8">
          <div className="w-24 h-24 rounded-3xl bg-gradient-to-br from-blue-500/10 to-indigo-500/10 border border-blue-200/50 dark:border-blue-900/50 flex items-center justify-center">
            <Cloud className="w-12 h-12 text-blue-400" aria-hidden="true" />
          </div>
          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute -top-2 -right-2 w-8 h-8 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white shadow-md shadow-blue-500/30"
            aria-hidden="true"
          >
            <span style={{ fontSize: '1rem' }}>?</span>
          </motion.div>
        </div>

        <h1
          className="text-foreground mb-3"
          style={{ fontWeight: 800, fontSize: '2rem', letterSpacing: '-0.025em' }}
        >
          Page not found
        </h1>
        <p className="text-muted-foreground mb-8" style={{ lineHeight: 1.65 }}>
          The page you're looking for doesn't exist or has been moved. Let's get you back on track.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-border bg-background text-foreground text-sm hover:bg-accent transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            style={{ fontWeight: 600 }}
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            Go back
          </button>
          <button
            type="button"
            onClick={() => navigate('/search')}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-blue-500 to-indigo-600 text-white text-sm shadow-md shadow-blue-500/20 hover:shadow-blue-500/30 hover:scale-[1.02] transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            style={{ fontWeight: 600 }}
          >
            <Search className="w-4 h-4" aria-hidden="true" />
            Search services
          </button>
        </div>
      </motion.div>
    </main>
  );
}
