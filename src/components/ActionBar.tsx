import {
  AlertTriangle,
  Check,
  CheckCircle2,
  ClipboardCopy,
  HelpCircle,
  MessageSquareText,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';

export interface SummaryStats {
  confirmed: number;
  unclear: number;
  missing: number;
  questions: number;
}

interface ActionBarProps {
  projectTitle: string;
  onCopyFullBrief: () => void;
  onCopyClientQuestions: () => void;
  recentCopy: 'brief' | 'questions' | null;
  stats?: SummaryStats;
}

export function ActionBar({
  projectTitle,
  onCopyFullBrief,
  onCopyClientQuestions,
  recentCopy,
  stats,
}: ActionBarProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
      className="brief-card rounded-2xl p-4 sm:px-6 sm:py-5 space-y-4"
    >
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div className="min-w-0">
          <p className="text-xs font-medium text-indigo-600">Project Brief Workspace</p>
          <h2 className="text-lg sm:text-xl font-bold text-slate-950 truncate mt-0.5">
            {projectTitle || 'Untitled Project Brief'}
          </h2>
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 shrink-0">
          <motion.button
            type="button"
            whileHover={{ y: -1 }}
            whileTap={{ scale: 0.985 }}
            transition={{ duration: 0.14 }}
            onClick={onCopyClientQuestions}
            className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2.5 rounded-xl border border-slate-300/90 bg-white text-slate-800 text-sm font-medium hover:bg-slate-50 hover:border-slate-400/80 active:bg-slate-100 transition-colors whitespace-nowrap cursor-pointer"
          >
            {recentCopy === 'questions' ? (
              <>
                <Check className="w-4 h-4 text-emerald-600" aria-hidden="true" />
                <span>Copied Questions</span>
              </>
            ) : (
              <>
                <MessageSquareText className="w-4 h-4 text-indigo-600" aria-hidden="true" />
                <span>Copy Client Questions</span>
              </>
            )}
          </motion.button>

          <motion.button
            type="button"
            whileHover={{ y: -1 }}
            whileTap={{ scale: 0.985 }}
            transition={{ duration: 0.14 }}
            onClick={onCopyFullBrief}
            className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-xl bg-indigo-600 text-white text-sm font-semibold shadow-[0_1px_2px_rgba(67,56,202,0.35),0_6px_16px_-6px_rgba(79,70,229,0.55)] hover:bg-indigo-700 active:bg-indigo-800 transition-colors whitespace-nowrap cursor-pointer"
          >
            {recentCopy === 'brief' ? (
              <>
                <Check className="w-4 h-4" aria-hidden="true" />
                <span>Copied!</span>
              </>
            ) : (
              <>
                <ClipboardCopy className="w-4 h-4" aria-hidden="true" />
                <span>Copy Full Brief</span>
              </>
            )}
          </motion.button>
        </div>
      </div>

      {/* Clean Editorial Summary Strip (only shown when stats are passed) */}
      {stats && (
        <div className="pt-4 border-t border-slate-100 grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-0 sm:divide-x sm:divide-slate-200/80">
          <div className="sm:pr-5">
            <div className="flex items-center gap-1.5 text-xs font-medium text-emerald-700">
              <CheckCircle2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>Confirmed</span>
            </div>
            <p className="mt-1 text-xl font-bold text-slate-950 font-mono tabular-nums">
              {stats.confirmed}
            </p>
          </div>

          <div className="sm:px-5">
            <div className="flex items-center gap-1.5 text-xs font-medium text-amber-800">
              <AlertTriangle className="w-3.5 h-3.5 text-amber-600 shrink-0" aria-hidden="true" />
              <span>Unclear</span>
            </div>
            <p className="mt-1 text-xl font-bold text-slate-950 font-mono tabular-nums">
              {stats.unclear}
            </p>
          </div>

          <div className="sm:px-5">
            <div className="flex items-center gap-1.5 text-xs font-medium text-rose-800">
              <HelpCircle className="w-3.5 h-3.5 text-rose-600 shrink-0" aria-hidden="true" />
              <span>Missing</span>
            </div>
            <p className="mt-1 text-xl font-bold text-slate-950 font-mono tabular-nums">
              {stats.missing}
            </p>
          </div>

          <div className="sm:pl-5">
            <div className="flex items-center gap-1.5 text-xs font-medium text-slate-600">
              <MessageSquareText className="w-3.5 h-3.5 text-indigo-600 shrink-0" aria-hidden="true" />
              <span>Open Questions</span>
            </div>
            <p className="mt-1 text-xl font-bold text-slate-950 font-mono tabular-nums">
              {stats.questions}
            </p>
          </div>
        </div>
      )}
    </motion.div>
  );
}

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
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.96 }}
            transition={{ type: 'spring', stiffness: 460, damping: 32 }}
            className="pointer-events-auto inline-flex items-center gap-2.5 rounded-xl bg-slate-950 text-white px-4 py-3 text-sm font-medium shadow-[0_12px_32px_-8px_rgba(15,23,42,0.45)] border border-slate-800"
          >
            <span className="w-5 h-5 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0">
              <Check className="w-3.5 h-3.5" strokeWidth={2.75} aria-hidden="true" />
            </span>
            <span>{message}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
