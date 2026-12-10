import { useEffect, useRef } from 'react';
import { MessageSquareQuote, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { HighlightTarget } from '../types/brief';

interface OriginalRequestPanelProps {
  originalText: string;
  highlight: HighlightTarget | null;
  onClearHighlight: () => void;
}

function findQuoteRange(text: string, quote: string): { start: number; end: number } | null {
  if (!quote) return null;
  const exactIndex = text.indexOf(quote);
  if (exactIndex !== -1) {
    return { start: exactIndex, end: exactIndex + quote.length };
  }
  const lowerIndex = text.toLowerCase().indexOf(quote.toLowerCase());
  if (lowerIndex !== -1) {
    return { start: lowerIndex, end: lowerIndex + quote.length };
  }
  return null;
}

export function OriginalRequestPanel({
  originalText,
  highlight,
  onClearHighlight,
}: OriginalRequestPanelProps) {
  const markRef = useRef<HTMLElement | null>(null);
  const range = highlight ? findQuoteRange(originalText, highlight.quote) : null;
  const wordCount = originalText.trim() ? originalText.trim().split(/\s+/).length : 0;

  useEffect(() => {
    if (highlight && markRef.current) {
      markRef.current.scrollIntoView({
        behavior: 'smooth',
        block: 'center',
      });
    }
  }, [highlight]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.34, ease: [0.16, 1, 0.3, 1] }}
      className="brief-card rounded-2xl p-4 sm:p-6 lg:sticky lg:top-20 min-w-0"
    >
      <div className="flex items-start justify-between gap-3 pb-4 border-b border-slate-100">
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <div
              className="w-7 h-7 rounded-lg bg-slate-100 text-indigo-600 flex items-center justify-center shrink-0"
              aria-hidden="true"
            >
              <MessageSquareQuote className="w-4 h-4" />
            </div>
            <h2 className="text-base font-semibold text-slate-950">
              Original Request
            </h2>
          </div>
          <p className="text-xs text-slate-500 mt-1.5 leading-relaxed">
            Verbatim client text · {wordCount} {wordCount === 1 ? 'word' : 'words'}. Select any
            Confirmed, Unclear, or Vague item to locate its quote.
          </p>
        </div>

        <AnimatePresence>
          {highlight && (
            <motion.button
              key="clear-highlight-btn"
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.92 }}
              transition={{ duration: 0.15 }}
              type="button"
              onClick={onClearHighlight}
              className="inline-flex items-center gap-1 text-xs font-medium text-slate-600 hover:text-slate-950 px-2.5 py-1.5 rounded-lg border border-slate-200 hover:bg-slate-50 shrink-0 whitespace-nowrap transition-colors cursor-pointer"
            >
              <X className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Clear</span>
            </motion.button>
          )}
        </AnimatePresence>
      </div>

      {/* Verbatim Reading Surface */}
      <div
        className="mt-4 rounded-xl bg-slate-50/90 border border-slate-200/80 p-4 sm:p-5 text-[15px] leading-[1.8] text-slate-800 whitespace-pre-wrap break-words max-h-[380px] lg:max-h-[540px] overflow-y-auto"
        aria-live="polite"
      >
        {range ? (
          <>
            <span>{originalText.slice(0, range.start)}</span>
            <mark
              key={`${highlight?.sourceId}-${range.start}`}
              ref={markRef}
              className="bg-amber-200/95 text-slate-950 rounded-md px-1.5 py-0.5 ring-2 ring-amber-400/90 font-medium quote-highlight-pulse"
            >
              {originalText.slice(range.start, range.end)}
            </mark>
            <span>{originalText.slice(range.end)}</span>
          </>
        ) : (
          <span>{originalText}</span>
        )}
      </div>

      {/* Active Quote Context Footer */}
      <AnimatePresence initial={false}>
        {highlight && (
          <motion.div
            key={highlight.sourceId}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 4 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="mt-4 rounded-xl border border-amber-200/80 bg-amber-50/60 p-3.5 text-xs text-slate-700 space-y-1.5"
          >
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="font-semibold text-slate-900">Matched quote:</span>
              <span className="font-mono text-amber-950 bg-amber-100/90 border border-amber-200/70 px-2 py-0.5 rounded-md break-words">
                &ldquo;{highlight.quote}&rdquo;
              </span>
            </div>
            {!range && (
              <p className="text-amber-800">
                Exact substring was not found verbatim in the current text.
              </p>
            )}
            {highlight.reason && (
              <p className="text-slate-700 leading-relaxed">
                <span className="font-semibold text-slate-900">Why flagged:</span>{' '}
                {highlight.reason}
              </p>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
