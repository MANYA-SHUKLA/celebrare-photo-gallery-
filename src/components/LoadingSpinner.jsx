import { motion } from 'framer-motion';

export function LoadingSpinner() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="flex flex-col items-center justify-center gap-4 sm:gap-6 py-12 sm:py-20"
    >
      <motion.div
        className="h-12 w-12 sm:h-14 sm:w-14 rounded-full border-[3px] border-[var(--card-border)] border-t-[var(--accent)]"
        animate={{ rotate: 360 }}
        transition={{
          duration: 0.9,
          repeat: Infinity,
          ease: 'linear',
        }}
      />
      <p className="text-[var(--text-muted)] font-medium text-sm sm:text-base">Loading photos…</p>
    </motion.div>
  );
}
