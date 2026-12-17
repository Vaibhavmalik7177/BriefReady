export type RequirementLabel = 'Confirmed' | 'Unclear' | 'Missing';

export type FilterLabel = 'All' | RequirementLabel;

export type ProjectType =
  | 'Website'
  | 'E-Commerce'
  | 'Mobile App'
  | 'Branding'
  | 'Dashboard'
  | 'Content & Marketing';

export interface ContradictionDetail {
  conflictType: string;
  earlierQuote: string;
  latestQuote: string;
  summary: string;
}

export interface RequirementItem {
  id: string;
  label: RequirementLabel;
  category: string;
  point: string;
  quote: string | null;
  reason?: string;
  contradiction?: ContradictionDetail;
}

export interface VagueTerm {
  term: string;
  quote: string;
  reason: string;
}

export interface ProjectBrief {
  title: string;
  confirmedScope: string;
  visualDesign: string;
  targetLaunchDate: string;
  contentDeadline: string;
  hostingAndIntegrations: string;
  definitionOfDone: string;
}

export interface ChecklistItem {
  id: string;
  text: string;
  done: boolean;
  tbc: boolean;
}

export interface ClientQuestion {
  id: string;
  priority: number;
  category: string;
  text: string;
}

export interface BriefChangeEntry {
  section: 'Brief Field' | 'Checklist' | 'Requirement' | 'Questions';
  target: string;
  previousValue: string;
  newValue: string;
  quote?: string | null;
}

export interface BriefChangeLogVersion {
  id: string;
  version: number;
  timestamp: string;
  replyExcerpt: string;
  changes: BriefChangeEntry[];
}

export interface AnalysisResult {
  projectTitle: string;
  projectType?: ProjectType;
  domainRulesApplied?: string[];
  version?: number;
  changeLog?: BriefChangeLogVersion[];
  items: RequirementItem[];
  vagueTerms: VagueTerm[];
  brief: ProjectBrief;
  checklist: ChecklistItem[];
  questions: ClientQuestion[];
}

export interface HighlightTarget {
  quote: string;
  secondaryQuote?: string;
  sourceId: string;
  label?: RequirementLabel | 'Vague' | 'Conflict';
  reason?: string;
}

export interface PersistedWorkspace {
  requestText: string;
  analysis: AnalysisResult | null;
  demoMode: boolean;
  activeFilter: FilterLabel;
}
