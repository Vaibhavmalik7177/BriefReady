import {
  AlertTriangle,
  CheckCircle2,
  Crosshair,
  GitCompareArrows,
  HelpCircle,
  Radar,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  FilterLabel,
  HighlightTarget,
  RequirementItem,
  VagueTerm,
} from '../types/brief';

interface RequirementBreakdownProps {
  items: RequirementItem[];
  vagueTerms: VagueTerm[];
  activeFilter: FilterLabel;
  onFilterChange: (filter: FilterLabel) => void;
  activeHighlight: HighlightTarget | null;
  pinnedHighlight: HighlightTarget | null;
  onSelectHighlight: (target: HighlightTarget) => void;
  onHoverHighlight: (target: HighlightTarget | null) => void;
}

const FILTER_OPTIONS: FilterLabel[] = ['All', 'Confirmed', 'Unclear', 'Missing'];

export function RequirementBreakdown({
  items,
  vagueTerms,
  activeFilter,
  onFilterChange,
  activeHighlight,
  pinnedHighlight,
  onSelectHighlight,
  onHoverHighlight,
}: RequirementBreakdownProps) {
  const counts: Record<FilterLabel, number> = {
    All: items.length,
    Confirmed: items.filter((i) => i.label === 'Confirmed').length,
    Unclear: items.filter((i) => i.label === 'Unclear').length,
    Missing: items.filter((i) => i.label === 'Missing').length,
  };

  const conflictCount = items.filter((i) => Boolean(i.contradiction)).length;

  const filteredItems =
    activeFilter === 'All'
      ? items
      : items.filter((item) => item.label === activeFilter);

  const findVagueReason = (item: RequirementItem): string | undefined => {
    if (item.reason) return item.reason;
    if (!item.quote) return undefined;
    const qLower = item.quote.toLowerCase();
    const match = vagueTerms.find(
      (vt) =>
        vt.quote.toLowerCase() === qLower ||
        qLower.includes(vt.term.toLowerCase()) ||
        vt.quote.toLowerCase().includes(qLower)
    );
    return match?.reason;
  };

  const activeVagueTerm =
    activeHighlight?.label === 'Vague'
      ? vagueTerms.find((v) => `vague-${v.term}` === activeHighlight.sourceId)
      : undefined;

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.32, delay: 0.04, ease: [0.16, 1, 0.3, 1] }}
      className="obsidian-card rounded-2xl p-4 sm:p-5 min-w-0 space-y-4"
    >
      {/* Header & Sliding Tabs */}
      <div className="space-y-3.5 pb-3.5 border-b border-slate-200/80 dark:border-white/10">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <div
              className="w-7 h-7 rounded-lg bg-indigo-500/10 dark:bg-indigo-500/15 border border-indigo-500/20 text-indigo-600 dark:text-indigo-400 flex items-center justify-center shrink-0"
              aria-hidden="true"
            >
              <Radar className="w-4 h-4" />
            </div>
            <h2 className="text-sm sm:text-[15px] font-semibold text-slate-950 dark:text-zinc-50">
              Extracted Signals
            </h2>
            {conflictCount > 0 && (
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10.5px] font-semibold bg-rose-50 dark:bg-rose-500/15 text-rose-800 dark:text-rose-300 border border-rose-200 dark:border-rose-500/30">
                <GitCompareArrows className="w-3 h-3 shrink-0" aria-hidden="true" />
                <span>
                  {conflictCount} {conflictCount === 1 ? 'conflict' : 'conflicts'}
                </span>
              </span>
            )}
          </div>
          <span className="font-mono text-[11px] text-slate-500 dark:text-zinc-400 tabular-nums">
            {filteredItems.length} shown
          </span>
        </div>

        {/* Animated layoutId Sliding Pill Tabs */}
        <div
          role="group"
          aria-label="Filter extracted signals"
          className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-1 p-1 rounded-xl bg-slate-100 dark:bg-[#09090B] border border-slate-200/80 dark:border-white/10"
        >
          {FILTER_OPTIONS.map((option) => {
            const isActive = activeFilter === option;
            return (
              <button
                key={option}
                type="button"
                aria-pressed={isActive}
                onClick={() => onFilterChange(option)}
                className={`relative flex-1 min-w-fit inline-flex items-center justify-center gap-1.5 px-2.5 py-1.5 min-h-[34px] text-xs font-medium rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
                  isActive
                    ? 'text-indigo-700 dark:text-white'
                    : 'text-slate-600 dark:text-zinc-400 hover:text-slate-950 dark:hover:text-zinc-200'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeSignalTab"
                    transition={{ type: 'spring', stiffness: 460, damping: 34 }}
                    aria-hidden="true"
                    className="absolute inset-0 rounded-lg bg-white dark:bg-[#1B1B22] shadow-xs ring-1 ring-slate-200/90 dark:ring-white/12"
                  />
                )}
                <span className="relative z-10">{option}</span>
                <span
                  className={`relative z-10 font-mono text-[11px] tabular-nums ${
                    isActive
                      ? 'text-indigo-600 dark:text-indigo-300 font-semibold'
                      : 'text-slate-400 dark:text-zinc-500'
                  }`}
                >
                  {counts[option]}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Tactile Vague-Word Pills */}
      {vagueTerms.length > 0 && (
        <div className="rounded-xl border border-amber-300/70 dark:border-amber-400/20 bg-amber-50/70 dark:bg-amber-400/[0.06] p-3.5 space-y-2.5">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-amber-950 dark:text-amber-200">
            <AlertTriangle
              className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400 shrink-0"
              aria-hidden="true"
            />
            <span>Flagged vague words</span>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {vagueTerms.map((vt) => {
              const sourceId = `vague-${vt.term}`;
              const isSelected = pinnedHighlight?.sourceId === sourceId;
              const isHoveredOrActive = activeHighlight?.sourceId === sourceId;
              const target: HighlightTarget = {
                quote: vt.quote || vt.term,
                sourceId,
                label: 'Vague',
                reason: vt.reason,
              };

              return (
                <motion.button
                  key={sourceId}
                  type="button"
                  whileHover={{ y: -1 }}
                  whileTap={{ scale: 0.96 }}
                  transition={{ duration: 0.12 }}
                  onClick={() => onSelectHighlight(target)}
                  onMouseEnter={() => onHoverHighlight(target)}
                  onMouseLeave={() => onHoverHighlight(null)}
                  aria-pressed={isSelected}
                  className={`inline-flex items-center px-2.5 py-1 min-h-[32px] rounded-lg font-mono text-xs font-medium transition-colors whitespace-nowrap border cursor-pointer ${
                    isHoveredOrActive
                      ? 'bg-amber-200/90 dark:bg-amber-400/25 border-amber-500 dark:border-amber-400/70 text-slate-950 dark:text-amber-100 shadow-xs'
                      : 'bg-white dark:bg-[#111114] border-amber-300/80 dark:border-amber-400/25 text-amber-950 dark:text-amber-200 hover:bg-amber-100/80 dark:hover:bg-amber-400/15'
                  }`}
                >
                  &ldquo;{vt.term}&rdquo;
                </motion.button>
              );
            })}
          </div>
          <AnimatePresence initial={false}>
            {activeVagueTerm && (
              <motion.p
                key={activeVagueTerm.term}
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.16 }}
                className="text-xs text-amber-950/90 dark:text-amber-200/90 pt-2 leading-relaxed border-t border-amber-300/60 dark:border-amber-400/20"
              >
                <span className="font-mono font-semibold">
                  &ldquo;{activeVagueTerm.term}&rdquo;:
                </span>{' '}
                {activeVagueTerm.reason}
              </motion.p>
            )}
          </AnimatePresence>
        </div>
      )}

      {/* Staggered Spring Signal Cards */}
      {filteredItems.length === 0 ? (
        <div className="rounded-xl border border-dashed border-slate-200 dark:border-white/10 py-10 px-4 text-center text-sm text-slate-500 dark:text-zinc-400">
          No signals match the &ldquo;{activeFilter}&rdquo; filter.
        </div>
      ) : (
        <ul
          className="space-y-2.5 xl:max-h-[680px] xl:overflow-y-auto xl:pr-1 panel-scroll"
          aria-label="Extracted requirement signals"
        >
          <AnimatePresence mode="popLayout" initial={false}>
            {filteredItems.map((item, idx) => {
              const hasContradiction = Boolean(item.contradiction);
              const isInteractive =
                (item.label === 'Confirmed' || item.label === 'Unclear') &&
                (Boolean(item.quote) || hasContradiction);
              const isPinned = pinnedHighlight?.sourceId === item.id;
              const isActive = activeHighlight?.sourceId === item.id;
              const unclearReason =
                item.label === 'Unclear' ? findVagueReason(item) : undefined;

              const target: HighlightTarget | null = isInteractive
                ? hasContradiction && item.contradiction
                  ? {
                      quote: item.contradiction.latestQuote,
                      secondaryQuote: item.contradiction.earlierQuote,
                      sourceId: item.id,
                      label: 'Conflict',
                      reason: unclearReason,
                    }
                  : {
                      quote: item.quote as string,
                      sourceId: item.id,
                      label: item.label,
                      reason: unclearReason,
                    }
                : null;

              const badge =
                item.label === 'Confirmed' ? (
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-semibold bg-emerald-50 dark:bg-emerald-500/12 text-emerald-800 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-500/25 whitespace-nowrap shrink-0">
                    <CheckCircle2 className="w-3 h-3 shrink-0" aria-hidden="true" />
                    <span>Confirmed</span>
                  </span>
                ) : item.label === 'Unclear' ? (
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-semibold bg-amber-50 dark:bg-amber-500/12 text-amber-900 dark:text-amber-300 border border-amber-200 dark:border-amber-500/25 whitespace-nowrap shrink-0">
                    <AlertTriangle className="w-3 h-3 shrink-0" aria-hidden="true" />
                    <span>Unclear</span>
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-semibold bg-rose-50 dark:bg-rose-500/12 text-rose-800 dark:text-rose-300 border border-rose-200 dark:border-rose-500/25 whitespace-nowrap shrink-0">
                    <HelpCircle className="w-3 h-3 shrink-0" aria-hidden="true" />
                    <span>Missing</span>
                  </span>
                );

              const cardContent = (
                <>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-1.5 min-w-0">
                      {badge}
                      {hasContradiction && item.contradiction && (
                        <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-md text-[10.5px] font-semibold bg-rose-100/90 dark:bg-rose-500/15 text-rose-800 dark:text-rose-300 border border-rose-300/70 dark:border-rose-500/30 whitespace-nowrap shrink-0">
                          <GitCompareArrows className="w-3 h-3 shrink-0" aria-hidden="true" />
                          <span>{item.contradiction.conflictType}</span>
                        </span>
                      )}
                      <span
                        aria-hidden="true"
                        className="text-slate-300 dark:text-zinc-600 text-xs"
                      >
                        ·
                      </span>
                      <span className="text-[11px] font-medium text-slate-500 dark:text-zinc-400 truncate">
                        {item.category}
                      </span>
                    </div>
                    {isInteractive && (
                      <span
                        className={`inline-flex items-center gap-1 text-[11px] font-medium whitespace-nowrap transition-colors ${
                          isActive
                            ? 'text-amber-700 dark:text-amber-300'
                            : 'text-slate-400 dark:text-zinc-500 group-hover:text-indigo-600 dark:group-hover:text-indigo-400'
                        }`}
                      >
                        <Crosshair className="w-3 h-3 shrink-0" aria-hidden="true" />
                        <span>
                          {isPinned
                            ? 'Pinned'
                            : isActive
                              ? 'Linked'
                              : hasContradiction
                                ? 'Compare'
                                : 'Quote'}
                        </span>
                      </span>
                    )}
                  </div>

                  <p className="mt-2 text-[13.5px] font-medium text-slate-900 dark:text-zinc-100 leading-relaxed break-words">
                    {item.point}
                  </p>

                  {/* Side-by-Side Contradiction Quotes Comparison */}
                  {hasContradiction && item.contradiction ? (
                    <div className="mt-2.5 grid grid-cols-1 sm:grid-cols-2 gap-2">
                      <div className="rounded-lg border border-sky-200/90 dark:border-sky-400/25 bg-sky-50/70 dark:bg-sky-500/[0.08] p-2 text-[11px]">
                        <span className="block font-semibold text-sky-900 dark:text-sky-300 mb-0.5">
                          Earlier Quote
                        </span>
                        <span className="font-mono text-slate-800 dark:text-sky-100 break-words">
                          &ldquo;{item.contradiction.earlierQuote}&rdquo;
                        </span>
                      </div>
                      <div className="rounded-lg border border-rose-200/90 dark:border-rose-400/25 bg-rose-50/70 dark:bg-rose-500/[0.08] p-2 text-[11px]">
                        <span className="block font-semibold text-rose-900 dark:text-rose-300 mb-0.5">
                          Conflicting / Later Quote
                        </span>
                        <span className="font-mono text-slate-800 dark:text-rose-100 break-words">
                          &ldquo;{item.contradiction.latestQuote}&rdquo;
                        </span>
                      </div>
                    </div>
                  ) : item.label === 'Missing' ? (
                    <p className="mt-2 text-xs text-rose-700 dark:text-rose-300/90 italic">
                      Not stated in request
                    </p>
                  ) : (
                    item.quote && (
                      <div className="mt-2 flex flex-wrap items-center gap-1.5 text-[11px]">
                        <span className="text-slate-500 dark:text-zinc-500">Quote:</span>
                        <span className="font-mono text-slate-800 dark:text-zinc-200 bg-slate-100 dark:bg-white/[0.06] border border-slate-200/80 dark:border-white/10 px-1.5 py-0.5 rounded break-words">
                          &ldquo;{item.quote}&rdquo;
                        </span>
                      </div>
                    )
                  )}

                  {item.label === 'Unclear' && unclearReason && (
                    <p className="mt-2 text-xs text-amber-950 dark:text-amber-200/90 bg-amber-50/90 dark:bg-amber-400/[0.08] border border-amber-200/80 dark:border-amber-400/20 rounded-lg px-2.5 py-1.5 leading-relaxed break-words">
                      <span className="font-semibold">
                        {hasContradiction ? 'Why conflict matters:' : 'Why unclear:'}
                      </span>{' '}
                      {unclearReason}
                    </p>
                  )}
                </>
              );

              return (
                <motion.li
                  key={item.id}
                  layout="position"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{
                    type: 'spring',
                    stiffness: 420,
                    damping: 32,
                    delay: Math.min(idx * 0.025, 0.16),
                  }}
                >
                  {isInteractive && target ? (
                    <button
                      type="button"
                      onClick={() => onSelectHighlight(target)}
                      onMouseEnter={() => onHoverHighlight(target)}
                      onMouseLeave={() => onHoverHighlight(null)}
                      aria-pressed={isPinned}
                      className={`group w-full text-left rounded-xl border p-3.5 transition-colors duration-150 cursor-pointer ${
                        isActive
                          ? 'border-amber-400/80 dark:border-amber-400/55 bg-amber-50/40 dark:bg-amber-400/[0.06] shadow-[0_0_0_2px_rgba(245,158,11,0.14)]'
                          : hasContradiction
                            ? 'border-rose-200/90 dark:border-rose-500/25 bg-rose-50/25 dark:bg-rose-500/[0.03] hover:border-rose-400/70 dark:hover:border-rose-400/50'
                            : 'border-slate-200/90 dark:border-white/10 bg-white dark:bg-white/[0.02] hover:border-indigo-400/60 dark:hover:border-white/20 hover:bg-slate-50/80 dark:hover:bg-white/[0.04]'
                      }`}
                    >
                      {cardContent}
                    </button>
                  ) : (
                    <div className="rounded-xl border border-slate-200/80 dark:border-white/8 bg-slate-50/60 dark:bg-white/[0.015] p-3.5">
                      {cardContent}
                    </div>
                  )}
                </motion.li>
              );
            })}
          </AnimatePresence>
        </ul>
      )}
    </motion.div>
  );
}
