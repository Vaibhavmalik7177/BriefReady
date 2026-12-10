import { useEffect, useRef, useState } from 'react';
import {
  Check,
  ClipboardCopy,
  Edit3,
  MessageSquareText,
  Send,
} from 'lucide-react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { Toast } from './components/ActionBar';
import { BentoMetrics } from './components/BentoMetrics';
import { ClientMessagePreview } from './components/ClientMessagePreview';
import { ClientQuestions } from './components/ClientQuestions';
import { DeliverablesChecklist } from './components/DeliverablesChecklist';
import { EditableBrief } from './components/EditableBrief';
import { Header, ThemeMode } from './components/Header';
import { InputPanel } from './components/InputPanel';
import { OriginalRequestPanel } from './components/OriginalRequestPanel';
import { RequirementBreakdown } from './components/RequirementBreakdown';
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
import { EXAMPLE_REQUEST } from './utils/mockAnalyzer';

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

  const [isInputCollapsed, setIsInputCollapsed] = useState<boolean>(
    Boolean(initial.analysis)
  );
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
      setError('Please paste a client request message before clicking Analyse Request.');
      return;
    }

    setError(null);
    setNotice(null);
    setPinnedHighlight(null);
    setHoveredHighlight(null);
    setIsInputCollapsed(false);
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
      setIsInputCollapsed(true);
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

  const handleTryExample = () => {
    setRequestText(EXAMPLE_REQUEST);
    setError(null);
  };

  const handleSelectSample = (sampleText: string) => {
    setRequestText(sampleText);
    setError(null);
  };

  const handleClear = () => {
    setRequestText('');
    setAnalyzedText('');
    setAnalysis(null);
    setActiveFilter('All');
    setPinnedHighlight(null);
    setHoveredHighlight(null);
    setIsInputCollapsed(false);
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

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-[#09090B] text-slate-900 dark:text-zinc-100 transition-colors duration-200">
        <Header
          demoMode={demoMode}
          onToggleDemoMode={(next) => {
            setDemoMode(next);
            if (!next) setNotice(null);
          }}
          theme={theme}
          onToggleTheme={() =>
            setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))
          }
        />

        {/* Workspace Canvas with Signature Top-Center Radial Aura */}
        <div className="relative flex-1 overflow-x-clip">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-[440px] top-aura"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-[340px] obsidian-grid [mask-image:radial-gradient(ellipse_70%_75%_at_50%_0%,black_20%,transparent_100%)]"
          />

          <main className="relative z-10 w-full max-w-[1440px] mx-auto px-4 sm:px-6 py-5 sm:py-6 space-y-5">
            {/* Collapsible Command Input Studio */}
            <InputPanel
              requestText={requestText}
              analyzedText={analyzedText}
              onChangeText={(value) => {
                setRequestText(value);
                if (error) setError(null);
              }}
              onAnalyze={() => handleAnalyze()}
              onTryExample={handleTryExample}
              onSelectSample={handleSelectSample}
              onClear={handleClear}
              isLoading={isLoading}
              hasAnalysis={Boolean(analysis)}
              isCollapsed={isInputCollapsed}
              onToggleCollapse={() => setIsInputCollapsed((prev) => !prev)}
              error={error}
              onDismissError={() => setError(null)}
              notice={notice}
              onDismissNotice={() => setNotice(null)}
            />

            {/* Populated Flagship Workspace */}
            <AnimatePresence mode="wait">
              {analysis && (
                <motion.div
                  key="flagship-workspace"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                  className="space-y-5"
                >
                  {/* 4-Card Bento Metrics Row with Clarity Score Ring */}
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
                        {/* Top Segmented Toggle + Quick Copy Controls */}
                        <div className="space-y-3 pb-4 border-b border-slate-200/80 dark:border-white/10">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <div className="min-w-0">
                              <p className="text-[11px] font-medium text-indigo-600 dark:text-indigo-400">
                                Deliverable Output
                              </p>
                              <h2 className="text-sm sm:text-base font-bold text-slate-950 dark:text-zinc-50 truncate">
                                {analysis.brief.title || analysis.projectTitle}
                              </h2>
                            </div>

                            {/* Compact Quick Copy Buttons */}
                            <div className="flex items-center gap-1.5 shrink-0">
                              <button
                                type="button"
                                onClick={handleCopyClientQuestions}
                                className="inline-flex items-center gap-1.5 min-h-[34px] px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-white/12 bg-white dark:bg-white/[0.04] text-xs font-medium text-slate-700 dark:text-zinc-200 hover:bg-slate-50 dark:hover:bg-white/[0.08] transition-colors whitespace-nowrap cursor-pointer"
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
                                <span>Copy Questions</span>
                              </button>

                              <button
                                type="button"
                                onClick={handleCopyFullBrief}
                                className="inline-flex items-center gap-1.5 min-h-[34px] px-2.5 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-xs font-semibold text-white shadow-[0_0_16px_-4px_rgba(99,102,241,0.65)] transition-colors whitespace-nowrap cursor-pointer"
                              >
                                {recentCopy === 'brief' ? (
                                  <Check className="w-3.5 h-3.5" aria-hidden="true" />
                                ) : (
                                  <ClipboardCopy className="w-3.5 h-3.5" aria-hidden="true" />
                                )}
                                <span>Copy Full Brief</span>
                              </button>
                            </div>
                          </div>

                          {/* Segmented Mode Switch: Edit Brief & Checklist vs Client Message Preview */}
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
                              <Edit3 className="w-3.5 h-3.5 relative z-10 shrink-0" aria-hidden="true" />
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
                              <Send className="w-3.5 h-3.5 relative z-10 shrink-0" aria-hidden="true" />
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
                </motion.div>
              )}
            </AnimatePresence>
          </main>
        </div>

        <footer className="border-t border-slate-200/80 dark:border-white/10 bg-white/60 dark:bg-[#09090B]/80 mt-8">
          <div className="max-w-[1440px] mx-auto px-4 sm:px-6 py-3.5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-xs text-slate-500 dark:text-zinc-500">
            <p>BriefReady — Structured client brief drafting workspace.</p>
            <p>All inline edits are saved automatically in your browser session.</p>
          </div>
        </footer>

        <Toast message={toastMessage} />
      </div>
    </MotionConfig>
  );
}
