import { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  ClipboardCheck,
  FileSearch,
} from 'lucide-react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { ActionBar, Toast } from './components/ActionBar';
import { ClientQuestions } from './components/ClientQuestions';
import { DeliverablesChecklist } from './components/DeliverablesChecklist';
import { EditableBrief } from './components/EditableBrief';
import { Header } from './components/Header';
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

interface StoredState {
  requestText: string;
  analyzedText: string;
  analysis: AnalysisResult | null;
  demoMode: boolean;
  activeFilter: FilterLabel;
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
    };
  } catch {
    return {
      requestText: '',
      analyzedText: '',
      analysis: null,
      demoMode: false,
      activeFilter: 'All',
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

  const [highlight, setHighlight] = useState<HighlightTarget | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [recentCopy, setRecentCopy] = useState<'brief' | 'questions' | null>(null);

  const toastTimerRef = useRef<number | null>(null);

  // Persist workspace state and all user edits in sessionStorage
  useEffect(() => {
    try {
      const payload: StoredState = {
        requestText,
        analyzedText,
        analysis,
        demoMode,
        activeFilter,
      };
      window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // Ignore storage quota or restricted-mode errors
    }
  }, [requestText, analyzedText, analysis, demoMode, activeFilter]);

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
    setHighlight(null);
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

  const handleClear = () => {
    setRequestText('');
    setAnalyzedText('');
    setAnalysis(null);
    setActiveFilter('All');
    setHighlight(null);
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
    setHighlight((current) =>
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

  const summaryStats = analysis
    ? {
        confirmed: analysis.items.filter((i) => i.label === 'Confirmed').length,
        unclear: analysis.items.filter((i) => i.label === 'Unclear').length,
        missing: analysis.items.filter((i) => i.label === 'Missing').length,
        questions: analysis.questions.length,
      }
    : undefined;

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
        <Header
          demoMode={demoMode}
          onToggleDemoMode={(next) => {
            setDemoMode(next);
            if (!next) setNotice(null);
          }}
        />

        {/* Subtle Architectural Top Band */}
        <div className="relative flex-1">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-80 drafting-surface [mask-image:linear-gradient(to_bottom,black_20%,transparent_100%)]"
          />

          <main className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-9 space-y-6 sm:space-y-8">
            {/* Input Studio Section */}
            <InputPanel
              requestText={requestText}
              onChangeText={(value) => {
                setRequestText(value);
                if (error) setError(null);
              }}
              onAnalyze={() => handleAnalyze()}
              onTryExample={handleTryExample}
              onClear={handleClear}
              isLoading={isLoading}
              error={error}
              onDismissError={() => setError(null)}
              notice={notice}
              onDismissNotice={() => setNotice(null)}
            />

            <AnimatePresence mode="wait">
              {/* Loading Skeleton matching 5/7 split geometry */}
              {isLoading && (
                <motion.section
                  key="loading-skeleton"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.22 }}
                  aria-label="Analysing client request"
                  className="grid grid-cols-1 lg:grid-cols-12 gap-6"
                >
                  <div className="lg:col-span-5 brief-card rounded-2xl p-6 space-y-4">
                    <div className="h-5 w-40 bg-slate-200/80 rounded-md shimmer-bar" />
                    <div className="h-3.5 w-60 bg-slate-100 rounded-md shimmer-bar" />
                    <div className="space-y-2.5 pt-3">
                      <div className="h-4 w-full bg-slate-100 rounded shimmer-bar" />
                      <div className="h-4 w-11/12 bg-slate-100 rounded shimmer-bar" />
                      <div className="h-4 w-5/6 bg-slate-100 rounded shimmer-bar" />
                      <div className="h-4 w-3/4 bg-slate-100 rounded shimmer-bar" />
                    </div>
                  </div>
                  <div className="lg:col-span-7 brief-card rounded-2xl p-6 space-y-4">
                    <div className="h-5 w-48 bg-slate-200/80 rounded-md shimmer-bar" />
                    <div className="h-10 w-full bg-slate-100 rounded-xl shimmer-bar" />
                    <div className="space-y-3 pt-1">
                      <div className="h-24 w-full bg-slate-100/90 rounded-xl shimmer-bar" />
                      <div className="h-24 w-full bg-slate-100/90 rounded-xl shimmer-bar" />
                      <div className="h-24 w-full bg-slate-100/90 rounded-xl shimmer-bar" />
                    </div>
                  </div>
                </motion.section>
              )}

              {/* Editorial Empty State before first analysis */}
              {!isLoading && !analysis && (
                <motion.section
                  key="empty-state"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                  aria-label="How BriefReady works"
                  className="brief-card rounded-2xl p-5 sm:p-8"
                >
                  <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-slate-100">
                    <div className="max-w-2xl">
                      <p className="text-xs font-semibold text-indigo-600">
                        Structured scoping workflow
                      </p>
                      <h2 className="mt-1 text-lg sm:text-xl font-bold text-slate-950">
                        From messy client notes to an approved brief in three steps
                      </h2>
                      <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
                        Paste any raw message above to isolate confirmed scope, highlight vague
                        expectations, and prepare clear follow-up questions before you quote or
                        start building.
                      </p>
                    </div>

                    <motion.button
                      type="button"
                      whileHover={{ x: 2 }}
                      whileTap={{ scale: 0.985 }}
                      onClick={() => {
                        setRequestText(EXAMPLE_REQUEST);
                        handleAnalyze(EXAMPLE_REQUEST);
                      }}
                      className="group inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2.5 rounded-xl bg-indigo-50 border border-indigo-200/90 text-sm font-semibold text-indigo-700 hover:bg-indigo-100 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <span>Run Dental Clinic example</span>
                      <ArrowRight
                        className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </motion.button>
                  </div>

                  <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
                    {[
                      {
                        step: '01',
                        icon: FileSearch,
                        title: 'Audit ambiguity against quotes',
                        body: 'Flags vague cues like "modern", "ASAP", or "soon" and links every Confirmed or Unclear card back to its exact wording.',
                      },
                      {
                        step: '02',
                        icon: CheckCircle2,
                        title: 'Edit brief & deliverables inline',
                        body: 'Refine scope, target dates, checklist items, and client questions directly on the page — every edit stays saved in your session.',
                      },
                      {
                        step: '03',
                        icon: ClipboardCheck,
                        title: 'Copy clean briefs or questions',
                        body: 'Export a formatted Markdown brief for your team or copy numbered questions ready to drop straight into WhatsApp or Email.',
                      },
                    ].map((card, i) => {
                      const Icon = card.icon;
                      return (
                        <motion.div
                          key={card.step}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{
                            duration: 0.28,
                            delay: 0.06 + i * 0.06,
                            ease: [0.16, 1, 0.3, 1],
                          }}
                          className="rounded-xl border border-slate-200/85 bg-slate-50/55 p-5 transition-colors hover:bg-white hover:border-slate-300/90"
                        >
                          <div className="flex items-center justify-between">
                            <div className="w-9 h-9 rounded-lg bg-white border border-slate-200/90 text-indigo-600 flex items-center justify-center shadow-2xs">
                              <Icon className="w-4 h-4" aria-hidden="true" />
                            </div>
                            <span className="font-mono text-xs font-medium text-slate-400 tabular-nums">
                              {card.step}
                            </span>
                          </div>
                          <h3 className="mt-4 text-sm font-semibold text-slate-950">
                            {card.title}
                          </h3>
                          <p className="mt-1.5 text-xs sm:text-[13px] text-slate-600 leading-relaxed">
                            {card.body}
                          </p>
                        </motion.div>
                      );
                    })}
                  </div>
                </motion.section>
              )}

              {/* Analysis Workspace */}
              {!isLoading && analysis && (
                <motion.div
                  key="analysis-workspace"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.25 }}
                  className="space-y-6 sm:space-y-8"
                >
                  {/* Top Overview & Copy Action Bar */}
                  <ActionBar
                    projectTitle={analysis.brief.title || analysis.projectTitle}
                    onCopyFullBrief={handleCopyFullBrief}
                    onCopyClientQuestions={handleCopyClientQuestions}
                    recentCopy={recentCopy}
                    stats={summaryStats}
                  />

                  {/* Split Review Screen: Side-by-side on desktop, stacked on 375px mobile */}
                  <section
                    aria-label="Split requirement review"
                    className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
                  >
                    <div className="lg:col-span-5 min-w-0">
                      <OriginalRequestPanel
                        originalText={analyzedText || requestText}
                        highlight={highlight}
                        onClearHighlight={() => setHighlight(null)}
                      />
                    </div>

                    <div className="lg:col-span-7 min-w-0">
                      <RequirementBreakdown
                        items={analysis.items}
                        vagueTerms={analysis.vagueTerms}
                        activeFilter={activeFilter}
                        onFilterChange={setActiveFilter}
                        activeHighlight={highlight}
                        onSelectHighlight={handleSelectHighlight}
                      />
                    </div>
                  </section>

                  {/* Editable Draft Brief */}
                  <EditableBrief
                    brief={analysis.brief}
                    onChangeField={handleBriefFieldChange}
                  />

                  {/* Deliverables Checklist & Prioritised Client Questions */}
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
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
                  </div>

                  {/* Bottom Copy Action Bar for effortless export after editing */}
                  <ActionBar
                    projectTitle={analysis.brief.title || analysis.projectTitle}
                    onCopyFullBrief={handleCopyFullBrief}
                    onCopyClientQuestions={handleCopyClientQuestions}
                    recentCopy={recentCopy}
                  />
                </motion.div>
              )}
            </AnimatePresence>
          </main>
        </div>

        <footer className="border-t border-slate-200/85 bg-white mt-10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-xs text-slate-500">
            <p>BriefReady — Structured client brief drafting workspace.</p>
            <p>Edits are saved automatically in your current browser session.</p>
          </div>
        </footer>

        <Toast message={toastMessage} />
      </div>
    </MotionConfig>
  );
}
