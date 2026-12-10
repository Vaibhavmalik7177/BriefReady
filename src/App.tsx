import { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  Check,
  ClipboardCopy,
  Edit3,
  FileCheck2,
  Info,
  Loader2,
  Menu,
  MessageSquareText,
  Send,
  X,
} from 'lucide-react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { Toast } from './components/ActionBar';
import { BentoMetrics } from './components/BentoMetrics';
import { ClientMessagePreview } from './components/ClientMessagePreview';
import { ClientQuestions } from './components/ClientQuestions';
import { DeliverablesChecklist } from './components/DeliverablesChecklist';
import { EditableBrief } from './components/EditableBrief';
import { ThemeMode } from './components/Header';
import { LandingPrompt } from './components/LandingPrompt';
import { OriginalRequestPanel } from './components/OriginalRequestPanel';
import { RequirementBreakdown } from './components/RequirementBreakdown';
import { Sidebar } from './components/Sidebar';
import {
  AnalysisResult,
  FilterLabel,
  HighlightTarget,
  ProjectBrief,
} from './types/brief';
import { analyzeClientRequest } from './utils/api';
import {
  copyToClipboard,
  formatClientQuestions,
  formatFullBrief,
} from './utils/formatters';
import { SamplePrompt } from './utils/mockAnalyzer';

const STORAGE_KEY = 'briefready_workspace_v1';

type RightPanelTab = 'edit' | 'preview';

interface StoredState {
  requestText: string;
  analyzedText: string;
  analysis: AnalysisResult | null;
  demoMode: boolean;
  activeFilter: FilterLabel;
  theme: ThemeMode;
}

function loadStoredState(): StoredState {
  try {
    const raw = window.sessionStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return {
        requestText: '',
        analyzedText: '',
        analysis: null,
        demoMode: false,
        activeFilter: 'All',
        theme: 'dark',
      };
    }
    const parsed = JSON.parse(raw) as Partial<StoredState>;
    return {
      requestText: typeof parsed.requestText === 'string' ? parsed.requestText : '',
      analyzedText:
        typeof parsed.analyzedText === 'string'
          ? parsed.analyzedText
          : typeof parsed.requestText === 'string'
            ? parsed.requestText
            : '',
      analysis:
        parsed.analysis && typeof parsed.analysis === 'object'
          ? parsed.analysis
          : null,
      demoMode: Boolean(parsed.demoMode),
      activeFilter:
        parsed.activeFilter === 'Confirmed' ||
        parsed.activeFilter === 'Unclear' ||
        parsed.activeFilter === 'Missing'
          ? parsed.activeFilter
          : 'All',
      theme: parsed.theme === 'light' ? 'light' : 'dark',
    };
  } catch {
    return {
      requestText: '',
      analyzedText: '',
      analysis: null,
      demoMode: false,
      activeFilter: 'All',
      theme: 'dark',
    };
  }
}

