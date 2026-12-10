import {
  AlertOctagon,
  AlertTriangle,
  CheckCircle2,
  Filter,
  HelpCircle,
} from 'lucide-react';
import { motion } from 'motion/react';
import { FilterLabel, RequirementItem } from '../types/brief';

interface BentoMetricsProps {
  items: RequirementItem[];
  activeFilter: FilterLabel;
  onSelectFilter: (filter: FilterLabel) => void;
}

export function BentoMetrics({
  items,
  activeFilter,
  onSelectFilter,
}: BentoMetricsProps) {
  const totalItems = items.length;
  const confirmedCount = items.filter((i) => i.label === 'Confirmed').length;
  const unclearCount = items.filter((i) => i.label === 'Unclear').length;
  const missingCount = items.filter((i) => i.label === 'Missing').length;

  const clarityScore =
    totalItems > 0 ? Math.round((confirmedCount / totalItems) * 100) : 0;

  const clarityMeta =
    clarityScore >= 70
      ? {
          status: 'Ready',
          icon: CheckCircle2,
          strokeClass: 'stroke-emerald-500 dark:stroke-emerald-400',
          badgeClass:
            'text-emerald-700 dark:text-emerald-300 bg-emerald-500/10 border-emerald-500/25',
          glowClass: 'from-emerald-500/12 via-transparent to-transparent',
        }
      : clarityScore >= 40
        ? {
            status: 'Needs Clarification',
            icon: AlertTriangle,
            strokeClass: 'stroke-amber-500 dark:stroke-amber-400',
            badgeClass:
              'text-amber-800 dark:text-amber-300 bg-amber-500/10 border-amber-500/25',
            glowClass: 'from-amber-500/12 via-transparent to-transparent',
          }
        : {
            status: 'Low Clarity',
            icon: AlertOctagon,
            strokeClass: 'stroke-rose-500 dark:stroke-rose-400',
            badgeClass:
              'text-rose-800 dark:text-rose-300 bg-rose-500/10 border-rose-500/25',
            glowClass: 'from-rose-500/12 via-transparent to-transparent',
          };

  const ClarityIcon = clarityMeta.icon;

  // Radial gauge geometry
  const radius = 26;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference * (1 - clarityScore / 100);

  const toggleFilter = (target: FilterLabel) => {
    onSelectFilter(activeFilter === target ? 'All' : target);
  };

  const statTiles = [
    {
      label: 'Confirmed' as const,
      count: confirmedCount,
      subtitle: 'Explicitly stated scope',
      icon: CheckCircle2,
      iconColor: 'text-emerald-600 dark:text-emerald-400',
      activeRing:
        'border-emerald-500/70 dark:border-emerald-400/60 ring-2 ring-emerald-500/20',
      hoverBorder: 'hover:border-emerald-400/60 dark:hover:border-emerald-500/45',
      glow: 'bg-radial from-emerald-500/15 via-emerald-500/5 to-transparent dark:from-emerald-500/20',
      pillText: 'text-emerald-700 dark:text-emerald-300',
    },
    {
      label: 'Unclear' as const,
      count: unclearCount,
      subtitle: 'Vague terms needing detail',
      icon: AlertTriangle,
      iconColor: 'text-amber-600 dark:text-amber-400',
      activeRing:
        'border-amber-500/70 dark:border-amber-400/60 ring-2 ring-amber-500/20',
      hoverBorder: 'hover:border-amber-400/60 dark:hover:border-amber-500/45',
      glow: 'bg-radial from-amber-500/15 via-amber-500/5 to-transparent dark:from-amber-500/20',
      pillText: 'text-amber-800 dark:text-amber-300',
    },
    {
      label: 'Missing' as const,
      count: missingCount,
      subtitle: 'Critical gaps not stated',
      icon: HelpCircle,
      iconColor: 'text-rose-600 dark:text-rose-400',
      activeRing:
        'border-rose-500/70 dark:border-rose-400/60 ring-2 ring-rose-500/20',
      hoverBorder: 'hover:border-rose-400/60 dark:hover:border-rose-500/45',
      glow: 'bg-radial from-rose-500/15 via-rose-500/5 to-transparent dark:from-rose-500/20',
      pillText: 'text-rose-800 dark:text-rose-300',
    },
  ];

  return (
    <section
      aria-label="Brief clarity metrics and quick filters"
      className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-4"
    >
      {/* Card 1: Hero Clarity Score Gauge */}
      <motion.button
        type="button"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
        whileHover={{ y: -2 }}
        whileTap={{ scale: 0.99 }}
        onClick={() => onSelectFilter('All')}
        aria-pressed={activeFilter === 'All'}
        className={`relative overflow-hidden obsidian-card rounded-2xl p-4 sm:p-5 text-left flex items-center gap-4 transition-colors transition-transform duration-150 hover:-translate-y-0.5 cursor-pointer ${
          activeFilter === 'All'
            ? 'border-indigo-500/60 dark:border-indigo-400/50 ring-2 ring-indigo-500/15'
            : 'hover:border-indigo-400/50 dark:hover:border-white/20'
        }`}
      >
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute -top-10 -left-10 w-36 h-36 rounded-full bg-radial ${clarityMeta.glowClass}`}
        />

        {/* Animated SVG Radial Progress Gauge */}
        <div className="relative w-16 h-16 shrink-0 flex items-center justify-center">
          <svg
            viewBox="0 0 64 64"
            className="w-16 h-16 -rotate-90"
            aria-hidden="true"
          >
            <circle
              cx="32"
              cy="32"
              r={radius}
              fill="none"
              strokeWidth="5"
              className="stroke-slate-200 dark:stroke-white/10"
            />
            <motion.circle
              cx="32"
              cy="32"
              r={radius}
              fill="none"
              strokeWidth="5"
              strokeLinecap="round"
              strokeDasharray={circumference}
              initial={{ strokeDashoffset: circumference }}
              animate={{ strokeDashoffset }}
              transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
              className={clarityMeta.strokeClass}
            />
          </svg>
          <span className="absolute inset-0 flex items-center justify-center font-mono text-sm font-semibold text-slate-950 dark:text-zinc-50 tabular-nums">
            {clarityScore}%
          </span>
        </div>

        <div className="min-w-0 flex-1 space-y-1.5 relative z-10">
          <p className="text-xs font-medium text-slate-500 dark:text-zinc-400">
            Brief Clarity Score
          </p>
          <div
            className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md border text-xs font-semibold whitespace-nowrap ${clarityMeta.badgeClass}`}
          >
            <ClarityIcon className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>{clarityMeta.status}</span>
          </div>
          <p className="text-[11px] font-mono text-slate-500 dark:text-zinc-500 tabular-nums">
            {confirmedCount} of {totalItems} confirmed
          </p>
        </div>
      </motion.button>

      {/* Cards 2–4: Interactive Filter Stat Tiles */}
      {statTiles.map((tile, idx) => {
        const Icon = tile.icon;
        const isActive = activeFilter === tile.label;

        return (
          <motion.button
            key={tile.label}
            type="button"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.28,
              delay: 0.04 * (idx + 1),
              ease: [0.16, 1, 0.3, 1],
            }}
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.99 }}
            onClick={() => toggleFilter(tile.label)}
            aria-pressed={isActive}
            className={`group relative overflow-hidden obsidian-card rounded-2xl p-4 sm:p-5 text-left flex flex-col justify-between gap-3 transition-colors transition-transform duration-150 hover:-translate-y-0.5 cursor-pointer ${
              isActive ? tile.activeRing : tile.hoverBorder
            }`}
          >
            <div
              aria-hidden="true"
              className={`pointer-events-none absolute -top-12 -right-12 w-36 h-36 rounded-full ${tile.glow} opacity-75 group-hover:opacity-100 transition-opacity`}
            />

            <div className="relative z-10 flex items-center justify-between gap-2">
              <span
                className={`inline-flex items-center gap-1.5 text-xs font-semibold ${tile.pillText}`}
              >
                <Icon className={`w-4 h-4 shrink-0 ${tile.iconColor}`} aria-hidden="true" />
                <span>{tile.label}</span>
              </span>

              <span
                className={`inline-flex items-center gap-1 text-[11px] font-medium transition-colors ${
                  isActive
                    ? 'text-indigo-600 dark:text-indigo-400'
                    : 'text-slate-400 dark:text-zinc-500 group-hover:text-slate-600 dark:group-hover:text-zinc-300'
                }`}
              >
                <Filter className="w-3 h-3" aria-hidden="true" />
                <span>{isActive ? 'Filtered' : 'Filter'}</span>
              </span>
            </div>

            <div className="relative z-10 flex items-baseline justify-between gap-2">
              <span className="font-mono text-2xl sm:text-[28px] font-semibold text-slate-950 dark:text-zinc-50 tabular-nums leading-none">
                {tile.count}
              </span>
              <span className="text-xs text-slate-500 dark:text-zinc-400 truncate">
                {tile.subtitle}
              </span>
            </div>
          </motion.button>
        );
      })}
    </section>
  );
}
