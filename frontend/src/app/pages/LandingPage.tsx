import { useNavigate } from 'react-router';
import { motion } from 'motion/react';
import { ArrowRight, Zap, Globe, History, Search, Cloud, ChevronRight } from 'lucide-react';

const FEATURES = [
  {
    icon: Zap,
    title: 'Lightning Fast Search',
    description:
      'Instantly find definitions for any cloud service across all major providers. No delays, no waiting.',
    color: 'from-yellow-400 to-orange-500',
    bg: 'bg-orange-50 dark:bg-orange-950/30',
    iconColor: 'text-orange-500',
  },
  {
    icon: Globe,
    title: 'Multi-Cloud Support',
    description:
      'Comprehensive coverage of AWS, Google Cloud Platform, and Microsoft Azure services — all in one place.',
    color: 'from-blue-400 to-indigo-600',
    bg: 'bg-blue-50 dark:bg-blue-950/30',
    iconColor: 'text-blue-500',
  },
  {
    icon: History,
    title: 'Search History',
    description:
      'Your previous searches are automatically saved. Revisit any past lookup with a single click.',
    color: 'from-violet-400 to-purple-600',
    bg: 'bg-violet-50 dark:bg-violet-950/30',
    iconColor: 'text-violet-500',
  },
];

const CLOUD_PROVIDERS = [
  { name: 'AWS', count: '200+', color: 'text-orange-500', bg: 'bg-orange-100 dark:bg-orange-950/40' },
  { name: 'GCP', count: '100+', color: 'text-blue-500', bg: 'bg-blue-100 dark:bg-blue-950/40' },
  { name: 'Azure', count: '150+', color: 'text-sky-500', bg: 'bg-sky-100 dark:bg-sky-950/40' },
];

const EXAMPLE_QUERIES = ['EC2', 'Cloud Storage', 'Azure Functions', 'BigQuery', 'Lambda', 'AKS'];

