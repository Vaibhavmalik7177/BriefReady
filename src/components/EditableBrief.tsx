import { CheckCircle2, Clock, FileEdit } from 'lucide-react';
import { motion } from 'motion/react';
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
    rows: 3,
    placeholder: 'To be confirmed',
  },
];

export function EditableBrief({ brief, onChangeField }: EditableBriefProps) {
  const trackableFields = BRIEF_FIELDS.filter((f) => f.key !== 'title');
  const tbcCount = trackableFields.filter((f) => isTbcValue(brief[f.key])).length;
  const resolvedCount = trackableFields.length - tbcCount;

  return (
    <motion.section
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.34, ease: [0.16, 1, 0.3, 1] }}
      aria-labelledby="editable-brief-heading"
      className="brief-card rounded-2xl p-4 sm:p-6 min-w-0"
    >
      <div className="flex flex-wrap items-start justify-between gap-3 pb-4 border-b border-slate-100">
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <div
              className="w-7 h-7 rounded-lg bg-slate-100 text-indigo-600 flex items-center justify-center shrink-0"
              aria-hidden="true"
            >
              <FileEdit className="w-4 h-4" />
            </div>
            <h2
              id="editable-brief-heading"
              className="text-base font-semibold text-slate-950"
            >
              Editable Draft Brief
            </h2>
          </div>
          <p className="text-xs text-slate-500 mt-1.5">
            Edit any field inline — changes save automatically to your session.
          </p>
        </div>

        <div className="text-xs font-medium text-slate-600 tabular-nums shrink-0 pt-0.5">
          <span>
            {resolvedCount}/{trackableFields.length} defined
          </span>
          {tbcCount > 0 && (
            <>
              <span aria-hidden="true" className="mx-1.5 text-slate-300">
                ·
              </span>
              <span className="text-amber-700">
                {tbcCount} TBC
              </span>
            </>
          )}
        </div>
      </div>

      <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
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
              <div className="flex items-center justify-between gap-2 mb-1.5">
                <label
                  htmlFor={inputId}
                  className="text-xs sm:text-[13px] font-semibold text-slate-800"
                >
                  {field.label}
                </label>

                {!isTitle && (
                  <span
                    className={`inline-flex items-center gap-1 text-[11px] font-semibold whitespace-nowrap shrink-0 transition-colors ${
                      tbc ? 'text-amber-800' : 'text-emerald-700'
                    }`}
                  >
                    {tbc ? (
                      <>
                        <Clock className="w-3 h-3 text-amber-600 shrink-0" aria-hidden="true" />
                        <span>To be confirmed</span>
                      </>
                    ) : (
                      <>
                        <CheckCircle2 className="w-3 h-3 text-emerald-600 shrink-0" aria-hidden="true" />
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
                  className={`w-full rounded-xl border px-3.5 py-2.5 text-sm leading-relaxed transition-all duration-150 resize-y focus:border-indigo-500 focus:bg-white focus:shadow-[0_0_0_3px_rgba(79,70,229,0.1)] focus:outline-none ${
                    tbc
                      ? 'border-amber-300/90 bg-amber-50/45 text-amber-950'
                      : 'border-slate-200/95 bg-slate-50/35 text-slate-900 hover:border-slate-300'
                  }`}
                />
              ) : (
                <input
                  id={inputId}
                  type="text"
                  value={value}
                  placeholder={field.placeholder}
                  onChange={(e) => onChangeField(field.key, e.target.value)}
                  className={`w-full min-h-[42px] rounded-xl border px-3.5 py-2 text-sm transition-all duration-150 focus:border-indigo-500 focus:bg-white focus:shadow-[0_0_0_3px_rgba(79,70,229,0.1)] focus:outline-none ${
                    isTitle
                      ? 'font-semibold text-slate-950 border-slate-200/95 bg-slate-50/35 hover:border-slate-300'
                      : tbc
                        ? 'border-amber-300/90 bg-amber-50/45 text-amber-950'
                        : 'border-slate-200/95 bg-slate-50/35 text-slate-900 hover:border-slate-300'
                  }`}
                />
              )}
            </div>
          );
        })}
      </div>
    </motion.section>
  );
}
