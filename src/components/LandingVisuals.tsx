import {
  AlertCircle,
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  ClipboardCheck,
  ClipboardCopy,
  HelpCircle,
  Inbox,
  MessageSquareText,
} from 'lucide-react';
import { motion } from 'motion/react';

export function ChaosFloatingCard() {
  return (
    <motion.div
      initial={{ opacity: 0, x: -18, y: 8 }}
      animate={{ opacity: 1, x: 0, y: [0, -5, 0] }}
      transition={{
        opacity: { duration: 0.45, delay: 0.15 },
        x: { duration: 0.45, delay: 0.15, ease: [0.16, 1, 0.3, 1] },
        y: { duration: 6, repeat: Infinity, ease: 'easeInOut' },
      }}
      whileHover={{ y: -8, scale: 1.02 }}
      aria-hidden="true"
      className="relative rounded-2xl border border-slate-200/80 dark:border-white/15 bg-white/75 dark:bg-slate-900/55 backdrop-blur-xl p-3.5 shadow-[0_12px_36px_-16px_rgba(79,70,229,0.14)] dark:shadow-[inset_0_1px_0_0_rgba(255,255,255,0.08),0_20px_44px_-18px_rgba(2,6,23,0.85)] select-none"
    >
      {/* Subtle Rose Ambient Edge Glow */}
      <div className="pointer-events-none absolute -top-6 -left-6 w-24 h-24 rounded-full bg-rose-500/12 dark:bg-rose-500/18 blur-2xl" />

      {/* Header + Red Alert Badge */}
      <div className="relative z-10 flex items-center justify-between gap-2 pb-2.5 border-b border-slate-200/70 dark:border-white/[0.08]">
        <span className="text-[11px] font-semibold text-slate-800 dark:text-zinc-200 truncate">
          Messy Client Chat
        </span>
        <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-md bg-rose-500/12 border border-rose-500/25 text-[10px] font-semibold text-rose-700 dark:text-rose-300 shrink-0">
          <AlertCircle className="w-3 h-3" />
          <span>3 Risks</span>
        </span>
      </div>

      {/* Illustrated Speech Bubble with Squiggly / Blurred Lines + Warning Tags */}
      <div className="relative z-10 mt-3 rounded-xl rounded-tl-xs border border-slate-200/80 dark:border-white/[0.08] bg-slate-50/90 dark:bg-white/[0.03] p-2.5 space-y-2">
        {/* Squiggly abstract text line */}
        <svg viewBox="0 0 180 12" className="w-full h-2.5 text-slate-300 dark:text-zinc-700">
          <path
            d="M2 6 Q 10 2, 18 6 T 34 6 T 50 6 T 66 6 T 82 6 T 98 6 T 114 6 T 130 6 T 146 6 T 162 6"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
        </svg>

        <div className="flex flex-wrap items-center gap-1.5">
          <span className="h-2 w-10 rounded-full bg-slate-200 dark:bg-zinc-700/80 blur-[0.4px]" />
          <span className="px-1.5 py-0.5 rounded bg-amber-400/20 border border-amber-500/40 font-mono text-[10px] font-semibold text-amber-900 dark:text-amber-300">
            modern website
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <span className="px-1.5 py-0.5 rounded bg-rose-500/15 border border-rose-500/35 font-mono text-[10px] font-semibold text-rose-800 dark:text-rose-300">
            ASAP
          </span>
          <span className="h-2 w-16 rounded-full bg-slate-200 dark:bg-zinc-700/70 blur-[0.5px]" />
          <span className="h-2 w-8 rounded-full bg-slate-200/80 dark:bg-zinc-800 blur-[0.5px]" />
        </div>
      </div>

      {/* Bottom Warning Tag */}
      <div className="relative z-10 mt-3 flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-amber-500/12 border border-amber-500/25 text-[10px] font-semibold text-amber-800 dark:text-amber-300">
          <AlertTriangle className="w-3 h-3" />
          <span>Unclear Wording</span>
        </span>
        <span className="font-mono text-[10px] text-rose-600 dark:text-rose-400 font-medium">
          No deadline
        </span>
      </div>
    </motion.div>
  );
}

