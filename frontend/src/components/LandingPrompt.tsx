import { KeyboardEvent, useEffect, useRef } from 'react';
import {
  AlertCircle,
  Loader2,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Stethoscope,
  X,
  Zap,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { LANDING_SUGGESTIONS } from '../utils/mockAnalyzer';
import {
  ChaosFloatingCard,
  ClarityFloatingCard,
  ConnectingLightBeam,
  HowItWorksBento,
} from './LandingVisuals';

interface LandingPromptProps {
  requestText: string;
  onChangeText: (value: string) => void;
  onAnalyze: () => void;
  isLoading: boolean;
  error: string | null;
  onDismissError: () => void;
}

const QUICK_TRY_META = [
  {
    id: 'suggest-dental',
    label: 'Dental Clinic Website',
    icon: Stethoscope,
    iconClass: 'text-emerald-600 dark:text-emerald-400',
  },
  {
    id: 'suggest-conflict',
    label: 'Multi-turn conflict thread',
    icon: Zap,
    iconClass: 'text-amber-600 dark:text-amber-400',
  },
  {
    id: 'suggest-mobile-payments',
    label: 'Mobile app with payments',
    icon: Smartphone,
    iconClass: 'text-violet-600 dark:text-violet-400',
  },
];

export function LandingPrompt({
  requestText,
  onChangeText,
  onAnalyze,
  isLoading,
  error,
  onDismissError,
}: LandingPromptProps) {
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);
  const charCount = requestText.length;

  // Auto-expand textarea height smoothly only when text changes
  useEffect(() => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = 'auto';
    const nextHeight = Math.min(Math.max(el.scrollHeight, 100), 280);
    el.style.height = `${nextHeight}px`;
  }, [requestText]);

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if ((e.metaKey || e.ctrlKey) && e.key === 'Enter' && !isLoading) {
      e.preventDefault();
      onAnalyze();
    }
  };

  const handleSuggestionClick = (text: string) => {
    onChangeText(text);
    window.requestAnimationFrame(() => {
      textareaRef.current?.focus();
    });
  };

  return (
    <motion.div
      key="screen-1-landing"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10, scale: 0.99 }}
      transition={{ duration: 0.26, ease: [0.16, 1, 0.3, 1] }}
      className="relative flex-1 flex flex-col justify-between px-4 sm:px-6 lg:px-8 pt-8 sm:pt-14 pb-8 sm:pb-10"
    >
      {/* Main Centered Hero Stage */}
      <div className="relative z-10 w-full max-w-[1260px] mx-auto my-auto space-y-8">
        {/* Top Gradient-Border Pill Badge + Headline */}
        <div className="text-center space-y-4 max-w-2xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="inline-flex items-center justify-center"
          >
            <div className="inline-flex rounded-full p-[1px] bg-gradient-to-r from-indigo-500/70 via-violet-500/70 to-sky-400/60 shadow-[0_4px_20px_-6px_rgba(99,102,241,0.45)]">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/95 dark:bg-slate-900/90 px-3.5 py-1.5 text-[11px] sm:text-xs font-medium text-indigo-700 dark:text-indigo-200">
                <Sparkles
                  className="w-3.5 h-3.5 text-violet-500 dark:text-violet-400 shrink-0"
                  aria-hidden="true"
                />
                <span>Powered by BriefReady AI · Free for Freelancers &amp; Teams</span>
              </span>
            </div>
          </motion.div>

          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight bg-gradient-to-r from-slate-950 via-slate-900 to-indigo-800 dark:from-white dark:via-slate-100 dark:to-indigo-200 bg-clip-text text-transparent leading-[1.12] pb-0.5">
            What did your client ask for?
          </h1>

          <p className="text-sm sm:text-base text-slate-600 dark:text-zinc-400 max-w-xl mx-auto leading-relaxed">
            Paste a messy chat or email. BriefReady separates confirmed scope from
            assumptions.
          </p>
        </div>

        {/* Flanking Floating UI Cards + Central Gemini-Meets-Linear Hero Container */}
        <div className="flex items-center justify-center gap-0">
          {/* Left Floating Card: The Chaos (desktop xl+) */}
          <div className="hidden xl:block w-[238px] shrink-0">
            <ChaosFloatingCard />
          </div>

          <ConnectingLightBeam direction="left" />

          {/* Central Elevated Glass Hero Prompt Box */}
          <div className="w-full max-w-3xl mx-auto space-y-3 min-w-0">
            <div className="relative rounded-3xl bg-white/90 dark:bg-slate-900/85 backdrop-blur-sm border border-slate-200/85 dark:border-white/15 hover:border-violet-500/40 dark:hover:border-violet-400/40 transition-colors duration-200 shadow-[0_14px_40px_-18px_rgba(79,70,229,0.16),0_0_46px_-14px_rgba(139,92,246,0.16)] dark:shadow-[inset_0_1px_0_0_rgba(255,255,255,0.08),0_0_52px_-14px_rgba(99,102,241,0.28)] focus-within:border-indigo-500/75 dark:focus-within:border-indigo-400/70 focus-within:ring-2 focus-within:ring-indigo-500/20 overflow-hidden">
              {/* Inline Laser-Scan Loading Overlay (active only while analysing) */}
              <AnimatePresence>
                {isLoading && (
                  <motion.div
                    key="prompt-box-scan"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.16 }}
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 z-20 overflow-hidden rounded-3xl bg-violet-500/[0.04] dark:bg-violet-500/[0.08]"
                  >
                    <div className="laser-scan-beam w-full h-24 bg-gradient-to-b from-transparent via-violet-500/25 dark:via-violet-400/30 to-transparent border-b border-violet-500/75 dark:border-violet-400/80" />
                  </motion.div>
                )}
              </AnimatePresence>

              <div className="min-h-[156px] flex flex-col justify-between p-4 sm:p-5">
                <label htmlFor="landing-client-request" className="sr-only">
                  Paste your client request message
                </label>

                <textarea
                  ref={textareaRef}
                  id="landing-client-request"
                  value={requestText}
                  onChange={(e) => onChangeText(e.target.value)}
                  onKeyDown={handleKeyDown}
                  disabled={isLoading}
                  rows={3}
                  placeholder="Paste a messy client email, WhatsApp note, or Slack message (e.g. 'We need a modern website for our dental clinic ASAP...')"
                  className="w-full min-h-[100px] max-h-[280px] bg-transparent px-1.5 py-1 text-[15px] sm:text-base leading-relaxed text-slate-900 dark:text-zinc-100 placeholder:text-slate-400 dark:placeholder:text-zinc-500 focus:outline-none disabled:opacity-60 resize-none"
                />

                {/* Integrated Bottom Bar Inside the Prompt Box */}
                <div className="mt-3 pt-3 border-t border-slate-200/75 dark:border-white/[0.08] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2.5">
                  {/* Left: Minimal Privacy Tag with Shield Icon */}
                  <div className="flex items-center gap-1.5 text-[11px] sm:text-xs text-slate-500 dark:text-zinc-400 min-w-0">
                    <ShieldCheck
                      className="w-3.5 h-3.5 shrink-0 text-indigo-500 dark:text-indigo-400"
                      aria-hidden="true"
                    />
                    <span className="break-words sm:truncate">
                      {isLoading
                        ? 'Extracting confirmed scope, vague terms, and missing details...'
                        : 'Remove client names & contacts before pasting'}
                    </span>
                  </div>

                  {/* Right: Character Counter + Glowing Analyse Request Button */}
                  <div className="flex items-center justify-between sm:justify-end gap-2.5 shrink-0 w-full sm:w-auto">
                    <span className="font-mono text-[11px] text-slate-400 dark:text-zinc-500 tabular-nums">
                      {charCount.toLocaleString()} {charCount === 1 ? 'char' : 'chars'}
                    </span>

                    <motion.button
                      type="button"
                      whileTap={isLoading ? undefined : { scale: 0.97 }}
                      transition={{ duration: 0.12 }}
                      onClick={onAnalyze}
                      disabled={isLoading}
                      title="Analyse Request (⌘+Enter or Ctrl+Enter)"
                      className="inline-flex items-center justify-center gap-1.5 min-h-[42px] px-4 sm:px-5 py-2 rounded-full text-xs sm:text-sm font-semibold transition-transform transition-colors duration-150 hover:-translate-y-0.5 whitespace-nowrap cursor-pointer disabled:cursor-not-allowed bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 text-white shadow-lg shadow-indigo-500/25"
                    >
                      {isLoading ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                          <span>Analysing...</span>
                        </>
                      ) : (
                        <>
                          <span>Analyse Request</span>
                          <Zap className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
                        </>
                      )}
                    </motion.button>
                  </div>
                </div>
              </div>
            </div>

            {/* Inline Error Alert */}
            <AnimatePresence initial={false}>
              {error && (
                <motion.div
                  key="landing-error"
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.16 }}
                  role="alert"
                  className="flex items-start justify-between gap-3 rounded-2xl border border-rose-200 dark:border-rose-500/35 bg-rose-50 dark:bg-rose-500/10 px-4 py-3 text-sm text-rose-900 dark:text-rose-200"
                >
                  <div className="flex items-start gap-2.5 min-w-0">
                    <AlertCircle
                      className="w-4 h-4 text-rose-600 dark:text-rose-400 shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span className="break-words">{error}</span>
                  </div>
                  <button
                    type="button"
                    onClick={onDismissError}
                    aria-label="Dismiss error message"
                    className="text-rose-600 dark:text-rose-300 hover:bg-rose-100 dark:hover:bg-rose-500/20 p-1 rounded-md shrink-0 cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Quick-Try Suggestion Pills Below the Prompt Box */}
            <div
              aria-label="Quick-try client request examples"
              className="flex flex-wrap items-center justify-center gap-2 pt-1"
            >
              {LANDING_SUGGESTIONS.map((item, idx) => {
                const meta = QUICK_TRY_META[idx];
                const Icon = meta?.icon || Sparkles;
                const isSelected = requestText.trim() === item.text.trim();

                return (
                  <button
                    key={item.id}
                    type="button"
                    disabled={isLoading}
                    onClick={() => handleSuggestionClick(item.text)}
                    className={`inline-flex items-center gap-2 min-h-[38px] px-3.5 py-2 rounded-full text-xs sm:text-[13px] font-medium border transition-colors transition-transform duration-150 hover:-translate-y-0.5 active:scale-[0.98] cursor-pointer disabled:opacity-50 ${
                      isSelected
                        ? 'border-violet-500/60 bg-violet-500/15 text-violet-800 dark:text-violet-200'
                        : 'border-slate-200/90 dark:border-white/12 bg-white/85 dark:bg-slate-900/75 text-slate-700 dark:text-zinc-300 hover:border-violet-400/60 dark:hover:border-violet-500/40 hover:bg-white dark:hover:bg-slate-900/95 hover:text-slate-950 dark:hover:text-white'
                    }`}
                  >
                    <Icon
                      className={`w-3.5 h-3.5 shrink-0 ${meta?.iconClass || 'text-indigo-500'}`}
                      aria-hidden="true"
                    />
                    <span>{meta?.label || item.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Subtle Keyboard Shortcut Hint */}
            <p className="text-center text-[11px] text-slate-500 dark:text-zinc-500">
              Press{' '}
              <kbd className="font-mono px-1.5 py-0.5 rounded bg-slate-200/75 dark:bg-white/[0.06] border border-slate-300/60 dark:border-white/10 text-slate-700 dark:text-zinc-400">
                ⌘+Enter
              </kbd>{' '}
              or{' '}
              <kbd className="font-mono px-1.5 py-0.5 rounded bg-slate-200/75 dark:bg-white/[0.06] border border-slate-300/60 dark:border-white/10 text-slate-700 dark:text-zinc-400">
                Ctrl+Enter
              </kbd>{' '}
              to analyse instantly
            </p>
          </div>

          <ConnectingLightBeam direction="right" />

          {/* Right Floating Card: The Clarity (desktop xl+) */}
          <div className="hidden xl:block w-[238px] shrink-0">
            <ClarityFloatingCard />
          </div>
        </div>

        {/* Bottom "How It Works" 3-Card Glass Bento Trailer */}
        <HowItWorksBento />
      </div>

      {/* Minimal Quiet Footer */}
      <footer className="relative z-10 mt-10 pt-5 border-t border-slate-200/70 dark:border-white/[0.08] text-center text-[11px] sm:text-xs text-slate-500 dark:text-zinc-400">
        Session-only local storage · Zero account required · Built for freelancers, studios, and product teams
      </footer>
    </motion.div>
  );
}
