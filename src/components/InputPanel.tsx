import { KeyboardEvent } from 'react';
import {
  AlertCircle,
  ChevronDown,
  ChevronUp,
  FileText,
  Info,
  Loader2,
  Lock,
  RotateCcw,
  SearchCheck,
  Terminal,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { SAMPLE_REQUESTS } from '../utils/mockAnalyzer';

interface InputPanelProps {
  requestText: string;
  analyzedText: string;
  onChangeText: (value: string) => void;
  onAnalyze: () => void;
  onTryExample: () => void;
  onSelectSample: (text: string) => void;
  onClear: () => void;
  isLoading: boolean;
  hasAnalysis: boolean;
  isCollapsed: boolean;
  onToggleCollapse: () => void;
  error: string | null;
  onDismissError: () => void;
  notice: string | null;
  onDismissNotice: () => void;
}

export function InputPanel({
  requestText,
  analyzedText,
  onChangeText,
  onAnalyze,
  onTryExample,
  onSelectSample,
  onClear,
  isLoading,
  hasAnalysis,
  isCollapsed,
  onToggleCollapse,
  error,
  onDismissError,
  notice,
  onDismissNotice,
}: InputPanelProps) {
  const charCount = requestText.length;
  const wordCount = requestText.trim() ? requestText.trim().split(/\s+/).length : 0;
  const sourceWordCount = (analyzedText || requestText).trim()
    ? (analyzedText || requestText).trim().split(/\s+/).length
    : 0;

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if ((e.metaKey || e.ctrlKey) && e.key === 'Enter' && !isLoading) {
      e.preventDefault();
      onAnalyze();
    }
  };

  // Compact Collapsible Top Bar after analysis
  if (hasAnalysis && isCollapsed && !isLoading) {
    return (
      <motion.section
        key="collapsed-input-bar"
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
        aria-label="Source request summary bar"
        className="space-y-2.5"
      >
        <div className="obsidian-card rounded-xl px-4 py-2.5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2.5 min-w-0">
            <div
              className="w-7 h-7 rounded-lg bg-indigo-500/12 dark:bg-indigo-500/15 border border-indigo-500/20 text-indigo-600 dark:text-indigo-400 flex items-center justify-center shrink-0"
              aria-hidden="true"
            >
              <Terminal className="w-3.5 h-3.5" />
            </div>
            <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs sm:text-sm min-w-0">
              <span className="font-semibold text-slate-900 dark:text-zinc-100 whitespace-nowrap">
                Source Request
              </span>
              <span aria-hidden="true" className="text-slate-300 dark:text-zinc-600">
                ·
              </span>
              <span className="font-mono text-xs text-slate-600 dark:text-zinc-400 tabular-nums whitespace-nowrap">
                {sourceWordCount} {sourceWordCount === 1 ? 'word' : 'words'}
              </span>
              <span
                aria-hidden="true"
                className="hidden md:inline text-slate-300 dark:text-zinc-600"
              >
                ·
              </span>
              <span className="hidden md:inline text-xs text-slate-500 dark:text-zinc-500 truncate max-w-md font-mono">
                &ldquo;{(analyzedText || requestText).slice(0, 72)}
                {(analyzedText || requestText).length > 72 ? '…' : ''}&rdquo;
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0 ml-auto">
            <button
              type="button"
              onClick={onToggleCollapse}
              className="inline-flex items-center gap-1.5 min-h-[36px] px-3 py-1.5 rounded-lg border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-white/5 text-xs font-medium text-slate-800 dark:text-zinc-200 hover:bg-slate-100 dark:hover:bg-white/10 transition-colors whitespace-nowrap cursor-pointer"
            >
              <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Expand / Edit Input</span>
            </button>

            <button
              type="button"
              onClick={onClear}
              className="inline-flex items-center gap-1.5 min-h-[36px] px-3 py-1.5 rounded-lg text-xs font-medium text-slate-600 dark:text-zinc-400 hover:text-slate-950 dark:hover:text-zinc-100 hover:bg-slate-100 dark:hover:bg-white/5 transition-colors whitespace-nowrap cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">Clear / New Request</span>
              <span className="sm:hidden">New</span>
            </button>
          </div>
        </div>

        {/* Preserve notice visibility even when collapsed */}
        <AnimatePresence initial={false}>
          {notice && (
            <motion.div
              key="collapsed-notice"
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              role="status"
              className="flex items-start justify-between gap-3 rounded-xl border border-indigo-200 dark:border-indigo-500/30 bg-indigo-50/80 dark:bg-indigo-500/10 px-4 py-2.5 text-xs sm:text-sm text-indigo-950 dark:text-indigo-200"
            >
              <div className="flex items-start gap-2 min-w-0">
                <Info
                  className="w-4 h-4 text-indigo-600 dark:text-indigo-400 shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <span className="break-words">{notice}</span>
              </div>
              <button
                type="button"
                onClick={onDismissNotice}
                aria-label="Dismiss notice"
                className="text-indigo-600 dark:text-indigo-300 hover:bg-indigo-100 dark:hover:bg-indigo-500/20 p-1 rounded shrink-0 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.section>
    );
  }

  return (
    <motion.section
      key="expanded-input-studio"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
      aria-labelledby="input-panel-heading"
      className={hasAnalysis ? 'space-y-3' : 'max-w-3xl mx-auto pt-4 sm:pt-8 space-y-4'}
    >
      {/* Centered Hero Heading before first analysis */}
      {!hasAnalysis && (
        <div className="text-center space-y-2.5 pb-1">
          <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-slate-950 dark:text-zinc-50">
            Turn raw client notes into a ready-to-send brief
          </h2>
          <p className="text-sm sm:text-base text-slate-600 dark:text-zinc-400 max-w-xl mx-auto leading-relaxed">
            Paste any informal message to extract confirmed scope, expose vague promises, and
            draft clear client follow-up questions in one workspace.
          </p>
        </div>
      )}

      {/* Privacy Notice Banner */}
      <div
        role="note"
        className="flex items-start gap-2.5 rounded-xl border border-slate-200/90 dark:border-white/10 bg-white/75 dark:bg-white/[0.03] backdrop-blur-xs px-4 py-2.5 text-xs sm:text-[13px] text-slate-600 dark:text-zinc-400"
      >
        <Lock
          className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400 shrink-0 mt-0.5"
          aria-hidden="true"
        />
        <p className="leading-relaxed">
          <span className="font-semibold text-slate-900 dark:text-zinc-200">
            Privacy notice:
          </span>{' '}
          Remove client names, phone numbers, emails, and confidential details before pasting.
        </p>
      </div>

      {/* Command Input Card with Laser-Scan Overlay */}
      <div className="relative obsidian-card rounded-2xl p-4 sm:p-6 overflow-hidden">
        {/* 800ms Shimmer / Laser-Scan Animation during analysis */}
        <AnimatePresence>
          {isLoading && (
            <motion.div
              key="laser-scan-overlay"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-20 overflow-hidden rounded-2xl bg-indigo-500/[0.04] dark:bg-indigo-500/[0.07]"
            >
              <div className="laser-scan-beam w-full h-24 bg-gradient-to-b from-transparent via-indigo-500/25 dark:via-indigo-400/30 to-transparent border-b border-indigo-500/70 dark:border-indigo-400/80 shadow-[0_6px_28px_rgba(99,102,241,0.45)]" />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Header Row */}
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <div className="flex items-center gap-2.5">
            <label
              id="input-panel-heading"
              htmlFor="client-request-textarea"
              className="text-sm sm:text-[15px] font-semibold text-slate-950 dark:text-zinc-100"
            >
              Command Input
            </label>
            <span className="font-mono text-[11px] text-slate-500 dark:text-zinc-400 tabular-nums">
              {wordCount}w · {charCount}c
            </span>
          </div>

          <div className="flex items-center gap-2">
            {hasAnalysis && (
              <button
                type="button"
                onClick={onToggleCollapse}
                className="inline-flex items-center gap-1 text-xs font-medium text-slate-600 dark:text-zinc-400 hover:text-slate-950 dark:hover:text-zinc-100 px-2.5 py-1 rounded-md hover:bg-slate-100 dark:hover:bg-white/5 transition-colors cursor-pointer"
              >
                <ChevronUp className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Collapse</span>
              </button>
            )}
          </div>
        </div>

        {/* Glowing Textarea Container */}
        <div className="relative rounded-xl border border-slate-200 dark:border-white/10 bg-slate-50/70 dark:bg-[#09090B]/90 transition-all duration-200 focus-within:bg-white dark:focus-within:bg-[#0B0B0F] focus-within:border-indigo-500/80 dark:focus-within:border-indigo-400/70 focus-within:shadow-[0_0_0_4px_rgba(99,102,241,0.14)]">
          <textarea
            id="client-request-textarea"
            value={requestText}
            onChange={(e) => onChangeText(e.target.value)}
            onKeyDown={handleKeyDown}
            disabled={isLoading}
            rows={hasAnalysis ? 4 : 5}
            placeholder="Paste an email, WhatsApp note, or chat message from your client here... (⌘+Enter to analyse)"
            className="w-full min-h-[132px] rounded-xl bg-transparent px-4 py-3.5 text-sm sm:text-[15px] leading-relaxed text-slate-900 dark:text-zinc-100 placeholder:text-slate-400 dark:placeholder:text-zinc-500 focus:outline-none disabled:opacity-60 resize-y"
          />
        </div>

        {/* Quick-load Sample Buttons */}
        <div className="mt-3 flex flex-wrap items-center gap-2">
          <span className="text-xs font-medium text-slate-500 dark:text-zinc-500 mr-0.5">
            Quick samples:
          </span>
          {SAMPLE_REQUESTS.map((sample) => {
            const isLoaded = requestText.trim() === sample.text.trim();
            return (
              <button
                key={sample.id}
                type="button"
                disabled={isLoading}
                onClick={() => onSelectSample(sample.text)}
                className={`inline-flex items-center min-h-[32px] px-2.5 py-1 rounded-lg text-xs font-medium border transition-colors whitespace-nowrap cursor-pointer disabled:opacity-50 ${
                  isLoaded
                    ? 'border-indigo-500/60 bg-indigo-50 dark:bg-indigo-500/15 text-indigo-700 dark:text-indigo-300'
                    : 'border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-white/[0.03] text-slate-700 dark:text-zinc-300 hover:border-indigo-400/60 hover:text-indigo-700 dark:hover:text-indigo-300'
                }`}
              >
                {sample.label}
              </button>
            );
          })}
        </div>

        {/* Error Banner */}
        <AnimatePresence initial={false}>
          {error && (
            <motion.div
              key="error-banner"
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.16 }}
              role="alert"
              className="mt-3.5 flex items-start justify-between gap-3 rounded-xl border border-rose-200 dark:border-rose-500/35 bg-rose-50 dark:bg-rose-500/10 px-4 py-3 text-sm text-rose-900 dark:text-rose-200"
            >
              <div className="flex items-start gap-2.5 min-w-0">
                <AlertCircle
                  className="w-4 h-4 text-rose-600 dark:text-rose-400 shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <span className="break-words leading-snug">{error}</span>
              </div>
              <button
                type="button"
                onClick={onDismissError}
                aria-label="Dismiss error message"
                className="text-rose-600 dark:text-rose-300 hover:bg-rose-100 dark:hover:bg-rose-500/20 p-1 rounded-md shrink-0 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Fallback Info Notice */}
        <AnimatePresence initial={false}>
          {notice && (
            <motion.div
              key="notice-banner"
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.16 }}
              role="status"
              className="mt-3.5 flex items-start justify-between gap-3 rounded-xl border border-indigo-200 dark:border-indigo-500/30 bg-indigo-50/80 dark:bg-indigo-500/10 px-4 py-3 text-sm text-indigo-950 dark:text-indigo-200"
            >
              <div className="flex items-start gap-2.5 min-w-0">
                <Info
                  className="w-4 h-4 text-indigo-600 dark:text-indigo-400 shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <span className="break-words leading-snug">{notice}</span>
              </div>
              <button
                type="button"
                onClick={onDismissNotice}
                aria-label="Dismiss notice"
                className="text-indigo-600 dark:text-indigo-300 hover:bg-indigo-100 dark:hover:bg-indigo-500/20 p-1 rounded-md shrink-0 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Primary & Secondary Action Controls */}
        <div className="mt-4 pt-4 border-t border-slate-200/80 dark:border-white/10 flex flex-col sm:flex-row sm:items-center gap-2.5 sm:gap-3">
          <motion.button
            type="button"
            whileHover={isLoading ? undefined : { y: -1 }}
            whileTap={isLoading ? undefined : { scale: 0.985 }}
            transition={{ duration: 0.14 }}
            onClick={onAnalyze}
            disabled={isLoading}
            className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 active:bg-indigo-700 text-white text-sm font-semibold shadow-[0_1px_2px_rgba(0,0,0,0.2),0_0_24px_-4px_rgba(99,102,241,0.65)] disabled:opacity-70 disabled:cursor-not-allowed transition-colors whitespace-nowrap cursor-pointer"
          >
            {isLoading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                <span>Scanning Request...</span>
              </>
            ) : (
              <>
                <SearchCheck className="w-4 h-4" aria-hidden="true" />
                <span>Analyse Request</span>
                <kbd className="hidden sm:inline-flex items-center px-1.5 py-0.5 rounded bg-white/15 border border-white/20 font-mono text-[10px] font-medium text-indigo-50">
                  ⌘+Enter
                </kbd>
              </>
            )}
          </motion.button>

          <button
            type="button"
            onClick={onTryExample}
            disabled={isLoading}
            className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2.5 rounded-xl border border-slate-300 dark:border-white/12 bg-white dark:bg-white/[0.04] text-slate-800 dark:text-zinc-200 text-sm font-medium hover:bg-slate-50 dark:hover:bg-white/[0.08] disabled:opacity-50 transition-colors whitespace-nowrap cursor-pointer"
          >
            <FileText className="w-4 h-4 text-indigo-600 dark:text-indigo-400" aria-hidden="true" />
            <span>Try Example</span>
          </button>

          <button
            type="button"
            onClick={onClear}
            disabled={isLoading}
            className="inline-flex items-center justify-center gap-2 min-h-[44px] px-3.5 py-2.5 rounded-xl text-slate-600 dark:text-zinc-400 text-sm font-medium hover:bg-slate-100 dark:hover:bg-white/5 hover:text-slate-950 dark:hover:text-zinc-100 disabled:opacity-50 transition-colors whitespace-nowrap sm:ml-auto cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" aria-hidden="true" />
            <span>Clear / New Request</span>
          </button>
        </div>
      </div>
    </motion.section>
  );
}