export function ClarityFloatingCard() {
  const radius = 15;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference * (1 - 0.92);

  return (
    <motion.div
      initial={{ opacity: 0, x: 18, y: 8 }}
      animate={{ opacity: 1, x: 0, y: [0, -6, 0] }}
      transition={{
        opacity: { duration: 0.45, delay: 0.2 },
        x: { duration: 0.45, delay: 0.2, ease: [0.16, 1, 0.3, 1] },
        y: { duration: 6.5, repeat: Infinity, ease: 'easeInOut', delay: 0.6 },
      }}
      whileHover={{ y: -8, scale: 1.02 }}
      aria-hidden="true"
      className="relative rounded-2xl border border-slate-200/80 dark:border-white/15 bg-white/75 dark:bg-slate-900/55 backdrop-blur-xl p-3.5 shadow-[0_12px_36px_-16px_rgba(79,70,229,0.14)] dark:shadow-[inset_0_1px_0_0_rgba(255,255,255,0.08),0_20px_44px_-18px_rgba(2,6,23,0.85)] select-none"
    >
      {/* Subtle Emerald Ambient Edge Glow */}
      <div className="pointer-events-none absolute -top-6 -right-6 w-24 h-24 rounded-full bg-emerald-500/12 dark:bg-emerald-500/18 blur-2xl" />

      {/* Header + Scope Confirmed */}
      <div className="relative z-10 flex items-center justify-between gap-2 pb-2.5 border-b border-slate-200/70 dark:border-white/[0.08]">
        <span className="text-[11px] font-semibold text-slate-800 dark:text-zinc-200 truncate">
          Generated Brief Preview
        </span>
        <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-md bg-emerald-500/12 border border-emerald-500/25 text-[10px] font-semibold text-emerald-700 dark:text-emerald-300 shrink-0">
          <CheckCircle2 className="w-3 h-3" />
          <span>Confirmed</span>
        </span>
      </div>

      {/* 92% Clarity Score Mini-Gauge */}
      <div className="relative z-10 mt-2.5 flex items-center gap-2.5 rounded-xl border border-slate-200/75 dark:border-white/[0.08] bg-slate-50/80 dark:bg-white/[0.025] px-2.5 py-2">
        <div className="relative w-9 h-9 shrink-0">
          <svg viewBox="0 0 38 38" className="w-9 h-9 -rotate-90">
            <circle
              cx="19"
              cy="19"
              r={radius}
              fill="none"
              strokeWidth="3.5"
              className="stroke-slate-200 dark:stroke-white/10"
            />
            <circle
              cx="19"
              cy="19"
              r={radius}
              fill="none"
              strokeWidth="3.5"
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={dashOffset}
              className="stroke-emerald-500 dark:stroke-emerald-400"
            />
          </svg>
          <span className="absolute inset-0 flex items-center justify-center font-mono text-[9px] font-bold text-slate-900 dark:text-zinc-100">
            92%
          </span>
        </div>
        <div className="min-w-0">
          <p className="text-[11px] font-semibold text-slate-900 dark:text-zinc-100 leading-tight">
            Clarity Score
          </p>
          <p className="text-[10px] text-emerald-700 dark:text-emerald-400 font-medium">
            Scope Confirmed
          </p>
        </div>
      </div>

      {/* Mini Checklist */}
      <div className="relative z-10 mt-2.5 space-y-1.5">
        {['Home & Treatments', 'Doctor Profiles', 'Booking Form'].map((row) => (
          <div
            key={row}
            className="flex items-center gap-1.5 text-[11px] text-slate-700 dark:text-zinc-300"
          >
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
            <span className="truncate">{row}</span>
          </div>
        ))}
      </div>

      {/* 4 Neat Client Questions Footer */}
      <div className="relative z-10 mt-2.5 pt-2 border-t border-slate-200/70 dark:border-white/[0.08] flex items-center justify-between text-[10px] font-medium text-indigo-700 dark:text-indigo-300">
        <span className="inline-flex items-center gap-1">
          <MessageSquareText className="w-3 h-3" />
          <span>4 client questions</span>
        </span>
        <span className="font-mono text-slate-400 dark:text-zinc-500">Ready</span>
      </div>
    </motion.div>
  );
}

