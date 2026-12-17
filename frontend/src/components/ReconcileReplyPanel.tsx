import { FormEvent, useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  GitPullRequest,
  History,
  Loader2,
  Sparkles,
} from 'lucide-react';
import { motion } from 'motion/react';
import { AnalysisResult } from '../types/brief';
import { isTbcValue } from '../utils/formatters';

interface ReconcileReplyPanelProps {
  analysis: AnalysisResult;
  isReconciling: boolean;
  reconcileError: string | null;
  onReconcile: (replyText: string) => Promise<void>;
}

const SAMPLE_FOLLOWUP_REPLY =
  'Hi! Here are the details:\n1. Target launch date is June 12.\n2. Booking form should sync with Calendly and we already own our domain on Cloudflare.\n3. We will send all photos and text by June 1.\n4. Brand palette is #0F766E teal with white, and we like stripe.com style minimalism.';

export function ReconcileReplyPanel({
  analysis,
  isReconciling,
  reconcileError,
  onReconcile,
}: ReconcileReplyPanelProps) {
  const [replyText, setReplyText] = useState('');

  const { brief } = analysis;
  const openTbcFields = [
    isTbcValue(brief.visualDesign) && 'Visual Design',
    isTbcValue(brief.targetLaunchDate) && 'Target Launch Date',
    isTbcValue(brief.contentDeadline) && 'Content Deadline',
    isTbcValue(brief.hostingAndIntegrations) && 'Hosting & Integrations',
  ].filter(Boolean) as string[];

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!replyText.trim() || isReconciling) return;
    await onReconcile(replyText);
    setReplyText('');
  };

  return (
    <motion.div
      key="reconcile-reply-panel"
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -6 }}
      transition={{ duration: 0.18 }}
      className="space-y-5"
    >
      {/* Intro + Open TBC Fields */}
      <div className="rounded-xl border border-indigo-200/80 dark:border-indigo-500/25 bg-indigo-50/60 dark:bg-indigo-500/[0.06] p-3.5 space-y-2.5">
        <div className="flex items-start justify-between gap-2">
          <div className="flex items-center gap-2">
            <GitPullRequest
              className="w-4 h-4 text-indigo-600 dark:text-indigo-400 shrink-0"
              aria-hidden="true"
            />
            <h3 className="text-sm font-semibold text-slate-950 dark:text-zinc-100">
              Reconcile Client Follow-Up
            </h3>
          </div>
          <span className="font-mono text-[11px] font-semibold px-2 py-0.5 rounded bg-white dark:bg-[#09090B] border border-indigo-200/80 dark:border-indigo-500/25 text-indigo-700 dark:text-indigo-300">
            Current: v{analysis.version ?? 1}
          </span>
        </div>

        <p className="text-xs text-slate-600 dark:text-zinc-300 leading-relaxed">
          Paste the client&apos;s answers below to auto-fill{' '}
          <span className="font-semibold">To be confirmed</span> fields, update TBC checklist items,
          and record a versioned change log—without overwriting confirmed scope.
        </p>

        {openTbcFields.length > 0 ? (
          <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
            <span className="text-[11px] font-semibold text-amber-800 dark:text-amber-300">
              Open TBC fields:
            </span>
            {openTbcFields.map((field) => (
              <span
                key={field}
                className="px-2 py-0.5 rounded-md text-[10.5px] font-medium bg-amber-100/90 dark:bg-amber-400/15 text-amber-900 dark:text-amber-200 border border-amber-300/70 dark:border-amber-400/25"
              >
                {field}
              </span>
            ))}
          </div>
        ) : (
          <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-emerald-700 dark:text-emerald-300">
            <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
            <span>All core brief fields are defined!</span>
          </div>
        )}
      </div>

      {/* Paste Reply Form */}
      <form onSubmit={handleSubmit} className="space-y-3">
        <div className="flex items-center justify-between gap-2">
          <label
            htmlFor="client-reply-input"
            className="text-xs font-semibold text-slate-700 dark:text-zinc-300"
          >
            Client Follow-up Message
          </label>
          <button
            type="button"
            onClick={() => setReplyText(SAMPLE_FOLLOWUP_REPLY)}
            className="inline-flex items-center gap-1 text-[11px] font-medium text-indigo-600 dark:text-indigo-400 hover:underline cursor-pointer"
          >
            <Sparkles className="w-3 h-3" aria-hidden="true" />
            <span>Load sample reply</span>
          </button>
        </div>

        <textarea
          id="client-reply-input"
          value={replyText}
          onChange={(e) => setReplyText(e.target.value)}
          disabled={isReconciling}
          rows={5}
          placeholder="Paste client answers to your clarifying questions (dates, hosting, brand assets, integrations, or additional requests)..."
          className="w-full rounded-xl border border-slate-200/95 dark:border-white/12 bg-slate-50/80 dark:bg-[#09090B]/90 px-3.5 py-2.5 text-xs sm:text-[13px] leading-relaxed text-slate-900 dark:text-zinc-100 placeholder:text-slate-400 dark:placeholder:text-zinc-500 focus:border-indigo-500 dark:focus:border-indigo-400 focus:bg-white dark:focus:bg-[#0B0B0F] focus:outline-none resize-y"
        />

        {reconcileError && (
          <div
            role="alert"
            className="flex items-start gap-2 rounded-xl border border-rose-200 dark:border-rose-500/35 bg-rose-50 dark:bg-rose-500/10 px-3 py-2 text-xs text-rose-900 dark:text-rose-200"
          >
            <AlertCircle className="w-4 h-4 text-rose-600 dark:text-rose-400 shrink-0 mt-0.5" />
            <span>{reconcileError}</span>
          </div>
        )}

        <button
          type="submit"
          disabled={!replyText.trim() || isReconciling}
          className="w-full inline-flex items-center justify-center gap-2 min-h-[42px] px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed text-white text-xs sm:text-sm font-semibold shadow-[0_0_20px_-4px_rgba(99,102,241,0.65)] transition-colors cursor-pointer"
        >
          {isReconciling ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
              <span>Reconciling reply into brief...</span>
            </>
          ) : (
            <>
              <GitPullRequest className="w-4 h-4" aria-hidden="true" />
              <span>Reconcile Reply &amp; Update Brief</span>
            </>
          )}
        </button>
      </form>

      {/* Version Change Log */}
      <div className="pt-4 border-t border-slate-200/80 dark:border-white/10 space-y-3">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <History
              className="w-4 h-4 text-indigo-600 dark:text-indigo-400 shrink-0"
              aria-hidden="true"
            />
            <h4 className="text-sm font-semibold text-slate-950 dark:text-zinc-100">
              Brief Change Log
            </h4>
          </div>
          <span className="font-mono text-[11px] text-slate-500 dark:text-zinc-400">
            {(analysis.changeLog ?? []).length} updates
          </span>
        </div>

        {!analysis.changeLog || analysis.changeLog.length === 0 ? (
          <p className="rounded-xl border border-dashed border-slate-200 dark:border-white/10 py-6 px-4 text-center text-xs text-slate-500 dark:text-zinc-400">
            No follow-up replies reconciled yet. Version v1 reflects the initial client message.
          </p>
        ) : (
          <div className="space-y-3">
            {analysis.changeLog.map((entry) => (
              <div
                key={entry.id}
                className="rounded-xl border border-slate-200/90 dark:border-white/10 bg-white dark:bg-[#0B0B0E]/80 p-3.5 space-y-2.5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-indigo-700 dark:text-indigo-300">
                    <span className="px-1.5 py-0.5 rounded bg-indigo-50 dark:bg-indigo-500/15 border border-indigo-200/80 dark:border-indigo-500/30">
                      v{entry.version}
                    </span>
                    <span className="text-[11px] font-normal text-slate-500 dark:text-zinc-400">
                      {new Date(entry.timestamp).toLocaleTimeString([], {
                        hour: '2-digit',
                        minute: '2-digit',
                      })}
                    </span>
                  </span>
                  <span className="text-[11px] text-slate-500 dark:text-zinc-400">
                    {entry.changes.length}{' '}
                    {entry.changes.length === 1 ? 'field updated' : 'fields updated'}
                  </span>
                </div>

                <p className="text-[11px] text-slate-500 dark:text-zinc-400 italic border-l-2 border-slate-200 dark:border-white/15 pl-2.5">
                  &ldquo;{entry.replyExcerpt}&rdquo;
                </p>

                <ul className="space-y-1.5">
                  {entry.changes.map((ch, idx) => (
                    <li
                      key={`${entry.id}-${idx}`}
                      className="rounded-lg bg-slate-50 dark:bg-white/[0.03] border border-slate-200/70 dark:border-white/8 px-2.5 py-2 text-xs space-y-1"
                    >
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="font-semibold text-slate-800 dark:text-zinc-200">
                          {ch.target}
                        </span>
                        <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-slate-200/70 dark:bg-white/10 text-slate-600 dark:text-zinc-300">
                          {ch.section}
                        </span>
                      </div>
                      <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
                        <span className="text-amber-800 dark:text-amber-300 line-through">
                          {ch.previousValue}
                        </span>
                        <ArrowRight className="w-3 h-3 text-slate-400 shrink-0" aria-hidden="true" />
                        <span className="font-medium text-emerald-700 dark:text-emerald-300">
                          {ch.newValue}
                        </span>
                      </div>
                      {ch.quote && (
                        <p className="font-mono text-[10.5px] text-slate-500 dark:text-zinc-400">
                          Quote: &ldquo;{ch.quote}&rdquo;
                        </p>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        )}
      </div>
    </motion.div>
  );
}
