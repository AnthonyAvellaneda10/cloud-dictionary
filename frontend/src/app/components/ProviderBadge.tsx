import { CloudProvider } from '../../types';

interface ProviderBadgeProps {
  provider: CloudProvider;
  size?: 'sm' | 'md';
}

const PROVIDER_CONFIG: Record<
  CloudProvider,
  { label: string; className: string; dot: string }
> = {
  AWS: {
    label: 'AWS',
    className:
      'bg-orange-100 text-orange-700 border-orange-200 dark:bg-orange-950/40 dark:text-orange-400 dark:border-orange-900',
    dot: 'bg-orange-500',
  },
  GCP: {
    label: 'GCP',
    className:
      'bg-blue-100 text-blue-700 border-blue-200 dark:bg-blue-950/40 dark:text-blue-400 dark:border-blue-900',
    dot: 'bg-blue-500',
  },
  Azure: {
    label: 'Azure',
    className:
      'bg-sky-100 text-sky-700 border-sky-200 dark:bg-sky-950/40 dark:text-sky-400 dark:border-sky-900',
    dot: 'bg-sky-500',
  },
};

export function ProviderBadge({ provider, size = 'md' }: ProviderBadgeProps) {
  const config = PROVIDER_CONFIG[provider];

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 ${config.className} ${
        size === 'sm' ? 'text-xs' : 'text-xs'
      }`}
      style={{ fontWeight: 600, letterSpacing: '0.01em' }}
    >
      <span className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${config.dot}`} />
      {config.label}
    </span>
  );
}
