import { CheckCircle2, Clock, FileEdit, History, Layers } from 'lucide-react';
import { BriefChangeLogVersion, ProjectBrief, ProjectType } from '../types/brief';
import { isTbcValue } from '../utils/formatters';
import { PROJECT_TYPE_OPTIONS } from '../utils/mockAnalyzer';

interface EditableBriefProps {
  brief: ProjectBrief;
  projectType?: ProjectType;
  domainRulesApplied?: string[];
  version?: number;
  changeLog?: BriefChangeLogVersion[];
  onChangeField: (field: keyof ProjectBrief, value: string) => void;
  onChangeProjectType?: (nextType: ProjectType) => void;
  onOpenReconcile?: () => void;
}

interface BriefFieldConfig {
  key: keyof ProjectBrief;
  label: string;
  multiline?: boolean;
  fullWidth?: boolean;
  rows?: number;
  placeholder: string;
}

const BRIEF_FIELDS: BriefFieldConfig[] = [
  {
    key: 'title',
    label: 'Project Title',
    fullWidth: true,
    placeholder: 'e.g., Dental Clinic Website',
  },
  {
    key: 'confirmedScope',
    label: 'Confirmed Scope',
    multiline: true,
    fullWidth: true,
    rows: 3,
    placeholder: 'Summarise the confirmed pages, features, and deliverables...',
  },
  {
    key: 'visualDesign',
    label: 'Visual Design',
    placeholder: 'To be confirmed',
  },
  {
    key: 'targetLaunchDate',
    label: 'Target Launch Date',
    placeholder: 'To be confirmed',
  },
  {
    key: 'contentDeadline',
    label: 'Content Deadline',
    placeholder: 'To be confirmed',
  },
  {
    key: 'hostingAndIntegrations',
    label: 'Hosting & Integrations',
    placeholder: 'To be confirmed',
  },
  {
    key: 'definitionOfDone',
    label: 'Definition of Done',
    multiline: true,
    fullWidth: true,
    rows: 2,
    placeholder: 'To be confirmed',
  },
];

