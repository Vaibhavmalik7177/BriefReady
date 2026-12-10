import {
  AlertTriangle,
  CheckCircle2,
  Crosshair,
  HelpCircle,
  ListChecks,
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
  onSelectHighlight: (target: HighlightTarget) => void;
}

const FILTER_OPTIONS: FilterLabel[] = ['All', 'Confirmed', 'Unclear', 'Missing'];

export function RequirementBreakdown({
  items,
  vagueTerms,
  activeFilter,
  onFilterChange,
  activeHighlight,
  onSelectHighlight,
}: RequirementBreakdownProps) {
  const counts: Record<FilterLabel, number> = {
    All: items.length,
    Confirmed: items.filter((i) => i.label === 'Confirmed').length,
    Unclear: items.filter((i) => i.label === 'Unclear').length,
    Missing: items.filter((i) => i.label === 'Missing').length,
  };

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

  const selectedVagueTerm =
    activeHighlight?.label === 'Vague'
      ? vagueTerms.find((v) => `vague-${v.term}` === activeHighlight.sourceId)
      : undefined;

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.36, delay: 0.04, ease: [0.16, 1, 0.3, 1] }}
      className="brief-card rounded-2xl p-4 sm:p-6 min-w-0 space-y-5"
    >
      {/* Header & Summary */}
      <div className="flex flex-col gap-3.5 pb-4 border-b border-slate-100">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <div
              className="w-7 h-7 rounded-lg bg-slate-100 text-indigo-600 flex items-center justify-center shrink-0"
              aria-hidden="true"
            >
              <ListChecks className="w-4 h-4" />
            </div>
            <h2 className="text-base font-semibold text-slate-950">
              Requirement Breakdown
            </h2>
          </div>
          <p className="text-xs text-slate-500 tabular-nums">
            {counts.Confirmed} Confirmed · {counts.Unclear} Unclear · {counts.Missing} Missing
          </p>
        </div>

        {/* Sliding Segmented Filter Control */}
        <div
          role="group"
          aria-label="Filter requirements by clarity status"
          className="flex flex-wrap items-center gap-1 p-1 bg-slate-100/95 rounded-xl border border-slate-200/70"
        >
          {FILTER_OPTIONS.map((option) => {
            const isActive = activeFilter === option;
            return (
              <button
                key={option}
                type="button"
                aria-pressed={isActive}
                onClick={() => onFilterChange(option)}
                className={`relative inline-flex items-center gap-1.5 px-3 py-1.5 min-h-[36px] text-xs font-medium rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
                  isActive
                    ? 'text-indigo-700'
                    : 'text-slate-600 hover:text-slate-950'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeRequirementFilter"
                    transition={{ type: 'spring', stiffness: 460, damping: 34 }}
                    aria-hidden="true"
                    className="absolute inset-0 rounded-lg bg-white shadow-[0_1px_2px_rgba(15,23,42,0.08)] ring-1 ring-slate-200/80"
                  />
                )}
                <span className="relative z-10">{option}</span>
                <span
                  className={`relative z-10 tabular-nums text-[11px] font-mono ${
                    isActive ? 'text-indigo-600 font-semibold' : 'text-slate-400'
                  }`}
                >
                  {counts[option]}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Flagged Vague Terms Strip */}
      {vagueTerms.length > 0 && (
        <div className="rounded-xl border border-amber-200/80 bg-amber-50/45 p-3.5 sm:p-4 space-y-2.5">
          <div className="flex items-center gap-2 text-xs font-semibold text-amber-950">
            <AlertTriangle className="w-3.5 h-3.5 text-amber-600 shrink-0" aria-hidden="true" />
            <span>Flagged vague terms — click any term to highlight in request</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {vagueTerms.map((vt) => {
              const sourceId = `vague-${vt.term}`;
              const isSelected = activeHighlight?.sourceId === sourceId;
              return (
                <motion.button
                  key={sourceId}
                  type="button"
                  whileHover={{ y: -1 }}
                  whileTap={{ scale: 0.97 }}
                  transition={{ duration: 0.12 }}
                  onClick={() =>
                    onSelectHighlight({
                      quote: vt.quote || vt.term,
                      sourceId,
                      label: 'Vague',
                      reason: vt.reason,
                    })
                  }
                  aria-pressed={isSelected}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 min-h-[34px] rounded-lg text-xs font-medium transition-colors whitespace-nowrap border cursor-pointer ${
                    isSelected
                      ? 'bg-amber-200 border-amber-500 text-slate-950 shadow-xs'
                      : 'bg-white border-amber-300/80 text-amber-950 hover:bg-amber-100/80 hover:border-amber-400'
                  }`}
                >
                  <span className="font-mono">&ldquo;{vt.term}&rdquo;</span>
                </motion.button>
              );
            })}
          </div>
          <AnimatePresence initial={false}>
            {selectedVagueTerm && (
              <motion.p
                key={selectedVagueTerm.term}
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.18 }}
                className="text-xs text-amber-950/90 pt-2 leading-relaxed border-t border-amber-200/70"
              >
                <span className="font-semibold">&ldquo;{selectedVagueTerm.term}&rdquo;:</span>{' '}
                {selectedVagueTerm.reason}
              </motion.p>
            )}
          </AnimatePresence>
        </div>
      )}

      {/* Requirement Cards List */}
      {filteredItems.length === 0 ? (
        <div className="rounded-xl border border-dashed border-slate-200 py-10 px-4 text-center text-sm text-slate-500">
          No requirements match the &ldquo;{activeFilter}&rdquo; filter.
        </div>
      ) : (
        <ul className="space-y-3" aria-label="Requirement items">
          <AnimatePresence mode="popLayout" initial={false}>
            {filteredItems.map((item, idx) => {
              const isInteractive =
                (item.label === 'Confirmed' || item.label === 'Unclear') &&
                Boolean(item.quote);
              const isSelected = activeHighlight?.sourceId === item.id;
              const unclearReason =
                item.label === 'Unclear' ? findVagueReason(item) : undefined;

              const badge =
                item.label === 'Confirmed' ? (
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md text-xs font-semibold bg-emerald-50 text-emerald-800 border border-emerald-200/90 whitespace-nowrap shrink-0">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" aria-hidden="true" />
                    <span>Confirmed</span>
                  </span>
                ) : item.label === 'Unclear' ? (
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md text-xs font-semibold bg-amber-50 text-amber-900 border border-amber-200/90 whitespace-nowrap shrink-0">
                    <AlertTriangle className="w-3.5 h-3.5 text-amber-600 shrink-0" aria-hidden="true" />
                    <span>Unclear</span>
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md text-xs font-semibold bg-rose-50 text-rose-800 border border-rose-200/90 whitespace-nowrap shrink-0">
                    <HelpCircle className="w-3.5 h-3.5 text-rose-600 shrink-0" aria-hidden="true" />
                    <span>Missing</span>
                  </span>
                );

              const content = (
                <>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2 min-w-0">
                      {badge}
                      <span aria-hidden="true" className="text-slate-300 text-xs">
                        ·
                      </span>
                      <span className="text-xs font-medium text-slate-500 truncate">
                        {item.category}
                      </span>
                    </div>
                    {isInteractive && (
                      <span
                        className={`inline-flex items-center gap-1 text-xs font-medium whitespace-nowrap transition-colors ${
                          isSelected
                            ? 'text-indigo-700'
                            : 'text-slate-400 group-hover:text-indigo-600'
                        }`}
                      >
                        <Crosshair className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{isSelected ? 'Highlighted' : 'Locate quote'}</span>
                      </span>
                    )}
                  </div>

                  <p className="mt-2.5 text-sm font-medium text-slate-900 leading-relaxed break-words">
                    {item.point}
                  </p>

                  {item.label === 'Missing' ? (
                    <p className="mt-2 text-xs text-rose-700/90 italic">
                      Not stated in request
                    </p>
                  ) : (
                    item.quote && (
                      <div className="mt-2.5 text-xs text-slate-500 break-words flex flex-wrap items-center gap-1.5">
                        <span>Quote:</span>
                        <span className="font-mono text-slate-800 bg-slate-100/90 border border-slate-200/70 px-1.5 py-0.5 rounded-md">
                          &ldquo;{item.quote}&rdquo;
                        </span>
                      </div>
                    )
                  )}

                  {item.label === 'Unclear' && unclearReason && (
                    <p className="mt-2.5 text-xs text-amber-950/90 bg-amber-50/75 border border-amber-200/70 rounded-lg px-3 py-2 leading-relaxed break-words">
                      <span className="font-semibold text-amber-950">Why unclear:</span>{' '}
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
                    duration: 0.2,
                    delay: Math.min(idx * 0.025, 0.18),
                    ease: [0.16, 1, 0.3, 1],
                  }}
                >
                  {isInteractive ? (
                    <button
                      type="button"
                      onClick={() =>
                        onSelectHighlight({
                          quote: item.quote as string,
                          sourceId: item.id,
                          label: item.label,
                          reason: unclearReason,
                        })
                      }
                      aria-pressed={isSelected}
                      className={`group w-full text-left rounded-xl border p-4 transition-all duration-150 cursor-pointer ${
                        isSelected
                          ? 'border-indigo-500 bg-indigo-50/35 shadow-[0_0_0_3px_rgba(79,70,229,0.1)]'
                          : 'border-slate-200/90 bg-white hover:border-indigo-300 hover:bg-slate-50/60 hover:-translate-y-[1px]'
                      }`}
                    >
                      {content}
                    </button>
                  ) : (
                    <div className="rounded-xl border border-slate-200/80 bg-slate-50/50 p-4">
                      {content}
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
