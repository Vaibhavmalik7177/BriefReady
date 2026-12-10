import { useState } from 'react';
import {
  Check,
  CheckCheck,
  ClipboardCopy,
  Mail,
  MessageCircle,
  MessageSquareText,
} from 'lucide-react';
import { motion } from 'motion/react';
import { AnalysisResult } from '../types/brief';
import { formatClientQuestions, formatFullBrief } from '../utils/formatters';

interface ClientMessagePreviewProps {
  analysis: AnalysisResult;
  onCopyFullBrief: () => void;
  onCopyClientQuestions: () => void;
  recentCopy: 'brief' | 'questions' | null;
}

type PreviewChannel = 'whatsapp' | 'email';

export function ClientMessagePreview({
  analysis,
  onCopyFullBrief,
  onCopyClientQuestions,
  recentCopy,
}: ClientMessagePreviewProps) {
  const [channel, setChannel] = useState<PreviewChannel>('whatsapp');
  const title = analysis.brief.title.trim() || analysis.projectTitle || 'Project Brief';
  const questionsText = formatClientQuestions(analysis.questions, title);
  const fullBriefText = formatFullBrief(analysis);

  return (
    <motion.div
      key="client-message-preview"
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -6 }}
      transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
      className="space-y-4"
    >
      {/* Channel Switcher + Description */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-xs text-slate-600 dark:text-zinc-400">
          Live preview synced with your brief &amp; question edits.
        </p>

        <div
          role="group"
          aria-label="Choose preview format"
          className="inline-flex items-center gap-1 p-1 rounded-lg bg-slate-100 dark:bg-[#09090B] border border-slate-200 dark:border-white/10"
        >
          <button
            type="button"
            aria-pressed={channel === 'whatsapp'}
            onClick={() => setChannel('whatsapp')}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium transition-colors cursor-pointer ${
              channel === 'whatsapp'
                ? 'bg-white dark:bg-[#1B1B22] text-emerald-700 dark:text-emerald-300 shadow-2xs ring-1 ring-slate-200/80 dark:ring-white/12'
                : 'text-slate-600 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-zinc-200'
            }`}
          >
            <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
            <span>WhatsApp</span>
          </button>

          <button
            type="button"
            aria-pressed={channel === 'email'}
            onClick={() => setChannel('email')}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium transition-colors cursor-pointer ${
              channel === 'email'
                ? 'bg-white dark:bg-[#1B1B22] text-indigo-700 dark:text-indigo-300 shadow-2xs ring-1 ring-slate-200/80 dark:ring-white/12'
                : 'text-slate-600 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-zinc-200'
            }`}
          >
            <Mail className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Email Brief</span>
          </button>
        </div>
      </div>

      {/* WhatsApp Realistic Bubble Preview */}
      {channel === 'whatsapp' ? (
        <div className="rounded-xl border border-slate-200 dark:border-white/10 overflow-hidden bg-[#ECE5DD] dark:bg-[#0B141A]">
          {/* WhatsApp Header */}
          <div className="px-4 py-2.5 bg-emerald-700 dark:bg-[#202C33] text-white flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5 min-w-0">
              <div
                aria-hidden="true"
                className="w-7 h-7 rounded-full bg-white/20 dark:bg-emerald-500/20 text-white dark:text-emerald-300 flex items-center justify-center text-xs font-semibold shrink-0"
              >
                {title.charAt(0).toUpperCase()}
              </div>
              <div className="min-w-0">
                <p className="text-xs font-semibold truncate">{title} — Client</p>
                <p className="text-[11px] text-emerald-100/90 dark:text-zinc-400">
                  Draft message · ready to paste
                </p>
              </div>
            </div>
            <span className="font-mono text-[10px] text-emerald-100/80 dark:text-zinc-400">
              {analysis.questions.length}Q
            </span>
          </div>

          {/* Chat Canvas */}
          <div className="p-4 space-y-3 max-h-[460px] overflow-y-auto panel-scroll">
            <div className="ml-auto max-w-[94%] rounded-xl rounded-tr-xs bg-[#DCF8C6] dark:bg-[#005C4B] text-slate-900 dark:text-zinc-50 px-3.5 py-3 shadow-xs border border-emerald-600/15 dark:border-white/5">
              <p className="text-[13px] leading-relaxed whitespace-pre-wrap break-words">
                {questionsText}
              </p>
              <div className="mt-2 flex items-center justify-end gap-1 text-[10px] text-slate-600 dark:text-emerald-200/80 font-mono">
                <span>Now</span>
                <CheckCheck className="w-3.5 h-3.5 text-sky-600 dark:text-sky-300" aria-hidden="true" />
              </div>
            </div>
          </div>
        </div>
      ) : (
        /* Email Composer Preview */
        <div className="rounded-xl border border-slate-200 dark:border-white/10 overflow-hidden bg-white dark:bg-[#0B0B0E]">
          <div className="px-4 py-3 border-b border-slate-200/80 dark:border-white/10 bg-slate-50/80 dark:bg-white/[0.02] space-y-1.5 text-xs">
            <div className="flex items-center gap-2">
              <span className="text-slate-500 dark:text-zinc-500 w-14 shrink-0">Subject:</span>
              <span className="font-semibold text-slate-900 dark:text-zinc-100 truncate">
                Project Brief &amp; Quick Questions — {title}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-slate-500 dark:text-zinc-500 w-14 shrink-0">Format:</span>
              <span className="font-mono text-[11px] text-indigo-600 dark:text-indigo-400">
                Full Brief + Checklist + Numbered Questions
              </span>
            </div>
          </div>

          <div className="p-4 max-h-[460px] overflow-y-auto panel-scroll">
            <pre className="font-sans text-[13px] leading-relaxed text-slate-800 dark:text-zinc-200 whitespace-pre-wrap break-words">
              {fullBriefText}
            </pre>
          </div>
        </div>
      )}

      {/* One-Click Copy Controls */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 pt-1">
        <motion.button
          type="button"
          whileHover={{ y: -1 }}
          whileTap={{ scale: 0.985 }}
          onClick={onCopyClientQuestions}
          className="flex-1 inline-flex items-center justify-center gap-2 min-h-[42px] px-4 py-2 rounded-xl border border-slate-300 dark:border-white/12 bg-white dark:bg-white/[0.04] text-slate-800 dark:text-zinc-100 text-xs sm:text-sm font-medium hover:bg-slate-50 dark:hover:bg-white/[0.08] transition-colors whitespace-nowrap cursor-pointer"
        >
          {recentCopy === 'questions' ? (
            <>
              <Check className="w-4 h-4 text-emerald-500" aria-hidden="true" />
              <span>Copied Questions</span>
            </>
          ) : (
            <>
              <MessageSquareText className="w-4 h-4 text-indigo-600 dark:text-indigo-400" aria-hidden="true" />
              <span>Copy Questions</span>
            </>
          )}
        </motion.button>

        <motion.button
          type="button"
          whileHover={{ y: -1 }}
          whileTap={{ scale: 0.985 }}
          onClick={onCopyFullBrief}
          className="flex-1 inline-flex items-center justify-center gap-2 min-h-[42px] px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs sm:text-sm font-semibold shadow-[0_0_20px_-4px_rgba(99,102,241,0.65)] transition-colors whitespace-nowrap cursor-pointer"
        >
          {recentCopy === 'brief' ? (
            <>
              <Check className="w-4 h-4" aria-hidden="true" />
              <span>Copied Full Brief!</span>
            </>
          ) : (
            <>
              <ClipboardCopy className="w-4 h-4" aria-hidden="true" />
              <span>Copy Full Brief</span>
            </>
          )}
        </motion.button>
      </div>
    </motion.div>
  );
}
