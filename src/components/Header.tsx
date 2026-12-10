import { FileCheck2 } from 'lucide-react';
import { motion } from 'motion/react';

interface HeaderProps {
  demoMode: boolean;
  onToggleDemoMode: (next: boolean) => void;
}

export function Header({ demoMode, onToggleDemoMode }: HeaderProps) {
  return (
    <header className="sticky top-0 z-30 bg-white/88 backdrop-blur-md border-b border-slate-200/85">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 sm:py-3.5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2.5 sm:gap-6">
        <div className="flex items-center gap-3 min-w-0">
          <div
            className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-600 to-indigo-700 text-white flex items-center justify-center shrink-0 shadow-[0_2px_8px_-2px_rgba(79,70,229,0.5)] ring-1 ring-indigo-500/20"
            aria-hidden="true"
          >
            <FileCheck2 className="w-[18px] h-[18px]" strokeWidth={2.2} />
          </div>
          <div className="min-w-0">
            <h1 className="text-base sm:text-lg font-bold tracking-tight text-slate-950 leading-tight">
              BriefReady
            </h1>
            <p className="text-xs sm:text-[13px] text-slate-500 leading-snug truncate">
              Turn vague client messages into clear, editable project briefs
            </p>
          </div>
        </div>

        <div className="flex items-center justify-between sm:justify-end gap-3 pt-2 sm:pt-0 border-t sm:border-t-0 border-slate-100 shrink-0">
          <label
            htmlFor="demo-mode-toggle"
            className="text-xs sm:text-[13px] font-medium text-slate-700 cursor-pointer select-none whitespace-nowrap"
          >
            Demo Mode (Offline Mock)
          </label>
          <button
            id="demo-mode-toggle"
            type="button"
            role="switch"
            aria-checked={demoMode}
            onClick={() => onToggleDemoMode(!demoMode)}
            className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full p-0.5 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 ${
              demoMode ? 'bg-indigo-600' : 'bg-slate-300/90 hover:bg-slate-400/80'
            }`}
          >
            <span className="sr-only">Toggle Demo Mode (Offline Mock)</span>
            <motion.span
              layout
              transition={{ type: 'spring', stiffness: 520, damping: 32 }}
              aria-hidden="true"
              className={`pointer-events-none inline-block h-5 w-5 rounded-full bg-white shadow-sm ${
                demoMode ? 'ml-auto' : 'mr-auto'
              }`}
            />
          </button>
        </div>
      </div>
    </header>
  );
}
