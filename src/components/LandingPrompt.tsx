import { KeyboardEvent, useEffect, useRef, useState } from 'react';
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

const TYPING_PLACEHOLDERS = [
  "Hi! We need a modern website for our dental clinic ASAP with doctor profiles and booking...",
  "Hey, can you build a sleek mobile app with payments soon? Keep it simple and clean...",
  "We want to revamp our online store quickly — we'll send product photos and copy later...",
];

const QUICK_TRY_META = [
  {
    id: 'suggest-dental',
    label: 'Dental Clinic Website',
    icon: Stethoscope,
    iconClass: 'text-emerald-600 dark:text-emerald-400',
  },
  {
    id: 'suggest-modern',
    label: 'Build a modern website quickly',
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
  const [isFocused, setIsFocused] = useState(false);
  const [placeholderIndex, setPlaceholderIndex] = useState(0);
  const [typedLength, setTypedLength] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  const charCount = requestText.length;
  const hasText = requestText.trim().length > 0;

  // Auto-expand textarea height smoothly
  useEffect(() => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = 'auto';
    const nextHeight = Math.min(Math.max(el.scrollHeight, 100), 280);
    el.style.height = `${nextHeight}px`;
  }, [requestText]);

  // Subtle animated placeholder typing loop when empty and idle
  useEffect(() => {
    if (requestText.length > 0 || isFocused || isLoading) return;

    const currentPhrase = TYPING_PLACEHOLDERS[placeholderIndex];
    let delay = isDeleting ? 22 : 38;

    if (!isDeleting && typedLength === currentPhrase.length) {
      delay = 1900;
    } else if (isDeleting && typedLength === 0) {
      delay = 320;
    }

    const timer = window.setTimeout(() => {
      if (!isDeleting && typedLength < currentPhrase.length) {
        setTypedLength((prev) => prev + 1);
      } else if (!isDeleting && typedLength === currentPhrase.length) {
        setIsDeleting(true);
      } else if (isDeleting && typedLength > 0) {
        setTypedLength((prev) => prev - 1);
      } else {
        setIsDeleting(false);
        setPlaceholderIndex((prev) => (prev + 1) % TYPING_PLACEHOLDERS.length);
      }
    }, delay);

    return () => window.clearTimeout(timer);
  }, [requestText, isFocused, isLoading, placeholderIndex, typedLength, isDeleting]);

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

  const animatedPlaceholder = TYPING_PLACEHOLDERS[placeholderIndex].slice(
    0,
    typedLength
  );

  return (
    <motion.div
      key="screen-1-landing"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10, scale: 0.99 }}
      transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
      className="relative flex-1 flex flex-col justify-between px-4 sm:px-6 lg:px-8 pt-8 sm:pt-14 pb-8 sm:pb-10"
    >
      {/* Atmospheric Upper Radial Glow + Architectural 24px Blueprint Grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <motion.div
          animate={{ scale: [1, 1.06, 1], opacity: [0.85, 1, 0.85] }}
          transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute left-1/2 -top-24 -translate-x-1/2 w-[760px] max-w-[115vw] h-[380px] rounded-full bg-gradient-to-b from-violet-500/15 via-indigo-500/10 to-transparent dark:from-violet-900/30 dark:via-indigo-950/15 dark:to-transparent blur-3xl"
        />
        <div className="absolute inset-x-0 top-0 h-[560px] cosmic-grid [mask-image:radial-gradient(ellipse_75%_68%_at_50%_18%,black_15%,transparent_100%)]" />
      </div>

      {/* Main Centered Hero Stage */}
      <div className="relative z-10 w-full max-w-[1260px] mx-auto my-auto space-y-8">
        {/* Top Rotating-Border Badge + Headline */}
        <div className="text-center space-y-4 max-w-2xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="inline-flex items-center justify-center"
          >
            <div className="relative inline-flex overflow-hidden rounded-full p-[1px] shadow-[0_0_24px_-6px_rgba(139,92,246,0.45)]">
              <span
                aria-hidden="true"
                className="pill-border-spin absolute inset-[-180%] bg-[conic-gradient(from_90deg_at_50%_50%,#6366f1_0%,#a855f7_35%,rgba(255,255,255,0.12)_55%,#6366f1_100%)]"
              />
              <span className="relative inline-flex items-center gap-1.5 rounded-full bg-white/95 dark:bg-[#09090D]/95 backdrop-blur-md px-3.5 py-1.5 text-[11px] sm:text-xs font-medium text-indigo-700 dark:text-indigo-300">
                <Sparkles
                  className="w-3.5 h-3.5 text-violet-500 dark:text-violet-400 shrink-0"
                  aria-hidden="true"
                />
                <span>Powered by BriefReady AI · Free for Freelancers &amp; Teams</span>
              </span>
            </div>
          </motion.div>

          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-slate-950 dark:text-zinc-50 leading-[1.1]">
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
            <div className="relative rounded-3xl bg-white/90 dark:bg-[#0C0C10]/90 backdrop-blur-xl border border-slate-200/95 dark:border-white/10 hover:border-violet-500/35 dark:hover:border-violet-500/35 transition-all duration-500 shadow-[0_14px_40px_-18px_rgba(15,23,42,0.15),0_0_50px_-14px_rgba(139,92,246,0.16)] dark:shadow-[inset_0_1px_0_0_rgba(255,255,255,0.08),0_0_56px_-12px_rgba(139,92,246,0.22)] focus-within:border-violet-500/70 dark:focus-within:border-violet-400/60 focus-within:shadow-[0_0_0_4px_rgba(139,92,246,0.14),0_0_64px_-12px_rgba(139,92,246,0.3)] overflow-hidden">
              {/* Inline Laser-Scan Loading Overlay */}
              <AnimatePresence>
                {isLoading && (
                  <motion.div
                    key="prompt-box-scan"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.18 }}
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 z-20 overflow-hidden rounded-3xl bg-violet-500/[0.04] dark:bg-violet-500/[0.08]"
                  >
                    <div className="laser-scan-beam w-full h-24 bg-gradient-to-b from-transparent via-violet-500/25 dark:via-violet-400/30 to-transparent border-b border-violet-500/75 dark:border-violet-400/80 shadow-[0_6px_28px_rgba(139,92,246,0.5)]" />
                  </motion.div>
                )}
              </AnimatePresence>

              <div className="min-h-[156px] flex flex-col justify-between p-4 sm:p-5">
                <label htmlFor="landing-client-request" className="sr-only">
                  Paste your client request message
                </label>

                {/* Textarea with Animated Typing Placeholder Layer */}
                <div className="relative">
                  {!hasText && !isFocused && !isLoading && (
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 px-1.5 py-1 text-[15px] sm:text-base leading-relaxed text-slate-400 dark:text-zinc-500 select-none overflow-hidden"
                    >
                      <span>{animatedPlaceholder}</span>
                      <span className="typing-cursor inline-block w-[2px] h-[1.05em] bg-violet-500/80 align-middle ml-0.5 rounded-full" />
                    </div>
                  )}

                  <textarea
                    ref={textareaRef}
                    id="landing-client-request"
                    value={requestText}
                    onChange={(e) => onChangeText(e.target.value)}
                    onFocus={() => setIsFocused(true)}
                    onBlur={() => setIsFocused(false)}
                    onKeyDown={handleKeyDown}
                    disabled={isLoading}
                    rows={3}
                    placeholder={
                      isFocused
                        ? 'Paste a client email, WhatsApp message, or discovery call notes...'
                        : ''
                    }
                    className="relative z-10 w-full min-h-[100px] max-h-[280px] bg-transparent px-1.5 py-1 text-[15px] sm:text-base leading-relaxed text-slate-900 dark:text-zinc-100 placeholder:text-slate-400 dark:placeholder:text-zinc-500 focus:outline-none disabled:opacity-60 resize-none"
                  />
                </div>

                {/* Integrated Bottom Bar Inside the Prompt Box */}
                <div className="mt-3 pt-3 border-t border-slate-200/75 dark:border-white/[0.08] flex flex-wrap items-center justify-between gap-2.5">
                  {/* Left: Minimal Privacy Tag with Shield Icon */}
                  <div className="flex items-center gap-1.5 text-[11px] sm:text-xs text-slate-500 dark:text-zinc-400 min-w-0">
                    <ShieldCheck
                      className="w-3.5 h-3.5 shrink-0 text-indigo-500 dark:text-indigo-400"
                      aria-hidden="true"
                    />
                    <span className="truncate">
                      {isLoading
                        ? 'Extracting confirmed scope, vague terms, and missing details...'
                        : 'Remove client names & contacts before pasting'}
                    </span>
                  </div>

                  {/* Right: Character Counter + Glowing Analyse Request Button */}
                  <div className="flex items-center gap-2.5 shrink-0 ml-auto">
                    <span className="font-mono text-[11px] text-slate-400 dark:text-zinc-500 tabular-nums">
                      {charCount.toLocaleString()} {charCount === 1 ? 'char' : 'chars'}
                    </span>

                    <motion.button
                      type="button"
                      whileHover={isLoading ? undefined : { scale: 1.025, y: -1 }}
                      whileTap={isLoading ? undefined : { scale: 0.97 }}
                      transition={{ duration: 0.14 }}
                      onClick={onAnalyze}
                      disabled={isLoading}
                      title="Analyse Request (⌘+Enter or Ctrl+Enter)"
                      className={`inline-flex items-center justify-center gap-1.5 min-h-[42px] px-4 sm:px-5 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all whitespace-nowrap cursor-pointer disabled:cursor-not-allowed ${
                        hasText || isLoading
                          ? 'bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 text-white shadow-[0_0_26px_-4px_rgba(139,92,246,0.75)] hover:shadow-[0_0_32px_-2px_rgba(139,92,246,0.9)]'
                          : 'bg-indigo-600/90 hover:bg-indigo-600 text-white shadow-[0_0_20px_-6px_rgba(99,102,241,0.55)]'
                      }`}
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
                  <motion.button
                    key={item.id}
                    type="button"
                    whileHover={{ y: -1.5 }}
                    whileTap={{ scale: 0.98 }}
                    disabled={isLoading}
                    onClick={() => handleSuggestionClick(item.text)}
                    className={`inline-flex items-center gap-2 min-h-[38px] px-3.5 py-2 rounded-full text-xs sm:text-[13px] font-medium border backdrop-blur-md transition-all cursor-pointer disabled:opacity-50 ${
                      isSelected
                        ? 'border-violet-500/60 bg-violet-500/12 dark:bg-violet-500/15 text-violet-800 dark:text-violet-200'
                        : 'border-slate-200/90 dark:border-white/10 bg-white/70 dark:bg-white/[0.03] text-slate-700 dark:text-zinc-300 hover:border-violet-400/60 dark:hover:border-violet-500/40 hover:bg-white dark:hover:bg-white/[0.06] hover:text-slate-950 dark:hover:text-white'
                    }`}
                  >
                    <Icon
                      className={`w-3.5 h-3.5 shrink-0 ${meta?.iconClass || 'text-indigo-500'}`}
                      aria-hidden="true"
                    />
                    <span>{meta?.label || item.label}</span>
                  </motion.button>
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
      <footer className="relative z-10 mt-10 pt-5 border-t border-slate-200/70 dark:border-white/[0.06] text-center text-[11px] sm:text-xs text-slate-500 dark:text-zinc-500">
        Session-only local storage · Zero account required · Built for freelancers, studios, and product teams
      </footer>
    </motion.div>
  );
}
