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

interface HighlightSpan {
  start: number;
  end: number;
  kind: 'primary' | 'secondary';
}

function splitIntoAnchoredSegments(text: string): TextSegment[] {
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

function findQuoteRange(text: string, quote?: string): { start: number; end: number } | null {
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

function renderSegmentWithSpans(
  seg: TextSegment,
  spans: HighlightSpan[],
  highlightId: string | undefined,
  firstPrimaryStart: number | null,
  markRef: React.MutableRefObject<HTMLElement | null>
) {
  const overlapping = spans
    .filter((s) => s.start < seg.end && s.end > seg.start)
    .map((s) => ({
      localStart: Math.max(0, s.start - seg.start),
      localEnd: Math.min(seg.text.length, s.end - seg.start),
      kind: s.kind,
      globalStart: s.start,
    }))
    .sort((a, b) => a.localStart - b.localStart);

  if (overlapping.length === 0) {
    return <span>{seg.text}</span>;
  }

  const parts: React.ReactNode[] = [];
  let cursor = 0;

  overlapping.forEach((span, idx) => {
    const start = Math.max(cursor, span.localStart);
    const end = Math.max(start, span.localEnd);
    if (start > cursor) {
      parts.push(<span key={`plain-${idx}`}>{seg.text.slice(cursor, start)}</span>);
    }
    if (end > start) {
      const isRefTarget =
        firstPrimaryStart !== null &&
        span.globalStart === firstPrimaryStart &&
        span.localStart === start;
      parts.push(
        <mark
          key={`${highlightId}-${seg.lineNumber}-${start}-${span.kind}`}
          ref={isRefTarget ? markRef : undefined}
          className={
            span.kind === 'secondary'
              ? 'bg-sky-200/90 dark:bg-sky-400/25 text-slate-950 dark:text-sky-100 rounded px-1 py-0.5 ring-1 ring-sky-500/75 dark:ring-sky-400/70 font-medium quote-highlight-pop'
              : 'bg-amber-300/90 dark:bg-amber-400/25 text-slate-950 dark:text-amber-100 rounded px-1 py-0.5 ring-1 ring-amber-500/80 dark:ring-amber-400/75 font-medium quote-highlight-pop'
          }
        >
          {seg.text.slice(start, end)}
        </mark>
      );
      cursor = end;
    }
  });

  if (cursor < seg.text.length) {
    parts.push(<span key="plain-tail">{seg.text.slice(cursor)}</span>);
  }

  return <>{parts}</>;
}

export function OriginalRequestPanel({
  originalText,
  highlight,
  isPinned,
  onClearHighlight,
}: OriginalRequestPanelProps) {
  const markRef = useRef<HTMLElement | null>(null);
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);
  const primaryRange = highlight ? findQuoteRange(originalText, highlight.quote) : null;
  const secondaryRange = highlight?.secondaryQuote
    ? findQuoteRange(originalText, highlight.secondaryQuote)
    : null;

  const spans: HighlightSpan[] = [];
  if (primaryRange) spans.push({ ...primaryRange, kind: 'primary' });
  if (secondaryRange) spans.push({ ...secondaryRange, kind: 'secondary' });

  const segments = useMemo(() => splitIntoAnchoredSegments(originalText), [originalText]);
  const wordCount = originalText.trim() ? originalText.trim().split(/\s+/).length : 0;

  useEffect(() => {
    const container = scrollContainerRef.current;
    const targetEl = markRef.current;
    if (highlight && container && targetEl) {
      const containerRect = container.getBoundingClientRect();
      const targetRect = targetEl.getBoundingClientRect();
      const offsetTop = targetRect.top - containerRect.top + container.scrollTop;
      const desiredScrollTop = Math.max(
        0,
        offsetTop - container.clientHeight / 2 + targetRect.height / 2
      );
      container.scrollTo({
        top: desiredScrollTop,
        behavior: 'smooth',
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
            Tap or click any signal to highlight its exact phrase.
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
          ref={scrollContainerRef}
          className="p-3.5 sm:p-4 max-h-[340px] xl:max-h-[540px] overflow-y-auto panel-scroll space-y-2"
          aria-live="polite"
        >
          {segments.map((seg) => {
            const hasOverlap = spans.some((s) => s.start < seg.end && s.end > seg.start);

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
                  {renderSegmentWithSpans(
                    seg,
                    spans,
                    highlight?.sourceId,
                    primaryRange?.start ?? null,
                    markRef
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
                {highlight.secondaryQuote
                  ? isPinned
                    ? 'Pinned conflict quotes'
                    : 'Conflict quotes preview'
                  : isPinned
                    ? 'Pinned quote'
                    : 'Live preview'}
              </span>
              {!highlight.secondaryQuote && (
                <span className="font-mono text-[11px] text-amber-900 dark:text-amber-300 bg-amber-200/70 dark:bg-amber-400/15 px-1.5 py-0.5 rounded break-all">
                  &ldquo;{highlight.quote}&rdquo;
                </span>
              )}
            </div>

            {highlight.secondaryQuote && (
              <div className="grid grid-cols-1 gap-1.5 pt-0.5">
                <div className="rounded-lg bg-sky-100/80 dark:bg-sky-500/15 border border-sky-300/70 dark:border-sky-400/25 px-2 py-1 text-[11px]">
                  <span className="font-semibold text-sky-900 dark:text-sky-300">Earlier: </span>
                  <span className="font-mono text-slate-900 dark:text-sky-100">
                    &ldquo;{highlight.secondaryQuote}&rdquo;
                  </span>
                </div>
                <div className="rounded-lg bg-amber-200/70 dark:bg-amber-400/15 border border-amber-400/60 dark:border-amber-400/30 px-2 py-1 text-[11px]">
                  <span className="font-semibold text-amber-950 dark:text-amber-200">Later: </span>
                  <span className="font-mono text-slate-900 dark:text-amber-100">
                    &ldquo;{highlight.quote}&rdquo;
                  </span>
                </div>
              </div>
            )}

            {!primaryRange && (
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