export default function LandingPage() {
  const navigate = useNavigate();

  function handleSearch(query?: string) {
    if (query) {
      navigate(`/search?q=${encodeURIComponent(query)}`);
    } else {
      navigate('/search');
    }
  }

  return (
    <main className="flex-1">
      {/* Hero Section */}
      <section
        className="relative overflow-hidden pt-16 pb-20 sm:pt-24 sm:pb-28"
        aria-labelledby="hero-heading"
      >
        {/* Background decoration */}
        <div
          className="absolute inset-0 -z-10 pointer-events-none"
          aria-hidden="true"
        >
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[600px] bg-gradient-radial from-blue-500/8 via-indigo-500/5 to-transparent dark:from-blue-500/6 dark:via-indigo-500/3" />
          <div className="absolute top-20 right-1/4 w-72 h-72 bg-gradient-radial from-violet-500/6 to-transparent dark:from-violet-500/4" />
          <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-gradient-radial from-cyan-500/5 to-transparent dark:from-cyan-500/3" />

          {/* Grid pattern */}
          <div
            className="absolute inset-0 opacity-[0.015] dark:opacity-[0.03]"
            style={{
              backgroundImage: `linear-gradient(var(--foreground) 1px, transparent 1px), linear-gradient(90deg, var(--foreground) 1px, transparent 1px)`,
              backgroundSize: '40px 40px',
            }}
          />
        </div>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-blue-200 dark:border-blue-900 bg-blue-50 dark:bg-blue-950/40 mb-8"
          >
            <Cloud className="w-3.5 h-3.5 text-blue-500" />
            <span className="text-blue-600 dark:text-blue-400" style={{ fontSize: '0.8125rem', fontWeight: 600, letterSpacing: '0.01em' }}>
              AWS · GCP · Azure — All in one place
            </span>
          </motion.div>

          {/* Title */}
          <motion.h1
            id="hero-heading"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1, ease: 'easeOut' }}
            className="text-foreground mb-5"
            style={{
              fontSize: 'clamp(2.25rem, 5vw, 3.75rem)',
              fontWeight: 800,
              lineHeight: 1.15,
              letterSpacing: '-0.03em',
            }}
          >
            Cloud Services{' '}
            <span className="bg-gradient-to-r from-blue-500 via-indigo-500 to-violet-500 bg-clip-text text-transparent">
              Dictionary
            </span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2, ease: 'easeOut' }}
            className="text-muted-foreground max-w-2xl mx-auto mb-10"
            style={{ fontSize: 'clamp(1rem, 2.5vw, 1.1875rem)', lineHeight: 1.7 }}
          >
            Your comprehensive reference for understanding cloud services across{' '}
            <strong className="text-orange-500 dark:text-orange-400" style={{ fontWeight: 600 }}>Amazon Web Services</strong>,{' '}
            <strong className="text-blue-500" style={{ fontWeight: 600 }}>Google Cloud Platform</strong>, and{' '}
            <strong className="text-sky-500" style={{ fontWeight: 600 }}>Microsoft Azure</strong>.
            Instant definitions, rich descriptions, and smart search.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3, ease: 'easeOut' }}
            className="flex flex-col sm:flex-row items-center justify-center gap-3"
          >
            <button
              type="button"
              onClick={() => handleSearch()}
              className="group inline-flex items-center gap-2.5 px-7 py-3.5 rounded-2xl bg-gradient-to-r from-blue-500 to-indigo-600 text-white shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40 hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              style={{ fontWeight: 700, fontSize: '1rem' }}
            >
              <Search className="w-5 h-5" aria-hidden="true" />
              Start Searching
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => navigate('/history')}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl border border-border bg-background text-foreground hover:bg-accent hover:border-blue-200 dark:hover:border-blue-900 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              style={{ fontWeight: 600, fontSize: '1rem' }}
            >
              <History className="w-4 h-4 text-muted-foreground" aria-hidden="true" />
              View History
            </button>
          </motion.div>

          {/* Provider stats */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.45, ease: 'easeOut' }}
            className="flex flex-wrap items-center justify-center gap-4 mt-10"
            aria-label="Supported cloud providers"
          >
            {CLOUD_PROVIDERS.map((p) => (
              <div
                key={p.name}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl ${p.bg} border border-transparent`}
              >
                <span className={`text-sm ${p.color}`} style={{ fontWeight: 700 }}>{p.name}</span>
                <span className="text-xs text-muted-foreground" style={{ fontWeight: 500 }}>{p.count} services</span>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Quick Search Examples */}
      <section className="py-10 border-t border-border" aria-label="Quick search examples">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="flex flex-wrap items-center justify-center gap-2"
          >
            <span className="text-sm text-muted-foreground mr-1" style={{ fontWeight: 500 }}>
              Try searching:
            </span>
            {EXAMPLE_QUERIES.map((query, i) => (
              <motion.button
                key={query}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: i * 0.06 }}
                type="button"
                onClick={() => handleSearch(query)}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl border border-border bg-background text-muted-foreground text-sm hover:text-foreground hover:bg-accent hover:border-blue-200 dark:hover:border-blue-900 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                style={{ fontWeight: 500 }}
              >
                {query}
                <ChevronRight className="w-3 h-3 opacity-50" aria-hidden="true" />
              </motion.button>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section
        className="py-20 sm:py-28"
        aria-labelledby="features-heading"
      >
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-14"
          >
            <p className="text-sm text-blue-500 mb-3" style={{ fontWeight: 600, letterSpacing: '0.05em', textTransform: 'uppercase' }}>
              Why Cloud Dictionary
            </p>
            <h2
              id="features-heading"
              className="text-foreground mb-4"
              style={{ fontSize: 'clamp(1.5rem, 3.5vw, 2.25rem)', fontWeight: 800, letterSpacing: '-0.025em' }}
            >
              Everything you need to navigate the cloud
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto" style={{ fontSize: '1.0625rem', lineHeight: 1.65 }}>
              Cut through the complexity of cloud terminology with a clean, powerful reference tool built for engineers and architects.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {FEATURES.map((feature, i) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.12 }}
                className="group relative bg-card border border-border rounded-2xl p-6 hover:border-blue-200 dark:hover:border-blue-900 hover:shadow-lg hover:shadow-blue-500/5 transition-all duration-300"
              >
                <div className={`w-11 h-11 rounded-xl ${feature.bg} flex items-center justify-center mb-5 group-hover:scale-105 transition-transform duration-300`}>
                  <feature.icon className={`w-5 h-5 ${feature.iconColor}`} aria-hidden="true" />
                </div>
                <h3 className="text-foreground mb-2" style={{ fontWeight: 700, fontSize: '1rem' }}>
                  {feature.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed" style={{ fontSize: '0.9rem' }}>
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 sm:py-20 border-t border-border" aria-label="Call to action">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="relative bg-gradient-to-br from-blue-500/10 via-indigo-500/8 to-violet-500/10 rounded-3xl border border-blue-200/50 dark:border-blue-900/50 p-10 sm:p-14 overflow-hidden"
          >
            <div className="absolute inset-0 -z-10" aria-hidden="true">
              <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-radial from-indigo-500/10 to-transparent" />
              <div className="absolute bottom-0 left-0 w-48 h-48 bg-gradient-radial from-blue-500/10 to-transparent" />
            </div>
            <Cloud className="w-10 h-10 mx-auto mb-4 text-blue-500" aria-hidden="true" />
            <h2 className="text-foreground mb-3" style={{ fontWeight: 800, fontSize: 'clamp(1.25rem, 3vw, 1.875rem)', letterSpacing: '-0.025em' }}>
              Ready to explore the cloud?
            </h2>
            <p className="text-muted-foreground mb-8 max-w-md mx-auto" style={{ fontSize: '1.0625rem', lineHeight: 1.65 }}>
              Search across hundreds of cloud service definitions and master your multi-cloud vocabulary.
            </p>
            <button
              type="button"
              onClick={() => handleSearch()}
              className="group inline-flex items-center gap-2.5 px-8 py-3.5 rounded-2xl bg-gradient-to-r from-blue-500 to-indigo-600 text-white shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40 hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              style={{ fontWeight: 700, fontSize: '1rem' }}
            >
              Start Searching
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
            </button>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
