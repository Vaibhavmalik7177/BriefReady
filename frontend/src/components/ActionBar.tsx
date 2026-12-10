import { Check } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';

interface ToastProps {
  message: string | null;
}

export function Toast({ message }: ToastProps) {
  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-5 right-4 left-4 sm:left-auto sm:right-6 z-50 flex items-center justify-center sm:justify-end pointer-events-none"
    >
      <AnimatePresence>
        {message && (
          <motion.div
            key={message}
            initial={{ opacity: 0, y: 18, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.96 }}
            transition={{ type: 'spring', stiffness: 460, damping: 32 }}
            className="pointer-events-auto inline-flex items-center gap-2.5 rounded-xl bg-slate-950 dark:bg-[#18181D] text-white px-4 py-3 text-sm font-medium shadow-[0_14px_34px_-8px_rgba(0,0,0,0.55)] border border-slate-800 dark:border-white/15"
          >
            <motion.span
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: 'spring', stiffness: 520, damping: 24, delay: 0.05 }}
              className="w-5 h-5 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0"
            >
              <Check className="w-3.5 h-3.5" strokeWidth={2.75} aria-hidden="true" />
            </motion.span>
            <span>{message}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
