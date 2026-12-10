import { FileCheck2, Moon, Sun } from 'lucide-react';
import { motion } from 'motion/react';

export type ThemeMode = 'dark' | 'light';

interface HeaderProps {
  demoMode: boolean;
  onToggleDemoMode: (next: boolean) => void;
  theme: ThemeMode;
  onToggleTheme: () => void;
}

export function Header({
  demoMode,
  onToggleDemoMode,
  theme,
  onToggleTheme,
}: HeaderProps) {
  const isDark = theme === 'dark';

  return (
    <header className="sticky top-0 z-30 bg-white/80 dark:bg-[#09090B]/80 backdrop-blur-xl border-b border-slate-200/80 dark:border-white/10 transition-colors duration-200">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 py-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2.5 sm:gap-6">
        <div className="flex items-center gap-3 min-w-0">
          <div
            className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-violet-600 text-white flex items-center justify-center shrink-0 shadow-[0_0_20px_-4px_rgba(99,102,241,0.7)] ring-1 ring-white/20"
            aria-hidden="true"
          >
            <FileCheck2 className="w-4 h-4" strokeWidth={2.25} />
          </div>
          <div className="min-w-0">
            <h1 className="text-base sm:text-[17px] font-bold tracking-tight text-slate-950 dark:text-zinc-50 leading-tight">
              BriefReady
            </h1>
            <p className="text-xs text-slate-600 dark:text-zinc-400 leading-snug truncate">
              Turn vague client messages into clear, editable project briefs
            </p>
          </div>
        </div>

        <div className="flex items-center justify-between sm:justify-end gap-3 sm:gap-4 pt-2 sm:pt-0 border-t sm:border-t-0 border-slate-200/70 dark:border-white/10 shrink-0">
          {/* Demo Mode Toggle */}
          <div className="flex items-center gap-2.5">
            <label
              htmlFor="demo-mode-toggle"
              className="text-xs font-medium text-slate-700 dark:text-zinc-300 cursor-pointer select-none whitespace-nowrap"
            >
              Demo Mode (Offline Mock)
            </label>
            <button
              id="demo-mode-toggle"
              type="button"
              role="switch"
              aria-checked={demoMode}
              onClick={() => onToggleDemoMode(!demoMode)}
              className={`relative inline-flex h-5 w-9 shrink-0 cursor-pointer items-center rounded-full p-0.5 transition-colors duration-200 ${
                demoMode
                  ? 'bg-indigo-500 shadow-[0_0_12px_-2px_rgba(99,102,241,0.7)]'
                  : 'bg-slate-300 dark:bg-zinc-700 hover:bg-slate-400 dark:hover:bg-zinc-600'
              }`}
            >
              <span className="sr-only">Toggle Demo Mode (Offline Mock)</span>
              <motion.span
                layout
                transition={{ type: 'spring', stiffness: 540, damping: 32 }}
                aria-hidden="true"
                className={`pointer-events-none inline-block h-4 w-4 rounded-full bg-white shadow-xs ${
                  demoMode ? 'ml-auto' : 'mr-auto'
                }`}
              />
            </button>
          </div>

          <span
            aria-hidden="true"
            className="hidden sm:block h-4 w-px bg-slate-200 dark:bg-white/10"
          />

          {/* Obsidian Dark / Editorial Light Theme Switch */}
          <motion.button
            type="button"
            whileTap={{ scale: 0.94 }}
            onClick={onToggleTheme}
            aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
            title={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
            className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-slate-200 dark:border-white/10 bg-white dark:bg-white/5 text-slate-700 dark:text-zinc-300 hover:text-slate-950 dark:hover:text-white hover:bg-slate-50 dark:hover:bg-white/10 transition-colors shrink-0 cursor-pointer"
          >
            {isDark ? (
              <Sun className="w-4 h-4 text-amber-400" aria-hidden="true" />
            ) : (
              <Moon className="w-4 h-4 text-indigo-600" aria-hidden="true" />
            )}
          </motion.button>
        </div>
      </div>
    </header>
  );
}
