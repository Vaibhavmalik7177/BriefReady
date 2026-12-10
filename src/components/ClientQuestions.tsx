import { FormEvent, useState } from 'react';
import { HelpCircle, Plus, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { ClientQuestion } from '../types/brief';

interface ClientQuestionsProps {
  questions: ClientQuestion[];
  onUpdateQuestion: (id: string, text: string) => void;
  onDismissQuestion: (id: string) => void;
  onAddQuestion: (category: string, text: string) => void;
}

const QUESTION_CATEGORIES = [
  'Timeline',
  'Scope',
  'Content',
  'Visual Design',
  'Integrations',
  'Hosting & Domain',
  'Budget',
  'Sign-off',
];

export function ClientQuestions({
  questions,
  onUpdateQuestion,
  onDismissQuestion,
  onAddQuestion,
}: ClientQuestionsProps) {
  const [newText, setNewText] = useState('');
  const [newCategory, setNewCategory] = useState('Scope');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = newText.trim();
    if (!trimmed) return;
    onAddQuestion(newCategory, trimmed);
    setNewText('');
  };

  return (
    <section
      aria-labelledby="client-questions-heading"
      className="pt-5 border-t border-slate-200/80 dark:border-white/10 min-w-0"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3.5">
        <div className="flex items-center gap-2">
          <HelpCircle
            className="w-4 h-4 text-indigo-600 dark:text-indigo-400 shrink-0"
            aria-hidden="true"
          />
          <h3
            id="client-questions-heading"
            className="text-sm font-semibold text-slate-950 dark:text-zinc-100"
          >
            Prioritised Client Questions
          </h3>
        </div>
        <span className="font-mono text-[11px] text-slate-500 dark:text-zinc-400 tabular-nums shrink-0">
          {questions.length} {questions.length === 1 ? 'question' : 'questions'}
        </span>
      </div>

      {questions.length === 0 ? (
        <p className="rounded-xl border border-dashed border-slate-200 dark:border-white/10 py-6 px-4 text-center text-xs text-slate-500 dark:text-zinc-400">
          All questions dismissed. Add a custom follow-up question below if needed.
        </p>
      ) : (
        <ol className="space-y-2.5" aria-label="Prioritised questions for the client">
          <AnimatePresence initial={false}>
            {questions.map((question, index) => {
              const inputId = `client-question-${question.id}`;
              const paddedNum = String(index + 1).padStart(2, '0');

              return (
                <motion.li
                  key={question.id}
                  layout="position"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, x: 8 }}
                  transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                  className="flex items-start gap-2.5 rounded-xl border border-slate-200/90 dark:border-white/10 bg-white dark:bg-[#0B0B0E]/80 hover:border-slate-300 dark:hover:border-white/15 p-2.5 focus-within:border-indigo-500/70 dark:focus-within:border-indigo-400/60 transition-colors"
                >
                  <span
                    aria-hidden="true"
                    className="inline-flex items-center justify-center w-6 h-6 rounded-md bg-indigo-50 dark:bg-indigo-500/15 text-indigo-700 dark:text-indigo-300 font-mono text-[11px] font-semibold tabular-nums shrink-0 mt-0.5"
                  >
                    {paddedNum}
                  </span>

                  <div className="flex-1 min-w-0 space-y-1">
                    <div className="flex items-center gap-1.5 text-[11px]">
                      <span className="font-semibold text-indigo-700 dark:text-indigo-300">
                        {question.category}
                      </span>
                      <span aria-hidden="true" className="text-slate-300 dark:text-zinc-600">
                        ·
                      </span>
                      <span className="font-mono text-[10px] text-slate-400 dark:text-zinc-500 tabular-nums">
                        P{index + 1}
                      </span>
                    </div>

                    <label htmlFor={inputId} className="sr-only">
                      Question {index + 1} ({question.category})
                    </label>
                    <textarea
                      id={inputId}
                      value={question.text}
                      rows={2}
                      onChange={(e) => onUpdateQuestion(question.id, e.target.value)}
                      className="w-full rounded-lg border border-transparent hover:border-slate-200 dark:hover:border-white/10 focus:border-indigo-400/70 bg-transparent focus:bg-slate-50/70 dark:focus:bg-white/[0.03] px-1.5 py-1 -mx-1.5 text-xs sm:text-[13px] leading-relaxed text-slate-900 dark:text-zinc-100 focus:outline-none resize-y transition-colors"
                    />
                  </div>

                  <button
                    type="button"
                    onClick={() => onDismissQuestion(question.id)}
                    aria-label={`Dismiss question ${index + 1}`}
                    title="Dismiss question"
                    className="inline-flex items-center justify-center w-7 h-7 rounded-md text-slate-400 dark:text-zinc-500 hover:text-rose-700 dark:hover:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-500/10 transition-colors shrink-0 cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </motion.li>
              );
            })}
          </AnimatePresence>
        </ol>
      )}

      {/* Add Question Form */}
      <form onSubmit={handleSubmit} className="mt-3 flex flex-col sm:flex-row gap-2">
        <div className="sm:w-32 shrink-0">
          <label htmlFor="new-question-category" className="sr-only">
            Question category
          </label>
          <select
            id="new-question-category"
            value={newCategory}
            onChange={(e) => setNewCategory(e.target.value)}
            className="w-full min-h-[38px] rounded-xl border border-slate-200 dark:border-white/10 bg-slate-50/70 dark:bg-[#09090B] px-2.5 py-1.5 text-xs text-slate-800 dark:text-zinc-200 focus:border-indigo-500 dark:focus:border-indigo-400 focus:outline-none"
          >
            {QUESTION_CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>

        <div className="flex-1 min-w-0">
          <label htmlFor="new-question-input" className="sr-only">
            Add a new client question
          </label>
          <input
            id="new-question-input"
            type="text"
            value={newText}
            onChange={(e) => setNewText(e.target.value)}
            placeholder="Write a follow-up question..."
            className="w-full min-h-[38px] rounded-xl border border-slate-200 dark:border-white/10 bg-slate-50/70 dark:bg-[#09090B]/80 px-3 py-1.5 text-xs sm:text-[13px] text-slate-900 dark:text-zinc-100 placeholder:text-slate-400 dark:placeholder:text-zinc-500 focus:border-indigo-500 dark:focus:border-indigo-400 focus:bg-white dark:focus:bg-[#0B0B0F] focus:outline-none transition-colors"
          />
        </div>

        <button
          type="submit"
          disabled={!newText.trim()}
          className="inline-flex items-center justify-center gap-1.5 min-h-[38px] px-3.5 py-1.5 rounded-xl border border-indigo-200 dark:border-indigo-500/30 bg-indigo-50 dark:bg-indigo-500/12 text-indigo-700 dark:text-indigo-300 text-xs font-semibold hover:bg-indigo-100 dark:hover:bg-indigo-500/20 disabled:opacity-45 disabled:cursor-not-allowed transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Plus className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Add question</span>
        </button>
      </form>
    </section>
  );
}
