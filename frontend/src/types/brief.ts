export type RequirementLabel = 'Confirmed' | 'Unclear' | 'Missing';

export type FilterLabel = 'All' | RequirementLabel;

export interface RequirementItem {
  id: string;
  label: RequirementLabel;
  category: string;
  point: string;
  quote: string | null;
  reason?: string;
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

export interface AnalysisResult {
  projectTitle: string;
  items: RequirementItem[];
  vagueTerms: VagueTerm[];
  brief: ProjectBrief;
  checklist: ChecklistItem[];
  questions: ClientQuestion[];
}

export interface HighlightTarget {
  quote: string;
  sourceId: string;
  label?: RequirementLabel | 'Vague';
  reason?: string;
}

export interface PersistedWorkspace {
  requestText: string;
  analysis: AnalysisResult | null;
  demoMode: boolean;
  activeFilter: FilterLabel;
}
