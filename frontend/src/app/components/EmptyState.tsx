import { motion } from 'motion/react';
import { ReactNode } from 'react';

interface EmptyStateProps {
  icon: ReactNode;
  title: string;
  description: string;
  action?: ReactNode;
}

export function EmptyState({ icon, title, description, action }: EmptyStateProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
      className="flex flex-col items-center justify-center py-20 px-6 text-center"
      role="status"
      aria-label={title}
    >
      <div className="w-16 h-16 rounded-2xl bg-muted flex items-center justify-center mb-5 text-muted-foreground">
        {icon}
      </div>
      <h3 className="text-foreground mb-2" style={{ fontWeight: 600, fontSize: '1.0625rem' }}>
        {title}
      </h3>
      <p className="text-muted-foreground max-w-sm" style={{ fontSize: '0.9rem', lineHeight: '1.6' }}>
        {description}
      </p>
      {action && <div className="mt-6">{action}</div>}
    </motion.div>
  );
}
