import { CheckCircle2, Clock, FileEdit } from 'lucide-react';
import { ProjectBrief } from '../types/brief';
import { isTbcValue } from '../utils/formatters';

interface EditableBriefProps {
  brief: ProjectBrief;
  onChangeField: (field: keyof ProjectBrief, value: string) => void;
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

export function EditableBrief({ brief, onChangeField }: EditableBriefProps) {
  const trackableFields = BRIEF_FIELDS.filter((f) => f.key !== 'title');
  const tbcCount = trackableFields.filter((f) => isTbcValue(brief[f.key])).length;
  const resolvedCount = trackableFields.length - tbcCount;

  return (
    <section aria-labelledby="editable-brief-heading" className="min-w-0">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3.5">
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
                  className={`w-full rounded-xl border px-3 py-2 text-xs sm:text-[13px] leading-relaxed transition-all duration-150 resize-y focus:border-indigo-500 dark:focus:border-indigo-400 focus:bg-white dark:focus:bg-[#0B0B0F] focus:shadow-[0_0_0_3px_rgba(99,102,241,0.14)] focus:outline-none ${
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
                  className={`w-full min-h-[38px] rounded-xl border px-3 py-1.5 text-xs sm:text-[13px] transition-all duration-150 focus:border-indigo-500 dark:focus:border-indigo-400 focus:bg-white dark:focus:bg-[#0B0B0F] focus:shadow-[0_0_0_3px_rgba(99,102,241,0.14)] focus:outline-none ${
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