export function ConnectingLightBeam({ direction }: { direction: 'left' | 'right' }) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none hidden xl:flex items-center justify-center w-8 shrink-0"
    >
      <svg viewBox="0 0 40 24" className="w-10 h-6 overflow-visible">
        <defs>
          <linearGradient
            id={`beam-grad-${direction}`}
            x1="0%"
            y1="50%"
            x2="100%"
            y2="50%"
          >
            <stop
              offset="0%"
              stopColor={direction === 'left' ? '#f59e0b' : '#8b5cf6'}
              stopOpacity="0.25"
            />
            <stop
              offset="50%"
              stopColor={direction === 'left' ? '#8b5cf6' : '#10b981'}
              stopOpacity="0.85"
            />
            <stop
              offset="100%"
              stopColor={direction === 'left' ? '#6366f1' : '#10b981'}
              stopOpacity="0.3"
            />
          </linearGradient>
        </defs>
        <path
          d="M0 12 L40 12"
          fill="none"
          stroke={`url(#beam-grad-${direction})`}
          strokeWidth="1.5"
          strokeOpacity="0.4"
        />
        <path
          d="M0 12 L40 12"
          fill="none"
          stroke={`url(#beam-grad-${direction})`}
          strokeWidth="2.2"
          strokeLinecap="round"
          className="beam-dash-flow"
        />
      </svg>
    </div>
  );
}