export default function App() {
  const [initial] = useState<StoredState>(() => loadStoredState());
  const [requestText, setRequestText] = useState<string>(initial.requestText);
  const [analyzedText, setAnalyzedText] = useState<string>(initial.analyzedText);
  const [analysis, setAnalysis] = useState<AnalysisResult | null>(initial.analysis);
  const [demoMode, setDemoMode] = useState<boolean>(initial.demoMode);
  const [activeFilter, setActiveFilter] = useState<FilterLabel>(initial.activeFilter);
  const [theme, setTheme] = useState<ThemeMode>(initial.theme);

  const [sidebarCollapsed, setSidebarCollapsed] = useState<boolean>(false);
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState<boolean>(false);
  const [rightTab, setRightTab] = useState<RightPanelTab>('edit');
  const [pinnedHighlight, setPinnedHighlight] = useState<HighlightTarget | null>(null);
  const [hoveredHighlight, setHoveredHighlight] = useState<HighlightTarget | null>(null);

  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [recentCopy, setRecentCopy] = useState<'brief' | 'questions' | null>(null);

  const toastTimerRef = useRef<number | null>(null);

  // Sync Tailwind v4 `.dark` class on <html>
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [theme]);

  // Persist workspace state and all user edits in sessionStorage
  useEffect(() => {
    try {
      const payload: StoredState = {
        requestText,
        analyzedText,
        analysis,
        demoMode,
        activeFilter,
        theme,
      };
      window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // Ignore storage quota or restricted-mode errors
    }
  }, [requestText, analyzedText, analysis, demoMode, activeFilter, theme]);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const showToast = (message: string, copyKind: 'brief' | 'questions') => {
    setToastMessage(message);
    setRecentCopy(copyKind);
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
      setRecentCopy(null);
    }, 2600);
  };

  const handleAnalyze = async (overrideText?: string) => {
    const textToAnalyze = (overrideText ?? requestText).trim();
    if (!textToAnalyze) {
      setError('Please paste a client request message before analysing.');
      return;
    }

    setError(null);
    setNotice(null);
    setPinnedHighlight(null);
    setHoveredHighlight(null);
    setIsLoading(true);

    try {
      const response = await analyzeClientRequest(textToAnalyze, demoMode);
      if (response.usedFallback) {
        setDemoMode(true);
        if (response.notice) {
          setNotice(response.notice);
        }
      }
      setAnalyzedText(textToAnalyze);
      setAnalysis(response.result);
      setActiveFilter('All');
      setRightTab('edit');
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Failed to analyse the client request. Please try again.'
      );
    } finally {
      setIsLoading(false);
    }
  };

  const handleSelectQuickExample = (sample: SamplePrompt) => {
    setRequestText(sample.text);
    setError(null);
    handleAnalyze(sample.text);
  };

  const handleNewBrief = () => {
    setRequestText('');
    setAnalyzedText('');
    setAnalysis(null);
    setActiveFilter('All');
    setPinnedHighlight(null);
    setHoveredHighlight(null);
    setRightTab('edit');
    setError(null);
    setNotice(null);
    setRecentCopy(null);
    try {
      window.sessionStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
  };

  const handleSelectHighlight = (target: HighlightTarget) => {
    setPinnedHighlight((current) =>
      current && current.sourceId === target.sourceId ? null : target
    );
  };

  // Editable Brief handler
  const handleBriefFieldChange = (field: keyof ProjectBrief, value: string) => {
    setAnalysis((prev) => {
      if (!prev) return prev;
      return {
        ...prev,
        projectTitle: field === 'title' ? value : prev.projectTitle,
        brief: {
          ...prev.brief,
          [field]: value,
        },
      };
    });
  };

  // Deliverables Checklist handlers
  const handleToggleChecklistDone = (id: string) => {
    setAnalysis((prev) => {
      if (!prev) return prev;
      return {
        ...prev,
        checklist: prev.checklist.map((item) =>
          item.id === id ? { ...item, done: !item.done } : item
        ),
      };
    });
  };

  const handleToggleChecklistTbc = (id: string) => {
    setAnalysis((prev) => {
      if (!prev) return prev;
      return {
        ...prev,
        checklist: prev.checklist.map((item) =>
          item.id === id ? { ...item, tbc: !item.tbc } : item
        ),
      };
    });
  };

  const handleUpdateChecklistText = (id: string, text: string) => {
    setAnalysis((prev) => {
      if (!prev) return prev;
      return {
        ...prev,
        checklist: prev.checklist.map((item) =>
          item.id === id ? { ...item, text } : item
        ),
      };
    });
  };

  const handleAddDeliverable = (text: string) => {
    setAnalysis((prev) => {
      if (!prev) return prev;
      const id = `chk-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
      return {
        ...prev,
        checklist: [...prev.checklist, { id, text, done: false, tbc: false }],
      };
    });
  };

  const handleDeleteDeliverable = (id: string) => {
    setAnalysis((prev) => {
      if (!prev) return prev;
      return {
        ...prev,
        checklist: prev.checklist.filter((item) => item.id !== id),
      };
    });
  };

  // Client Questions handlers
  const handleUpdateQuestion = (id: string, text: string) => {
    setAnalysis((prev) => {
      if (!prev) return prev;
      return {
        ...prev,
        questions: prev.questions.map((q) => (q.id === id ? { ...q, text } : q)),
      };
    });
  };

  const handleDismissQuestion = (id: string) => {
    setAnalysis((prev) => {
      if (!prev) return prev;
      const remaining = prev.questions
        .filter((q) => q.id !== id)
        .map((q, idx) => ({ ...q, priority: idx + 1 }));
      return {
        ...prev,
        questions: remaining,
      };
    });
  };

  const handleAddQuestion = (category: string, text: string) => {
    setAnalysis((prev) => {
      if (!prev) return prev;
      const id = `q-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
      return {
        ...prev,
        questions: [
          ...prev.questions,
          { id, priority: prev.questions.length + 1, category, text },
        ],
      };
    });
  };

  // Copy handlers
  const handleCopyFullBrief = async () => {
    if (!analysis) return;
    const formatted = formatFullBrief(analysis);
    const ok = await copyToClipboard(formatted);
    if (ok) {
      showToast('Copied full project brief to clipboard!', 'brief');
    } else {
      setError('Could not access clipboard. Please copy manually from the brief fields.');
    }
  };

  const handleCopyClientQuestions = async () => {
    if (!analysis) return;
    const formatted = formatClientQuestions(
      analysis.questions,
      analysis.brief.title || analysis.projectTitle
    );
    const ok = await copyToClipboard(formatted);
    if (ok) {
      showToast('Copied client questions — ready for WhatsApp or Email!', 'questions');
    } else {
      setError('Could not access clipboard. Please copy the questions manually.');
    }
  };

  const activeHighlight = hoveredHighlight ?? pinnedHighlight;
  const projectTitle = analysis
    ? analysis.brief.title.trim() || analysis.projectTitle || 'Untitled Project Brief'
    : '';

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen flex bg-gradient-to-br from-slate-50 via-indigo-50/70 to-violet-50/60 dark:from-[#0B0F19] dark:via-[#13112B] dark:to-[#090D16] text-slate-900 dark:text-zinc-100 transition-colors duration-300 overflow-x-clip">
        {/* Global Multi-Layered Aurora Orbs + Faint Dot-Grid Texture */}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
        >
          {/* Top-left indigo orb */}
          <div className="absolute -top-28 -left-24 w-[520px] h-[520px] rounded-full bg-indigo-300/35 dark:bg-indigo-600/25 blur-[120px]" />
          {/* Top-right violet/fuchsia orb */}
          <div className="absolute -top-20 -right-24 w-[540px] h-[540px] rounded-full bg-violet-300/30 dark:bg-violet-600/20 blur-[130px]" />
          {/* Bottom-center cyan/blue orb */}
          <div className="absolute -bottom-36 left-1/2 -translate-x-1/2 w-[640px] h-[440px] rounded-full bg-sky-300/30 dark:bg-sky-500/15 blur-[120px]" />
          {/* Crisp faint architectural dot-grid over gradient */}
          <div className="absolute inset-0 cosmic-grid opacity-80" />
        </div>

        {/* Persistent Collapsible Gemini-Style Left Sidebar */}
        <div className="relative z-20 shrink-0">
          <Sidebar
            collapsed={sidebarCollapsed}
            onToggleCollapse={() => setSidebarCollapsed((prev) => !prev)}
            mobileOpen={mobileDrawerOpen}
            onCloseMobile={() => setMobileDrawerOpen(false)}
            onNewBrief={handleNewBrief}
            onSelectQuickExample={handleSelectQuickExample}
            activeSampleText={analyzedText || requestText}
            demoMode={demoMode}
            onToggleDemoMode={(next) => {
              setDemoMode(next);
              if (!next) setNotice(null);
            }}
            theme={theme}
            onToggleTheme={() =>
              setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))
            }
            isLoading={isLoading}
          />
        </div>

        {/* Main Viewport Column */}
        <div className="relative z-10 flex-1 min-w-0 flex flex-col overflow-x-clip">
          {/* Mobile Minimal Top Bar on Screen 1 (Sidebar Trigger Only) */}
          {!analysis && (
            <header className="lg:hidden sticky top-0 z-20 px-4 py-3 flex items-center justify-between bg-white/75 dark:bg-slate-900/55 backdrop-blur-xl border-b border-slate-200/80 dark:border-white/15">
              <button
                type="button"
                onClick={() => setMobileDrawerOpen(true)}
                aria-label="Open navigation menu"
                className="inline-flex items-center justify-center w-10 h-10 rounded-full text-slate-700 dark:text-zinc-300 hover:bg-slate-200/70 dark:hover:bg-white/[0.08] transition-colors cursor-pointer"
              >
                <Menu className="w-5 h-5" aria-hidden="true" />
              </button>
              <div className="flex items-center gap-2">
                <div
                  aria-hidden="true"
                  className="w-6 h-6 rounded-md bg-gradient-to-br from-indigo-500 to-violet-600 text-white flex items-center justify-center"
                >
                  <FileCheck2 className="w-3.5 h-3.5" />
                </div>
                <span className="font-display text-sm font-bold text-slate-950 dark:text-zinc-100">
                  BriefReady
                </span>
              </div>
              <div className="w-10" aria-hidden="true" />
            </header>
          )}

          <AnimatePresence mode="wait">
            {/* SCREEN 1: ULTRA-CLEAN GEMINI LANDING VIEW */}
            {!analysis ? (
              <LandingPrompt
                key="landing-screen"
                requestText={requestText}
                onChangeText={(value) => {
                  setRequestText(value);
                  if (error) setError(null);
                }}
                onAnalyze={() => handleAnalyze()}
                isLoading={isLoading}
                error={error}
                onDismissError={() => setError(null)}
              />
            ) : (
              /* SCREEN 2: FULL REVIEW & BRIEF WORKSPACE */
              <motion.div
                key="workspace-screen"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                className="relative z-10 flex-1 flex flex-col min-w-0"
              >
                {/* Slim Workspace Header Bar */}
                <header className="sticky top-0 z-20 bg-white/75 dark:bg-slate-900/55 backdrop-blur-xl border-b border-slate-200/80 dark:border-white/15">
                  <div className="max-w-[1440px] mx-auto px-4 sm:px-6 py-2.5 flex flex-wrap items-center justify-between gap-2.5">
                    <div className="flex items-center gap-2 sm:gap-3 min-w-0 flex-1">
                      {/* Mobile Sidebar Trigger */}
                      <button
                        type="button"
                        onClick={() => setMobileDrawerOpen(true)}
                        aria-label="Open navigation menu"
                        className="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-lg text-slate-600 dark:text-zinc-300 hover:bg-slate-100 dark:hover:bg-white/[0.08] shrink-0 cursor-pointer"
                      >
                        <Menu className="w-5 h-5" aria-hidden="true" />
                      </button>

                      {/* ← New Brief Button */}
                      <button
                        type="button"
                        onClick={handleNewBrief}
                        className="inline-flex items-center gap-1.5 min-h-[36px] px-3 py-1.5 rounded-full border border-slate-200 dark:border-white/10 bg-white dark:bg-white/[0.04] text-xs font-semibold text-slate-700 dark:text-zinc-200 hover:bg-slate-50 dark:hover:bg-white/[0.08] hover:text-slate-950 dark:hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>New Brief</span>
                      </button>

                      <span
                        aria-hidden="true"
                        className="hidden sm:block h-4 w-px bg-slate-200 dark:bg-white/10 shrink-0"
                      />

                      <div className="flex items-center gap-2 min-w-0">
                        <h1 className="text-sm sm:text-[15px] font-bold text-slate-950 dark:text-zinc-50 truncate">
                          {projectTitle}
                        </h1>
                        {isLoading && (
                          <Loader2
                            className="w-3.5 h-3.5 animate-spin text-indigo-500 shrink-0"
                            aria-label="Loading new brief"
                          />
                        )}
                      </div>
                    </div>

                    {/* Right: Copy Client Questions + Copy Full Brief */}
                    <div className="flex items-center gap-2 shrink-0 ml-auto">
                      <motion.button
                        type="button"
                        whileTap={{ scale: 0.97 }}
                        onClick={handleCopyClientQuestions}
                        className="inline-flex items-center justify-center gap-1.5 min-h-[36px] px-3 py-1.5 rounded-lg border border-slate-200 dark:border-white/12 bg-white dark:bg-white/[0.04] text-xs font-medium text-slate-800 dark:text-zinc-200 hover:bg-slate-50 dark:hover:bg-white/[0.08] transition-colors whitespace-nowrap cursor-pointer"
                      >
                        {recentCopy === 'questions' ? (
                          <Check
                            className="w-3.5 h-3.5 text-emerald-500"
                            aria-hidden="true"
                          />
                        ) : (
                          <MessageSquareText
                            className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400"
                            aria-hidden="true"
                          />
                        )}
                        <span className="hidden sm:inline">Copy Client Questions</span>
                        <span className="sm:hidden">Questions</span>
                      </motion.button>

                      <motion.button
                        type="button"
                        whileTap={{ scale: 0.97 }}
                        onClick={handleCopyFullBrief}
                        className="inline-flex items-center justify-center gap-1.5 min-h-[36px] px-3.5 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-xs font-semibold text-white shadow-[0_0_18px_-4px_rgba(99,102,241,0.7)] transition-colors whitespace-nowrap cursor-pointer"
                      >
                        {recentCopy === 'brief' ? (
                          <Check className="w-3.5 h-3.5" aria-hidden="true" />
                        ) : (
                          <ClipboardCopy className="w-3.5 h-3.5" aria-hidden="true" />
                        )}
                        <span className="hidden sm:inline">Copy Full Brief</span>
                        <span className="sm:hidden">Copy Brief</span>
                      </motion.button>
                    </div>
                  </div>
                </header>

                {/* Main Workspace Canvas */}
                <main className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 py-5 space-y-5 flex-1">
                  {/* Optional Backend Fallback Notice */}
                  <AnimatePresence initial={false}>
                    {notice && (
                      <motion.div
                        key="workspace-notice"
                        initial={{ opacity: 0, y: -6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        role="status"
                        className="flex items-start justify-between gap-3 rounded-xl border border-indigo-200 dark:border-indigo-500/30 bg-indigo-50/80 dark:bg-indigo-500/10 px-4 py-2.5 text-xs sm:text-sm text-indigo-950 dark:text-indigo-200"
                      >
                        <div className="flex items-start gap-2 min-w-0">
                          <Info
                            className="w-4 h-4 text-indigo-600 dark:text-indigo-400 shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span className="break-words">{notice}</span>
                        </div>
                        <button
                          type="button"
                          onClick={() => setNotice(null)}
                          aria-label="Dismiss notice"
                          className="text-indigo-600 dark:text-indigo-300 hover:bg-indigo-100 dark:hover:bg-indigo-500/20 p-1 rounded shrink-0 cursor-pointer"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* 4-Card Bento Clarity Score & Quick Filter Row */}
                  <BentoMetrics
                    items={analysis.items}
                    activeFilter={activeFilter}
                    onSelectFilter={setActiveFilter}
                  />

                  {/* 3-Column Interactive Split Workspace */}
                  <section
                    aria-label="Interactive brief review workspace"
                    className="grid grid-cols-1 xl:grid-cols-12 gap-4 sm:gap-5 items-start"
                  >
                    {/* Left Column: Verbatim Source */}
                    <div className="xl:col-span-3 min-w-0">
                      <OriginalRequestPanel
                        originalText={analyzedText || requestText}
                        highlight={activeHighlight}
                        isPinned={Boolean(pinnedHighlight && !hoveredHighlight)}
                        onClearHighlight={() => setPinnedHighlight(null)}
                      />
                    </div>

                    {/* Middle Column: Extracted Signals */}
                    <div className="xl:col-span-4 min-w-0">
                      <RequirementBreakdown
                        items={analysis.items}
                        vagueTerms={analysis.vagueTerms}
                        activeFilter={activeFilter}
                        onFilterChange={setActiveFilter}
                        activeHighlight={activeHighlight}
                        pinnedHighlight={pinnedHighlight}
                        onSelectHighlight={handleSelectHighlight}
                        onHoverHighlight={setHoveredHighlight}
                      />
                    </div>

                    {/* Right Column: Editable Brief & Live Send Preview */}
                    <div className="xl:col-span-5 min-w-0">
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{
                          duration: 0.34,
                          delay: 0.08,
                          ease: [0.16, 1, 0.3, 1],
                        }}
                        className="obsidian-card rounded-2xl p-4 sm:p-5 min-w-0 space-y-5"
                      >
                        {/* Segmented Mode Switch: Edit Brief & Checklist vs Client Message Preview */}
                        <div className="pb-4 border-b border-slate-200/80 dark:border-white/10">
                          <div
                            role="tablist"
                            aria-label="Brief workspace mode"
                            className="grid grid-cols-2 gap-1 p-1 rounded-xl bg-slate-100 dark:bg-[#09090B] border border-slate-200/80 dark:border-white/10"
                          >
                            <button
                              type="button"
                              role="tab"
                              aria-selected={rightTab === 'edit'}
                              onClick={() => setRightTab('edit')}
                              className={`relative inline-flex items-center justify-center gap-1.5 min-h-[36px] px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                                rightTab === 'edit'
                                  ? 'text-indigo-700 dark:text-white'
                                  : 'text-slate-600 dark:text-zinc-400 hover:text-slate-950 dark:hover:text-zinc-200'
                              }`}
                            >
                              {rightTab === 'edit' && (
                                <motion.span
                                  layoutId="briefRightPanelTab"
                                  transition={{
                                    type: 'spring',
                                    stiffness: 460,
                                    damping: 34,
                                  }}
                                  aria-hidden="true"
                                  className="absolute inset-0 rounded-lg bg-white dark:bg-[#1B1B22] shadow-xs ring-1 ring-slate-200/90 dark:ring-white/12"
                                />
                              )}
                              <Edit3
                                className="w-3.5 h-3.5 relative z-10 shrink-0"
                                aria-hidden="true"
                              />
                              <span className="relative z-10 truncate">
                                Edit Brief &amp; Checklist
                              </span>
                            </button>

                            <button
                              type="button"
                              role="tab"
                              aria-selected={rightTab === 'preview'}
                              onClick={() => setRightTab('preview')}
                              className={`relative inline-flex items-center justify-center gap-1.5 min-h-[36px] px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                                rightTab === 'preview'
                                  ? 'text-indigo-700 dark:text-white'
                                  : 'text-slate-600 dark:text-zinc-400 hover:text-slate-950 dark:hover:text-zinc-200'
                              }`}
                            >
                              {rightTab === 'preview' && (
                                <motion.span
                                  layoutId="briefRightPanelTab"
                                  transition={{
                                    type: 'spring',
                                    stiffness: 460,
                                    damping: 34,
                                  }}
                                  aria-hidden="true"
                                  className="absolute inset-0 rounded-lg bg-white dark:bg-[#1B1B22] shadow-xs ring-1 ring-slate-200/90 dark:ring-white/12"
                                />
                              )}
                              <Send
                                className="w-3.5 h-3.5 relative z-10 shrink-0"
                                aria-hidden="true"
                              />
                              <span className="relative z-10 truncate">
                                Client Message Preview
                              </span>
                            </button>
                          </div>
                        </div>

                        {/* Right Column Body */}
                        <AnimatePresence mode="wait">
                          {rightTab === 'edit' ? (
                            <motion.div
                              key="edit-brief-pane"
                              initial={{ opacity: 0, y: 6 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0, y: -6 }}
                              transition={{ duration: 0.18 }}
                              className="space-y-5"
                            >
                              <EditableBrief
                                brief={analysis.brief}
                                onChangeField={handleBriefFieldChange}
                              />

                              <DeliverablesChecklist
                                items={analysis.checklist}
                                onToggleDone={handleToggleChecklistDone}
                                onToggleTbc={handleToggleChecklistTbc}
                                onUpdateText={handleUpdateChecklistText}
                                onAddItem={handleAddDeliverable}
                                onDeleteItem={handleDeleteDeliverable}
                              />

                              <ClientQuestions
                                questions={analysis.questions}
                                onUpdateQuestion={handleUpdateQuestion}
                                onDismissQuestion={handleDismissQuestion}
                                onAddQuestion={handleAddQuestion}
                              />
                            </motion.div>
                          ) : (
                            <ClientMessagePreview
                              analysis={analysis}
                              onCopyFullBrief={handleCopyFullBrief}
                              onCopyClientQuestions={handleCopyClientQuestions}
                              recentCopy={recentCopy}
                            />
                          )}
                        </AnimatePresence>
                      </motion.div>
                    </div>
                  </section>
                </main>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <Toast message={toastMessage} />
      </div>
    </MotionConfig>
  );
}
