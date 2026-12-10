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
    <motion.section
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.34, ease: [0.16, 1, 0.3, 1] }}
      aria-labelledby="deliverables-checklist-heading"
      className="brief-card rounded-2xl p-4 sm:p-6 min-w-0 flex flex-col"
    >
      <div className="pb-4 border-b border-slate-100 space-y-3">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <div
                className="w-7 h-7 rounded-lg bg-slate-100 text-indigo-600 flex items-center justify-center shrink-0"
                aria-hidden="true"
              >
                <CheckSquare className="w-4 h-4" />
              </div>
              <h2
                id="deliverables-checklist-heading"
                className="text-base font-semibold text-slate-950"
              >
                Deliverables Checklist
              </h2>
            </div>
            <p className="text-xs text-slate-500 mt-1.5">
              Tick off items, edit deliverables inline, or add custom tasks.
            </p>
          </div>
          <span className="text-xs font-medium text-slate-600 tabular-nums pt-0.5 shrink-0">
            {completedCount} of {items.length} done
          </span>
        </div>

        {/* Sleek GPU-accelerated completion bar */}
        <div
          className="h-1.5 w-full rounded-full bg-slate-100 overflow-hidden"
          aria-hidden="true"
        >
          <motion.div
            initial={false}
            animate={{ scaleX: progressRatio }}
            transition={{ type: 'spring', stiffness: 300, damping: 32 }}
            style={{ transformOrigin: 'left center' }}
            className="h-full w-full rounded-full bg-indigo-600"
          />
        </div>
      </div>

      {items.length === 0 ? (
        <p className="mt-4 rounded-xl border border-dashed border-slate-200 py-8 px-4 text-center text-sm text-slate-500">
          No deliverables yet. Add your first deliverable below.
        </p>
      ) : (
        <ul className="mt-4 space-y-2" aria-label="Project deliverables">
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
                  exit={{ opacity: 0, x: -10 }}
                  transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                  className={`flex items-start gap-2 sm:gap-2.5 rounded-xl border p-2 sm:p-2.5 transition-colors focus-within:border-indigo-400 focus-within:bg-white ${
                    item.done
                      ? 'border-slate-200/70 bg-slate-50/35'
                      : 'border-slate-200/90 bg-white hover:border-slate-300'
                  }`}
                >
                  <div className="relative flex items-center justify-center pt-1.5 pl-1 shrink-0">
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
                      className={`w-5 h-5 rounded-md border flex items-center justify-center cursor-pointer transition-all duration-150 peer-focus-visible:ring-2 peer-focus-visible:ring-indigo-500 peer-focus-visible:ring-offset-2 ${
                        item.done
                          ? 'bg-indigo-600 border-indigo-600 text-white'
                          : 'bg-white border-slate-300 hover:border-indigo-400 text-transparent'
                      }`}
                    >
                      <Check className="w-3.5 h-3.5" strokeWidth={2.75} aria-hidden="true" />
                    </label>
                  </div>

                  <div className="flex-1 min-w-0">
                    <label htmlFor={textId} className="sr-only">
                      Deliverable {idx + 1} description
                    </label>
                    <input
                      id={textId}
                      type="text"
                      value={item.text}
                      onChange={(e) => onUpdateText(item.id, e.target.value)}
                      className={`w-full min-h-[34px] bg-transparent px-1.5 py-1 text-sm rounded-md focus:bg-slate-50/70 focus:outline-none transition-colors ${
                        item.done
                          ? 'line-through text-slate-400'
                          : 'text-slate-900'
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
                      className={`inline-flex items-center gap-1 px-2 py-1.5 min-h-[32px] rounded-lg text-[11px] font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                        item.tbc
                          ? 'bg-amber-100/90 text-amber-900 border border-amber-300/80 hover:bg-amber-200/70'
                          : 'text-slate-400 hover:text-slate-700 hover:bg-slate-100'
                      }`}
                    >
                      <Clock className="w-3 h-3 shrink-0" aria-hidden="true" />
                      <span>TBC</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => onDeleteItem(item.id)}
                      aria-label={`Delete deliverable: ${item.text || idx + 1}`}
                      className="inline-flex items-center justify-center w-8 h-8 rounded-lg text-slate-400 hover:text-rose-700 hover:bg-rose-50 transition-colors shrink-0 cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </motion.li>
              );
            })}
          </AnimatePresence>
        </ul>
      )}

      {/* Add Deliverable Form */}
      <form
        onSubmit={handleSubmit}
        className="mt-4 pt-4 border-t border-slate-100 flex flex-col sm:flex-row gap-2"
      >
        <div className="flex-1 min-w-0">
          <label htmlFor="new-deliverable-input" className="sr-only">
            Add a new deliverable
          </label>
          <input
            id="new-deliverable-input"
            type="text"
            value={newDeliverable}
            onChange={(e) => setNewDeliverable(e.target.value)}
            placeholder="Add a deliverable (e.g., Connect booking form to email)..."
            className="w-full min-h-[42px] rounded-xl border border-slate-300/90 bg-white px-3.5 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:shadow-[0_0_0_3px_rgba(79,70,229,0.1)] focus:outline-none transition-all"
          />
        </div>
        <motion.button
          type="submit"
          whileTap={!newDeliverable.trim() ? undefined : { scale: 0.98 }}
          disabled={!newDeliverable.trim()}
          className="inline-flex items-center justify-center gap-1.5 min-h-[42px] px-4 py-2 rounded-xl border border-indigo-200 bg-indigo-50 text-indigo-700 text-sm font-semibold hover:bg-indigo-100 disabled:opacity-45 disabled:cursor-not-allowed transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Plus className="w-4 h-4" aria-hidden="true" />
          <span>Add deliverable</span>
        </motion.button>
      </form>
    </motion.section>
  );
}