export function HowItWorksBento() {
  return (
    <section
      aria-label="How BriefReady works"
      className="w-full max-w-5xl mx-auto pt-6 sm:pt-10"
    >
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Card 1: Paste Unstructured Chat */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
          whileHover={{ y: -3 }}
          className="obsidian-card rounded-2xl p-4 sm:p-5 flex flex-col justify-between gap-4 transition-colors hover:border-violet-500/35"
        >
          {/* Mini Illustration */}
          <div
            aria-hidden="true"
            className="h-24 rounded-xl border border-slate-200/80 dark:border-white/[0.07] bg-slate-50/80 dark:bg-white/[0.02] p-3 flex items-center justify-between gap-2.5 overflow-hidden"
          >
            <div className="flex-1 rounded-lg border border-slate-200 dark:border-white/10 bg-white dark:bg-[#131319] p-2 space-y-1.5">
              <div className="flex items-center gap-1.5 text-[10px] font-medium text-slate-500 dark:text-zinc-400">
                <Inbox className="w-3 h-3 text-indigo-500" />
                <span>Client Chat</span>
              </div>
              <div className="h-1.5 w-full rounded bg-slate-200 dark:bg-zinc-700" />
              <div className="h-1.5 w-3/4 rounded bg-slate-200 dark:bg-zinc-800" />
            </div>

            <ArrowRight className="w-4 h-4 text-violet-500 shrink-0" />

            <div className="flex-1 rounded-lg border border-indigo-500/25 bg-indigo-500/[0.07] p-2 space-y-1.5">
              <div className="h-1.5 w-2/3 rounded bg-indigo-500/60" />
              <div className="h-1.5 w-full rounded bg-indigo-400/40" />
              <div className="h-1.5 w-5/6 rounded bg-indigo-400/30" />
            </div>
          </div>

          <div>
            <h2 className="text-sm font-semibold text-slate-950 dark:text-zinc-100">
              1. Paste Unstructured Chat
            </h2>
            <p className="mt-1 text-xs text-slate-600 dark:text-zinc-400 leading-relaxed">
              Drop in raw emails, WhatsApp notes, or Slack threads without manual formatting.
            </p>
          </div>
        </motion.div>

        {/* Card 2: Extract & Flag */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
          whileHover={{ y: -3 }}
          className="obsidian-card rounded-2xl p-4 sm:p-5 flex flex-col justify-between gap-4 transition-colors hover:border-violet-500/35"
        >
          {/* Mini Illustration */}
          <div
            aria-hidden="true"
            className="h-24 rounded-xl border border-slate-200/80 dark:border-white/[0.07] bg-slate-50/80 dark:bg-white/[0.02] p-3 flex flex-col justify-center gap-2"
          >
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-emerald-500/12 border border-emerald-500/25 text-[10px] font-semibold text-emerald-700 dark:text-emerald-300">
                <CheckCircle2 className="w-3 h-3" />
                <span>Confirmed</span>
              </span>
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-amber-500/12 border border-amber-500/25 text-[10px] font-semibold text-amber-800 dark:text-amber-300">
                <AlertTriangle className="w-3 h-3" />
                <span>Unclear</span>
              </span>
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-rose-500/12 border border-rose-500/25 text-[10px] font-semibold text-rose-700 dark:text-rose-300">
                <HelpCircle className="w-3 h-3" />
                <span>Missing</span>
              </span>
            </div>
            <div className="flex items-center gap-1.5 font-mono text-[10px] text-slate-500 dark:text-zinc-400">
              <span className="px-1.5 py-0.5 rounded bg-amber-400/15 text-amber-800 dark:text-amber-300">
                &ldquo;ASAP&rdquo;
              </span>
              <span className="px-1.5 py-0.5 rounded bg-amber-400/15 text-amber-800 dark:text-amber-300">
                &ldquo;modern&rdquo;
              </span>
              <span className="truncate">flagged automatically</span>
            </div>
          </div>

          <div>
            <h2 className="text-sm font-semibold text-slate-950 dark:text-zinc-100">
              2. Extract &amp; Flag
            </h2>
            <p className="mt-1 text-xs text-slate-600 dark:text-zinc-400 leading-relaxed">
              Isolates confirmed requirements, flags vague wording, and exposes missing scope.
            </p>
          </div>
        </motion.div>

        {/* Card 3: Export Brief & Questions */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
          whileHover={{ y: -3 }}
          className="obsidian-card rounded-2xl p-4 sm:p-5 flex flex-col justify-between gap-4 transition-colors hover:border-violet-500/35"
        >
          {/* Mini Illustration */}
          <div
            aria-hidden="true"
            className="h-24 rounded-xl border border-slate-200/80 dark:border-white/[0.07] bg-slate-50/80 dark:bg-white/[0.02] p-3 flex flex-col justify-between"
          >
            <div className="flex items-center justify-between text-[11px] font-medium text-slate-700 dark:text-zinc-300">
              <span className="inline-flex items-center gap-1.5">
                <ClipboardCheck className="w-3.5 h-3.5 text-emerald-500" />
                <span>Brief Ready to Send</span>
              </span>
              <span className="font-mono text-[10px] text-slate-400 dark:text-zinc-500">
                .md
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-indigo-600 text-white text-[10px] font-semibold">
                <ClipboardCopy className="w-3 h-3" />
                <span>Copy Brief</span>
              </span>
              <span className="inline-flex items-center gap-1 px-2 py-1 rounded-lg border border-slate-200 dark:border-white/12 bg-white dark:bg-white/[0.05] text-slate-700 dark:text-zinc-200 text-[10px] font-medium">
                <MessageSquareText className="w-3 h-3 text-indigo-500 dark:text-indigo-400" />
                <span>Copy Client Questions</span>
              </span>
            </div>
          </div>

          <div>
            <h2 className="text-sm font-semibold text-slate-950 dark:text-zinc-100">
              3. Export Brief &amp; Questions
            </h2>
            <p className="mt-1 text-xs text-slate-600 dark:text-zinc-400 leading-relaxed">
              Edit inline, preview your WhatsApp or email reply, and copy cleanly in one click.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