export function EditableBrief({
  brief,
  projectType = 'Website',
  domainRulesApplied = [],
  version = 1,
  changeLog = [],
  onChangeField,
  onChangeProjectType,
  onOpenReconcile,
}: EditableBriefProps) {
  const trackableFields = BRIEF_FIELDS.filter((f) => f.key !== 'title');
  const tbcCount = trackableFields.filter((f) => isTbcValue(brief[f.key])).length;
  const resolvedCount = trackableFields.length - tbcCount;

  return (
    <section aria-labelledby="editable-brief-heading" className="min-w-0 space-y-3.5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <FileEdit
            className="w-4 h-4 text-indigo-600 dark:text-indigo-400 shrink-0"
            aria-hidden="true"
          />
          <h3
            id="editable-brief-heading"
            className="text-sm font-semibold text-slate-950 dark:text-zinc-100"
          >
            Draft Brief
          </h3>
          <span className="font-mono text-[10.5px] font-semibold px-1.5 py-0.5 rounded bg-indigo-50 dark:bg-indigo-500/15 text-indigo-700 dark:text-indigo-300 border border-indigo-200/80 dark:border-indigo-500/25">
            v{version}
          </span>
        </div>

        <div className="font-mono text-[11px] text-slate-500 dark:text-zinc-400 tabular-nums shrink-0">
          <span>
            {resolvedCount}/{trackableFields.length} defined
          </span>
          {tbcCount > 0 && (
            <>
              <span aria-hidden="true" className="mx-1.5 text-slate-300 dark:text-zinc-600">
                ·
              </span>
              <span className="text-amber-700 dark:text-amber-400">{tbcCount} TBC</span>
            </>
          )}
        </div>
      </div>

      {/* Project-Type Template & Domain Rules Strip */}
      <div className="rounded-xl border border-indigo-200/70 dark:border-indigo-500/25 bg-indigo-50/50 dark:bg-indigo-500/[0.06] p-3 space-y-2">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-indigo-950 dark:text-indigo-200">
            <Layers className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400 shrink-0" aria-hidden="true" />
            <span>Project-Type Template</span>
          </div>

          {onChangeProjectType ? (
            <label className="sr-only" htmlFor="project-type-template-select">
              Project type template
            </label>
          ) : null}
          {onChangeProjectType ? (
            <select
              id="project-type-template-select"
              value={projectType}
              onChange={(e) => onChangeProjectType(e.target.value as ProjectType)}
              className="rounded-lg border border-indigo-200 dark:border-indigo-500/30 bg-white dark:bg-[#09090B] px-2.5 py-1 text-xs font-semibold text-indigo-700 dark:text-indigo-300 focus:border-indigo-500 focus:outline-none cursor-pointer"
            >
              {PROJECT_TYPE_OPTIONS.map((typeOption) => (
                <option key={typeOption} value={typeOption}>
                  {typeOption}
                </option>
              ))}
            </select>
          ) : (
            <span className="rounded-lg bg-white dark:bg-[#09090B] px-2 py-0.5 text-xs font-semibold text-indigo-700 dark:text-indigo-300">
              {projectType}
            </span>
          )}
        </div>

        {domainRulesApplied.length > 0 && (
          <p className="text-[11px] text-slate-600 dark:text-zinc-400 leading-relaxed">
            <span className="font-medium text-slate-800 dark:text-zinc-200">Domain gap checks:</span>{' '}
            {domainRulesApplied.join(' · ')}
          </p>
        )}
      </div>

      {/* Latest Reconciliation Notice */}
      {changeLog.length > 0 && (
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-emerald-200 dark:border-emerald-500/25 bg-emerald-50/70 dark:bg-emerald-500/[0.07] px-3 py-2 text-xs text-emerald-950 dark:text-emerald-200">
          <div className="flex items-center gap-1.5 min-w-0">
            <History className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" aria-hidden="true" />
            <span className="truncate">
              Reconciled to <span className="font-mono font-semibold">v{version}</span> ({changeLog[0].changes.length}{' '}
              {changeLog[0].changes.length === 1 ? 'change' : 'changes'} from client reply)
            </span>
          </div>
          {onOpenReconcile && (
            <button
              type="button"
              onClick={onOpenReconcile}
              className="text-[11px] font-semibold text-emerald-700 dark:text-emerald-300 hover:underline cursor-pointer shrink-0"
            >
              View Change Log
            </button>
          )}
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
        {BRIEF_FIELDS.map((field) => {
          const value = brief[field.key];
          const isTitle = field.key === 'title';
          const tbc = !isTitle && isTbcValue(value);
          const inputId = `brief-field-${field.key}`;

          return (
            <div
              key={field.key}
              className={`min-w-0 ${field.fullWidth ? 'sm:col-span-2' : ''}`}
            >
              <div className="flex items-center justify-between gap-2 mb-1">
                <label
                  htmlFor={inputId}
                  className="text-xs font-medium text-slate-700 dark:text-zinc-300"
                >
                  {field.label}
                </label>

                {!isTitle && (
                  <span
                    className={`inline-flex items-center gap-1 text-[11px] font-semibold whitespace-nowrap shrink-0 transition-colors ${
                      tbc
                        ? 'text-amber-800 dark:text-amber-400'
                        : 'text-emerald-700 dark:text-emerald-400'
                    }`}
                  >
                    {tbc ? (
                      <>
                        <Clock className="w-3 h-3 shrink-0" aria-hidden="true" />
                        <span>TBC</span>
                      </>
                    ) : (
                      <>
                        <CheckCircle2 className="w-3 h-3 shrink-0" aria-hidden="true" />
                        <span>Defined</span>
                      </>
                    )}
                  </span>
                )}
              </div>

              {field.multiline ? (
                <textarea
                  id={inputId}
                  value={value}
                  rows={field.rows || 3}
                  placeholder={field.placeholder}
                  onChange={(e) => onChangeField(field.key, e.target.value)}
                  className={`w-full rounded-xl border px-3 py-2 text-xs sm:text-[13px] leading-relaxed transition-colors duration-150 resize-y focus:border-indigo-500 dark:focus:border-indigo-400 focus:bg-white dark:focus:bg-[#0B0B0F] focus:ring-2 focus:ring-indigo-500/20 focus:outline-none ${
                    tbc
                      ? 'border-amber-300/90 dark:border-amber-400/30 bg-amber-50/50 dark:bg-amber-400/[0.06] text-amber-950 dark:text-amber-200'
                      : 'border-slate-200/95 dark:border-white/10 bg-slate-50/70 dark:bg-[#09090B]/80 text-slate-900 dark:text-zinc-100 hover:border-slate-300 dark:hover:border-white/20'
                  }`}
                />
              ) : (
                <input
                  id={inputId}
                  type="text"
                  value={value}
                  placeholder={field.placeholder}
                  onChange={(e) => onChangeField(field.key, e.target.value)}
                  className={`w-full min-h-[38px] rounded-xl border px-3 py-1.5 text-xs sm:text-[13px] transition-colors duration-150 focus:border-indigo-500 dark:focus:border-indigo-400 focus:bg-white dark:focus:bg-[#0B0B0F] focus:ring-2 focus:ring-indigo-500/20 focus:outline-none ${
                    isTitle
                      ? 'font-semibold text-slate-950 dark:text-zinc-50 border-slate-200/95 dark:border-white/10 bg-slate-50/70 dark:bg-[#09090B]/80 hover:border-slate-300 dark:hover:border-white/20'
                      : tbc
                        ? 'border-amber-300/90 dark:border-amber-400/30 bg-amber-50/50 dark:bg-amber-400/[0.06] text-amber-950 dark:text-amber-200'
                        : 'border-slate-200/95 dark:border-white/10 bg-slate-50/70 dark:bg-[#09090B]/80 text-slate-900 dark:text-zinc-100 hover:border-slate-300 dark:hover:border-white/20'
                  }`}
                />
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
