import { useEffect, useMemo, useRef } from 'react';
import { MessageSquareQuote, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { HighlightTarget } from '../types/brief';

interface OriginalRequestPanelProps {
  originalText: string;
  highlight: HighlightTarget | null;
  isPinned: boolean;
  onClearHighlight: () => void;
}

interface TextSegment {
  lineNumber: number;
  start: number;
  end: number;
  text: string;
}

function splitIntoAnchoredSegments(text: string): TextSegment[] {
  // Split into natural lines or sentences while preserving exact character offsets
  const segments: TextSegment[] = [];
  const regex = /[^\n.!?]+(?:[.!?]+(?:\s+|$)|\n+|$)/g;
  let match: RegExpExecArray | null;
  let lineNumber = 1;

  while ((match = regex.exec(text)) !== null) {
    if (match[0].length === 0) break;
    segments.push({
      lineNumber: lineNumber++,
      start: match.index,
      end: match.index + match[0].length,
      text: match[0],
    });
  }

  if (segments.length === 0 && text.length > 0) {
    segments.push({ lineNumber: 1, start: 0, end: text.length, text });
  }

  return segments;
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
  isPinned,
  onClearHighlight,
}: OriginalRequestPanelProps) {
  const markRef = useRef<HTMLElement | null>(null);
  const range = highlight ? findQuoteRange(originalText, highlight.quote) : null;
  const segments = useMemo(() => splitIntoAnchoredSegments(originalText), [originalText]);
  const wordCount = originalText.trim() ? originalText.trim().split(/\s+/).length : 0;

  useEffect(() => {
    if (highlight && markRef.current) {
      markRef.current.scrollIntoView({
        behavior: 'smooth',
        block: 'nearest',
      });
    }
  }, [highlight]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
      className="obsidian-card rounded-2xl p-4 sm:p-5 xl:sticky xl:top-20 min-w-0 flex flex-col"
    >
      {/* Header */}
      <div className="flex items-start justify-between gap-2 pb-3.5 border-b border-slate-200/80 dark:border-white/10">
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <div
              className="w-7 h-7 rounded-lg bg-indigo-500/10 dark:bg-indigo-500/15 border border-indigo-500/20 text-indigo-600 dark:text-indigo-400 flex items-center justify-center shrink-0"
              aria-hidden="true"
            >
              <MessageSquareQuote className="w-4 h-4" />
            </div>
            <h2 className="text-sm sm:text-[15px] font-semibold text-slate-950 dark:text-zinc-50">
              Verbatim Source
            </h2>
          </div>
          <p className="text-xs text-slate-500 dark:text-zinc-400 mt-1.5 leading-relaxed">
            Hover or click any signal to highlight its exact phrase.
          </p>
        </div>

        {isPinned && highlight && (
          <button
            type="button"
            onClick={onClearHighlight}
            className="inline-flex items-center gap-1 text-xs font-medium text-slate-600 dark:text-zinc-300 hover:text-slate-950 dark:hover:text-white px-2 py-1 rounded-md border border-slate-200 dark:border-white/10 hover:bg-slate-100 dark:hover:bg-white/10 shrink-0 whitespace-nowrap transition-colors cursor-pointer"
          >
            <X className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Unpin</span>
          </button>
        )}
      </div>

      {/* Chat / Email Bubble Container with Line Anchors */}
      <div className="mt-4 rounded-xl border border-slate-200/90 dark:border-white/10 bg-slate-50/90 dark:bg-[#0B0B0E] overflow-hidden">
        {/* Mini Window Top Bar */}
        <div className="px-3.5 py-2 border-b border-slate-200/80 dark:border-white/8 bg-white/70 dark:bg-white/[0.02] flex items-center justify-between gap-2 text-[11px] font-mono text-slate-500 dark:text-zinc-400">
          <span className="truncate">client-message.txt</span>
          <span className="tabular-nums shrink-0">
            {wordCount}w · {segments.length}L
          </span>
        </div>

        {/* Anchored Lines */}
        <div
          className="p-3.5 sm:p-4 max-h-[340px] xl:max-h-[540px] overflow-y-auto panel-scroll space-y-2"
          aria-live="polite"
        >
          {segments.map((seg) => {
            const hasOverlap =
              range !== null && range.start < seg.end && range.end > seg.start;
            const localStart = hasOverlap && range ? Math.max(0, range.start - seg.start) : 0;
            const localEnd =
              hasOverlap && range ? Math.min(seg.text.length, range.end - seg.start) : 0;
            const isFirstMatchLine =
              hasOverlap && range !== null && range.start >= seg.start && range.start < seg.end;

            return (
              <div
                key={seg.lineNumber}
                className={`flex items-start gap-3 rounded-lg px-2 py-1.5 transition-colors duration-150 ${
                  hasOverlap
                    ? 'bg-amber-500/8 dark:bg-amber-400/[0.06]'
                    : 'hover:bg-slate-200/40 dark:hover:bg-white/[0.02]'
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`font-mono text-[11px] tabular-nums select-none pt-1 shrink-0 w-5 text-right ${
                    hasOverlap
                      ? 'text-amber-600 dark:text-amber-400 font-semibold'
                      : 'text-slate-400 dark:text-zinc-600'
                  }`}
                >
                  {String(seg.lineNumber).padStart(2, '0')}
                </span>

                <p className="flex-1 min-w-0 text-[13.5px] sm:text-sm leading-7 text-slate-800 dark:text-zinc-200 whitespace-pre-wrap break-words">
                  {hasOverlap ? (
                    <>
                      <span>{seg.text.slice(0, localStart)}</span>
                      <mark
                        key={`${highlight?.sourceId}-${seg.lineNumber}-${localStart}`}
                        ref={isFirstMatchLine ? markRef : undefined}
                        className="bg-amber-300/90 dark:bg-amber-400/25 text-slate-950 dark:text-amber-100 rounded px-1 py-0.5 ring-1 ring-amber-500/80 dark:ring-amber-400/75 shadow-[0_0_16px_rgba(245,158,11,0.35)] font-medium quote-highlight-pulse"
                      >
                        {seg.text.slice(localStart, localEnd)}
                      </mark>
                      <span>{seg.text.slice(localEnd)}</span>
                    </>
                  ) : (
                    <span>{seg.text}</span>
                  )}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Active Quote Context Footer */}
      <AnimatePresence initial={false}>
        {highlight && (
          <motion.div
            key={highlight.sourceId}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 4 }}
            transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
            className="mt-3.5 rounded-xl border border-amber-300/80 dark:border-amber-400/25 bg-amber-50/80 dark:bg-amber-400/[0.07] p-3 text-xs space-y-1.5"
          >
            <div className="flex flex-wrap items-center justify-between gap-1.5">
              <span className="font-semibold text-amber-950 dark:text-amber-200">
                {isPinned ? 'Pinned quote' : 'Live preview'}
              </span>
              <span className="font-mono text-[11px] text-amber-900 dark:text-amber-300 bg-amber-200/70 dark:bg-amber-400/15 px-1.5 py-0.5 rounded break-all">
                &ldquo;{highlight.quote}&rdquo;
              </span>
            </div>
            {!range && (
              <p className="text-amber-800 dark:text-amber-300/90">
                Exact substring was not found verbatim in the current text.
              </p>
            )}
            {highlight.reason && (
              <p className="text-slate-700 dark:text-zinc-300 leading-relaxed">
                <span className="font-semibold text-slate-900 dark:text-zinc-100">
                  Why flagged:
                </span>{' '}
                {highlight.reason}
              </p>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
