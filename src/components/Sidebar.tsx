import {
  FileCheck2,
  FileText,
  FlaskConical,
  Menu,
  MessageSquare,
  Moon,
  Plus,
  ShoppingBag,
  Sun,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { SAMPLE_REQUESTS, SamplePrompt } from '../utils/mockAnalyzer';
import { ThemeMode } from './Header';

interface SidebarProps {
  collapsed: boolean;
  onToggleCollapse: () => void;
  mobileOpen: boolean;
  onCloseMobile: () => void;
  onNewBrief: () => void;
  onSelectQuickExample: (sample: SamplePrompt) => void;
  activeSampleText: string;
  demoMode: boolean;
  onToggleDemoMode: (next: boolean) => void;
  theme: ThemeMode;
  onToggleTheme: () => void;
  isLoading: boolean;
}

const EXAMPLE_ICONS = [FileText, MessageSquare, ShoppingBag];

export function Sidebar({
  collapsed,
  onToggleCollapse,
  mobileOpen,
  onCloseMobile,
  onNewBrief,
  onSelectQuickExample,
  activeSampleText,
  demoMode,
  onToggleDemoMode,
  theme,
  onToggleTheme,
  isLoading,
}: SidebarProps) {
  const isDark = theme === 'dark';

  const renderSidebarBody = (isRail: boolean, isMobileDrawer: boolean) => (
    <div className="h-full flex flex-col justify-between bg-white/75 dark:bg-slate-900/55 backdrop-blur-xl border-r border-slate-200/80 dark:border-white/15 select-none transition-colors duration-200">
      {/* Top Zone: Menu Toggle + Brand + New Brief Pill */}
      <div className={`p-3 space-y-4 ${isRail ? 'items-center flex flex-col' : ''}`}>
        <div
          className={`flex items-center ${
            isRail ? 'justify-center' : 'justify-between gap-2 px-1'
          }`}
        >
          <button
            type="button"
            onClick={isMobileDrawer ? onCloseMobile : onToggleCollapse}
            aria-label={
              isMobileDrawer
                ? 'Close navigation menu'
                : isRail
                  ? 'Expand sidebar'
                  : 'Collapse sidebar'
            }
            title={
              isMobileDrawer
                ? 'Close menu'
                : isRail
                  ? 'Expand sidebar'
                  : 'Collapse sidebar'
            }
            className="inline-flex items-center justify-center w-10 h-10 rounded-full text-slate-600 dark:text-zinc-400 hover:bg-slate-200/80 dark:hover:bg-white/[0.08] hover:text-slate-950 dark:hover:text-zinc-100 transition-colors shrink-0 cursor-pointer"
          >
            {isMobileDrawer ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>

          {!isRail && (
            <div className="flex items-center gap-2 min-w-0 flex-1 pl-0.5">
              <div
                aria-hidden="true"
                className="w-6 h-6 rounded-md bg-gradient-to-br from-indigo-500 to-violet-600 text-white flex items-center justify-center shrink-0 shadow-[0_0_12px_-2px_rgba(99,102,241,0.7)]"
              >
                <FileCheck2 className="w-3.5 h-3.5" strokeWidth={2.25} />
              </div>
              <span className="font-display text-[15px] font-bold tracking-tight text-slate-950 dark:text-zinc-100 truncate">
                BriefReady
              </span>
            </div>
          )}
        </div>

        {/* Prominent Pill Button: + New Brief */}
        <motion.button
          type="button"
          whileTap={{ scale: 0.97 }}
          onClick={() => {
            onNewBrief();
            if (isMobileDrawer) onCloseMobile();
          }}
          title="New Brief"
          aria-label="New Brief"
          className={`inline-flex items-center justify-center gap-2.5 rounded-full font-semibold text-sm transition-all cursor-pointer ${
            isRail
              ? 'w-10 h-10 bg-indigo-600 hover:bg-indigo-500 text-white shadow-[0_0_18px_-4px_rgba(99,102,241,0.65)]'
              : 'w-full min-h-[42px] px-4 py-2.5 bg-white dark:bg-[#17171C] hover:bg-slate-50 dark:hover:bg-[#1E1E26] text-slate-900 dark:text-zinc-100 border border-slate-200/90 dark:border-white/10 shadow-xs'
          }`}
        >
          <Plus
            className={`w-4 h-4 shrink-0 ${
              isRail ? 'text-white' : 'text-indigo-600 dark:text-indigo-400'
            }`}
            strokeWidth={2.4}
            aria-hidden="true"
          />
          {!isRail && <span className="truncate">New Brief</span>}
        </motion.button>
      </div>

      {/* Middle Zone: Quick Examples */}
      <div className="flex-1 overflow-y-auto px-3 py-2 panel-scroll">
        {!isRail && (
          <p className="px-2.5 pb-2 text-[11px] font-semibold text-slate-500 dark:text-zinc-500 tracking-wide">
            Quick Examples
          </p>
        )}

        <nav
          aria-label="Quick example client requests"
          className={`space-y-1 ${isRail ? 'flex flex-col items-center' : ''}`}
        >
          {SAMPLE_REQUESTS.map((sample, idx) => {
            const Icon = EXAMPLE_ICONS[idx] || FileText;
            const isActive =
              activeSampleText.trim() !== '' &&
              activeSampleText.trim() === sample.text.trim();

            return (
              <button
                key={sample.id}
                type="button"
                disabled={isLoading}
                onClick={() => {
                  onSelectQuickExample(sample);
                  if (isMobileDrawer) onCloseMobile();
                }}
                title={sample.label}
                aria-label={`Load example: ${sample.label}`}
                className={`group flex items-center gap-2.5 rounded-xl text-left text-[13px] font-medium transition-colors cursor-pointer disabled:opacity-50 ${
                  isRail
                    ? 'w-10 h-10 justify-center'
                    : 'w-full min-h-[40px] px-2.5 py-2'
                } ${
                  isActive
                    ? 'bg-indigo-500/12 dark:bg-indigo-500/15 text-indigo-700 dark:text-indigo-300'
                    : 'text-slate-700 dark:text-zinc-300 hover:bg-slate-200/75 dark:hover:bg-white/[0.06] hover:text-slate-950 dark:hover:text-zinc-100'
                }`}
              >
                <Icon
                  className={`w-4 h-4 shrink-0 ${
                    isActive
                      ? 'text-indigo-600 dark:text-indigo-400'
                      : 'text-slate-500 dark:text-zinc-400 group-hover:text-slate-800 dark:group-hover:text-zinc-200'
                  }`}
                  aria-hidden="true"
                />
                {!isRail && <span className="truncate">{sample.label}</span>}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Bottom Zone: Demo Mode + Theme Controls */}
      <div
        className={`p-3 border-t border-slate-200/80 dark:border-white/[0.08] space-y-2 ${
          isRail ? 'flex flex-col items-center' : ''
        }`}
      >
        {/* Demo Mode Control */}
        {isRail ? (
          <button
            type="button"
            role="switch"
            aria-checked={demoMode}
            onClick={() => onToggleDemoMode(!demoMode)}
            title={`Demo Mode (Offline Mock): ${demoMode ? 'On' : 'Off'}`}
            aria-label={`Demo Mode (Offline Mock): ${demoMode ? 'On' : 'Off'}`}
            className={`inline-flex items-center justify-center w-10 h-10 rounded-xl border transition-colors cursor-pointer ${
              demoMode
                ? 'bg-indigo-500/15 border-indigo-500/35 text-indigo-600 dark:text-indigo-300'
                : 'border-transparent text-slate-600 dark:text-zinc-400 hover:bg-slate-200/75 dark:hover:bg-white/[0.06]'
            }`}
          >
            <FlaskConical className="w-4 h-4" aria-hidden="true" />
          </button>
        ) : (
          <div className="flex items-center justify-between gap-2 px-2.5 py-2 rounded-xl hover:bg-slate-200/60 dark:hover:bg-white/[0.04] transition-colors">
            <label
              htmlFor={isMobileDrawer ? 'mobile-demo-toggle' : 'sidebar-demo-toggle'}
              className="flex items-center gap-2 text-xs font-medium text-slate-700 dark:text-zinc-300 cursor-pointer min-w-0"
            >
              <FlaskConical
                className={`w-4 h-4 shrink-0 ${
                  demoMode
                    ? 'text-indigo-600 dark:text-indigo-400'
                    : 'text-slate-500 dark:text-zinc-500'
                }`}
                aria-hidden="true"
              />
              <span className="truncate">Demo Mode</span>
            </label>
            <button
              id={isMobileDrawer ? 'mobile-demo-toggle' : 'sidebar-demo-toggle'}
              type="button"
              role="switch"
              aria-checked={demoMode}
              onClick={() => onToggleDemoMode(!demoMode)}
              className={`relative inline-flex h-5 w-9 shrink-0 cursor-pointer items-center rounded-full p-0.5 transition-colors duration-200 ${
                demoMode
                  ? 'bg-indigo-600 dark:bg-indigo-500'
                  : 'bg-slate-300 dark:bg-zinc-700'
              }`}
            >
              <span className="sr-only">Toggle Demo Mode (Offline Mock)</span>
              <motion.span
                layout
                transition={{ type: 'spring', stiffness: 520, damping: 32 }}
                aria-hidden="true"
                className={`pointer-events-none inline-block h-4 w-4 rounded-full bg-white shadow-xs ${
                  demoMode ? 'ml-auto' : 'mr-auto'
                }`}
              />
            </button>
          </div>
        )}

        {/* Dark / Light Theme Control */}
        <button
          type="button"
          onClick={onToggleTheme}
          title={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
          aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
          className={`flex items-center gap-2.5 rounded-xl text-xs font-medium text-slate-700 dark:text-zinc-300 hover:bg-slate-200/75 dark:hover:bg-white/[0.06] hover:text-slate-950 dark:hover:text-zinc-100 transition-colors cursor-pointer ${
            isRail ? 'w-10 h-10 justify-center' : 'w-full min-h-[38px] px-2.5 py-2'
          }`}
        >
          {isDark ? (
            <Sun className="w-4 h-4 text-amber-400 shrink-0" aria-hidden="true" />
          ) : (
            <Moon className="w-4 h-4 text-indigo-600 shrink-0" aria-hidden="true" />
          )}
          {!isRail && (
            <span className="truncate">{isDark ? 'Light Theme' : 'Dark Theme'}</span>
          )}
        </button>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Persistent Collapsible Sidebar (260px -> 64px icon rail) */}
      <aside
        aria-label="Primary sidebar navigation"
        className={`hidden lg:block shrink-0 h-screen sticky top-0 transition-[width] duration-200 ease-out ${
          collapsed ? 'w-[64px]' : 'w-[260px]'
        }`}
      >
        {renderSidebarBody(collapsed, false)}
      </aside>

      {/* Mobile Slide-Over Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <div className="fixed inset-0 z-50 lg:hidden flex">
            <motion.div
              key="mobile-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
              onClick={onCloseMobile}
              aria-hidden="true"
              className="fixed inset-0 bg-black/55 backdrop-blur-xs"
            />
            <motion.aside
              key="mobile-drawer"
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', stiffness: 420, damping: 36 }}
              aria-label="Mobile navigation drawer"
              className="relative z-10 w-[272px] max-w-[85vw] h-full shadow-2xl"
            >
              {renderSidebarBody(false, true)}
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
