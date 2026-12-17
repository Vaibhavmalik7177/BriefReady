import { FormEvent, useState } from 'react';
import { Check, CheckSquare, Clock, Plus, Trash2 } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { ChecklistItem } from '../types/brief';

interface DeliverablesChecklistProps {
  items: ChecklistItem[];
  onToggleDone: (id: string) => void;
  onToggleTbc: (id: string) => void;
  onUpdateText: (id: string, text: string) => void;
  onAddItem: (text: string) => void;
  onDeleteItem: (id: string) => void;
}

export function DeliverablesChecklist({
  items,
  onToggleDone,
  onToggleTbc,
  onUpdateText,
  onAddItem,
  onDeleteItem,
}: DeliverablesChecklistProps) {
  const [newDeliverable, setNewDeliverable] = useState('');

  const completedCount = items.filter((item) => item.done).length;
  const progressRatio = items.length > 0 ? completedCount / items.length : 0;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = newDeliverable.trim();
    if (!trimmed) return;
    onAddItem(trimmed);
    setNewDeliverable('');
  };

  return (
    <section
      aria-labelledby="deliverables-checklist-heading"
      className="pt-5 border-t border-slate-200/80 dark:border-white/10 min-w-0"
    >
      <div className="space-y-2.5 mb-3.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <CheckSquare
              className="w-4 h-4 text-indigo-600 dark:text-indigo-400 shrink-0"
              aria-hidden="true"
            />
            <h3
              id="deliverables-checklist-heading"
              className="text-sm font-semibold text-slate-950 dark:text-zinc-100"
            >
              Deliverables Checklist
            </h3>
          </div>
          <span className="font-mono text-[11px] text-slate-500 dark:text-zinc-400 tabular-nums shrink-0">
            {completedCount}/{items.length} done
          </span>
        </div>

        {/* Sleek GPU-composited progress bar */}
        <div
          className="h-1 w-full rounded-full bg-slate-200/80 dark:bg-white/10 overflow-hidden"
          aria-hidden="true"
        >
          <motion.div
            initial={false}
            animate={{ scaleX: progressRatio }}
            transition={{ type: 'spring', stiffness: 320, damping: 32 }}
            style={{ transformOrigin: 'left center' }}
            className="h-full w-full rounded-full bg-indigo-500 dark:bg-indigo-400"
          />
        </div>
      </div>

      {items.length === 0 ? (
        <p className="rounded-xl border border-dashed border-slate-200 dark:border-white/10 py-6 px-4 text-center text-xs text-slate-500 dark:text-zinc-400">
          No deliverables yet. Add your first deliverable below.
        </p>
      ) : (
        <ul className="space-y-2" aria-label="Project deliverables">
          <AnimatePresence initial={false}>
            {items.map((item, idx) => {
              const checkboxId = `deliverable-check-${item.id}`;
              const textId = `deliverable-text-${item.id}`;

              return (
                <motion.li
                  key={item.id}
                  layout="position"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, x: -8 }}
                  transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                  className={`flex items-start gap-2 rounded-xl border p-2 transition-colors focus-within:border-indigo-500/70 dark:focus-within:border-indigo-400/60 ${
                    item.done
                      ? 'border-slate-200/70 dark:border-white/6 bg-slate-50/50 dark:bg-white/[0.015]'
                      : 'border-slate-200/90 dark:border-white/10 bg-white dark:bg-[#0B0B0E]/80 hover:border-slate-300 dark:hover:border-white/15'
                  }`}
                >
                  <div className="relative flex items-center justify-center pt-1.5 pl-0.5 shrink-0">
                    <input
                      id={checkboxId}
                      type="checkbox"
                      checked={item.done}
                      onChange={() => onToggleDone(item.id)}
                      aria-label={`Mark deliverable ${idx + 1} as ${item.done ? 'not done' : 'done'}`}
                      className="peer sr-only"
                    />
                    <label
                      htmlFor={checkboxId}
                      className={`w-4.5 h-4.5 rounded-md border flex items-center justify-center cursor-pointer transition-colors duration-150 peer-focus-visible:ring-2 peer-focus-visible:ring-indigo-500 peer-focus-visible:ring-offset-2 dark:peer-focus-visible:ring-offset-[#111114] ${
                        item.done
                          ? 'bg-indigo-600 dark:bg-indigo-500 border-indigo-600 dark:border-indigo-500 text-white'
                          : 'bg-white dark:bg-transparent border-slate-300 dark:border-white/25 hover:border-indigo-500 dark:hover:border-indigo-400 text-transparent'
                      }`}
                    >
                      <Check className="w-3 h-3" strokeWidth={2.75} aria-hidden="true" />
                    </label>
                  </div>

                  <div className="flex-1 min-w-0">
                    <label htmlFor={textId} className="sr-only">
                      Deliverable {idx + 1} description
                    </label>
                    <textarea
                      id={textId}
                      value={item.text}
                      rows={2}
                      onChange={(e) => onUpdateText(item.id, e.target.value)}
                      className={`w-full min-h-[30px] bg-transparent px-1.5 py-0.5 text-xs sm:text-[13px] leading-snug rounded-md focus:bg-slate-100/70 dark:focus:bg-white/5 focus:outline-none transition-colors resize-none ${
                        item.done
                          ? 'line-through text-slate-400 dark:text-zinc-500'
                          : 'text-slate-900 dark:text-zinc-100'
                      }`}
                    />
                  </div>

                  <div className="flex items-center gap-1 shrink-0 pt-0.5">
                    <button
                      type="button"
                      onClick={() => onToggleTbc(item.id)}
                      aria-pressed={item.tbc}
                      title={
                        item.tbc
                          ? 'Marked TBC — click to mark confirmed'
                          : 'Click to flag as TBC'
                      }
                      className={`inline-flex items-center gap-1 px-1.5 py-1 min-h-[28px] rounded-md text-[10px] font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                        item.tbc
                          ? 'bg-amber-100 dark:bg-amber-400/15 text-amber-900 dark:text-amber-300 border border-amber-300/80 dark:border-amber-400/30'
                          : 'text-slate-400 dark:text-zinc-500 hover:text-slate-700 dark:hover:text-zinc-300 hover:bg-slate-100 dark:hover:bg-white/5'
                      }`}
                    >
                      <Clock className="w-3 h-3 shrink-0" aria-hidden="true" />
                      <span>TBC</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => onDeleteItem(item.id)}
                      aria-label={`Delete deliverable: ${item.text || idx + 1}`}
                      className="inline-flex items-center justify-center w-7 h-7 rounded-md text-slate-400 dark:text-zinc-500 hover:text-rose-700 dark:hover:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-500/10 transition-colors shrink-0 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </motion.li>
              );
            })}
          </AnimatePresence>
        </ul>
      )}

      {/* Add Deliverable Form */}
      <form onSubmit={handleSubmit} className="mt-3 flex flex-col sm:flex-row gap-2">
        <div className="flex-1 min-w-0">
          <label htmlFor="new-deliverable-input" className="sr-only">
            Add a new deliverable
          </label>
          <input
            id="new-deliverable-input"
            type="text"
            value={newDeliverable}
            onChange={(e) => setNewDeliverable(e.target.value)}
            placeholder="Add a deliverable..."
            className="w-full min-h-[38px] rounded-xl border border-slate-200 dark:border-white/10 bg-slate-50/70 dark:bg-[#09090B]/80 px-3 py-1.5 text-xs sm:text-[13px] text-slate-900 dark:text-zinc-100 placeholder:text-slate-400 dark:placeholder:text-zinc-500 focus:border-indigo-500 dark:focus:border-indigo-400 focus:bg-white dark:focus:bg-[#0B0B0F] focus:outline-none transition-colors"
          />
        </div>
        <button
          type="submit"
          disabled={!newDeliverable.trim()}
          className="inline-flex items-center justify-center gap-1.5 min-h-[38px] px-3.5 py-1.5 rounded-xl border border-indigo-200 dark:border-indigo-500/30 bg-indigo-50 dark:bg-indigo-500/12 text-indigo-700 dark:text-indigo-300 text-xs font-semibold hover:bg-indigo-100 dark:hover:bg-indigo-500/20 disabled:opacity-45 disabled:cursor-not-allowed transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Plus className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Add deliverable</span>
        </button>
      </form>
    </section>
  );
}
