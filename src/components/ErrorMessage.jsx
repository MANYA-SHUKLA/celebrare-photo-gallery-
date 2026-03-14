import { motion } from 'framer-motion';

export function ErrorMessage({ message }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      className="rounded-xl sm:rounded-2xl border border-[var(--error-border)] bg-[var(--error-bg)] px-4 py-3 sm:px-6 sm:py-4 text-center shadow-sm w-full min-w-0"
    >
      <p className="font-medium text-[var(--error-text)] text-sm sm:text-base">{message}</p>
    </motion.div>
  );
}
