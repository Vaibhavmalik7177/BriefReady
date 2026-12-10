import {
  AlertCircle,
  FileText,
  Info,
  Loader2,
  Lock,
  RotateCcw,
  SearchCheck,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';

interface InputPanelProps {
  requestText: string;
  onChangeText: (value: string) => void;
  onAnalyze: () => void;
  onTryExample: () => void;
  onClear: () => void;
  isLoading: boolean;
  error: string | null;
  onDismissError: () => void;
  notice: string | null;
  onDismissNotice: () => void;
}

export function InputPanel({
  requestText,
  onChangeText,
  onAnalyze,
  onTryExample,
  onClear,
  isLoading,
  error,
  onDismissError,
  notice,
  onDismissNotice,
}: InputPanelProps) {
  const charCount = requestText.length;
  const wordCount = requestText.trim() ? requestText.trim().split(/\s+/).length : 0;

  return (
    <motion.section
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
      aria-labelledby="input-panel-heading"
      className="space-y-3"
    >
      {/* Subtle Privacy Notice Banner */}
      <div
        role="note"
        className="flex items-start gap-2.5 rounded-xl border border-slate-200/90 bg-white/80 backdrop-blur-xs px-4 py-3 text-xs sm:text-[13px] text-slate-600"
      >
        <div
          className="w-5 h-5 rounded-md bg-indigo-50 text-indigo-600 flex items-center justify-center shrink-0 mt-0.5"
          aria-hidden="true"
        >
          <Lock className="w-3.5 h-3.5" />
        </div>
        <p className="leading-relaxed">
          <span className="font-semibold text-slate-900">Privacy notice:</span>{' '}
          Remove client names, phone numbers, emails, and confidential details
          before pasting.
        </p>
      </div>

      {/* Main Input Studio Card */}
      <div className="brief-card rounded-2xl p-4 sm:p-6 transition-shadow duration-200">
        <div className="flex flex-wrap items-baseline justify-between gap-2 mb-3">
          <div>
            <label
              id="input-panel-heading"
              htmlFor="client-request-textarea"
              className="text-sm sm:text-base font-semibold text-slate-950"
            >
              Paste Raw Client Request
            </label>
            <p className="text-xs text-slate-500 mt-0.5">
              Emails, WhatsApp threads, Slack notes, or discovery call snippets.
            </p>
          </div>
          <div className="flex items-center gap-2 text-xs text-slate-500 tabular-nums">
            <span>
              {wordCount.toLocaleString()} {wordCount === 1 ? 'word' : 'words'}
            </span>
            <span aria-hidden="true" className="text-slate-300">
              ·
            </span>
            <span>
              {charCount.toLocaleString()} {charCount === 1 ? 'char' : 'chars'}
            </span>
          </div>
        </div>

        <div className="relative rounded-xl border border-slate-200 bg-slate-50/45 transition-all duration-200 focus-within:bg-white focus-within:border-indigo-500 focus-within:shadow-[0_0_0_4px_rgba(79,70,229,0.09)]">
          <textarea
            id="client-request-textarea"
            value={requestText}
            onChange={(e) => onChangeText(e.target.value)}
            disabled={isLoading}
            rows={5}
            placeholder="Example: Hi! We need a modern website for our dental clinic ASAP. It should have a home page, list of treatments..."
            className="w-full min-h-[144px] rounded-xl bg-transparent px-4 py-3.5 text-sm sm:text-[15px] leading-relaxed text-slate-900 placeholder:text-slate-400 focus:outline-none disabled:text-slate-500 resize-y"
          />
        </div>

        {/* Animated Error Banner */}
        <AnimatePresence initial={false}>
          {error && (
            <motion.div
              key="error-banner"
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
              role="alert"
              className="mt-3.5 flex items-start justify-between gap-3 rounded-xl border border-rose-200 bg-rose-50/90 px-4 py-3 text-sm text-rose-900"
            >
              <div className="flex items-start gap-2.5 min-w-0">
                <AlertCircle
                  className="w-4 h-4 text-rose-600 shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <span className="break-words leading-snug">{error}</span>
              </div>
              <button
                type="button"
                onClick={onDismissError}
                aria-label="Dismiss error message"
                className="text-rose-500 hover:text-rose-900 hover:bg-rose-100 p-1 rounded-md shrink-0 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Animated Fallback Info Notice */}
        <AnimatePresence initial={false}>
          {notice && (
            <motion.div
              key="notice-banner"
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
              role="status"
              className="mt-3.5 flex items-start justify-between gap-3 rounded-xl border border-indigo-200/90 bg-indigo-50/75 px-4 py-3 text-sm text-indigo-950"
            >
              <div className="flex items-start gap-2.5 min-w-0">
                <Info
                  className="w-4 h-4 text-indigo-600 shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <span className="break-words leading-snug">{notice}</span>
              </div>
              <button
                type="button"
                onClick={onDismissNotice}
                aria-label="Dismiss notice"
                className="text-indigo-500 hover:text-indigo-900 hover:bg-indigo-100 p-1 rounded-md shrink-0 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Action Buttons */}
        <div className="mt-4 pt-4 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center gap-2.5 sm:gap-3">
          <motion.button
            type="button"
            whileHover={isLoading ? undefined : { y: -1 }}
            whileTap={isLoading ? undefined : { scale: 0.985 }}
            transition={{ duration: 0.14 }}
            onClick={onAnalyze}
            disabled={isLoading}
            className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-xl bg-indigo-600 text-white text-sm font-semibold shadow-[0_1px_2px_rgba(67,56,202,0.35),0_6px_16px_-6px_rgba(79,70,229,0.55)] hover:bg-indigo-700 active:bg-indigo-800 disabled:opacity-60 disabled:cursor-not-allowed transition-colors whitespace-nowrap cursor-pointer"
          >
            {isLoading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                <span>Analysing Request...</span>
              </>
            ) : (
              <>
                <SearchCheck className="w-4 h-4" aria-hidden="true" />
                <span>Analyse Request</span>
              </>
            )}
          </motion.button>

          <motion.button
            type="button"
            whileHover={isLoading ? undefined : { y: -1 }}
            whileTap={isLoading ? undefined : { scale: 0.985 }}
            transition={{ duration: 0.14 }}
            onClick={onTryExample}
            disabled={isLoading}
            className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2.5 rounded-xl border border-slate-300/90 bg-white text-slate-800 text-sm font-medium hover:bg-slate-50 hover:border-slate-400/80 active:bg-slate-100 disabled:opacity-60 transition-colors whitespace-nowrap cursor-pointer"
          >
            <FileText className="w-4 h-4 text-indigo-600" aria-hidden="true" />
            <span>Try Example</span>
          </motion.button>

          <button
            type="button"
            onClick={onClear}
            disabled={isLoading}
            className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2.5 rounded-xl border border-transparent text-slate-600 text-sm font-medium hover:bg-slate-100 hover:text-slate-950 disabled:opacity-60 transition-colors whitespace-nowrap sm:ml-auto cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" aria-hidden="true" />
            <span>Clear / New Request</span>
          </button>
        </div>
      </div>
    </motion.section>
  );
}
