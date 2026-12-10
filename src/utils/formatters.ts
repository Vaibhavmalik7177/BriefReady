import { AnalysisResult, ClientQuestion } from '../types/brief';

export function isTbcValue(value: string): boolean {
  const normalized = value.trim().toLowerCase();
  return (
    normalized === '' ||
    normalized === 'to be confirmed' ||
    normalized === 'tbc' ||
    normalized === 'tbd'
  );
}

export function formatFullBrief(analysis: AnalysisResult): string {
  const { brief, checklist, questions } = analysis;
  const title = brief.title.trim() || analysis.projectTitle || 'Project Brief';

  const lines: string[] = [
    `# ${title}`,
    '',
    '## Confirmed Scope',
    brief.confirmedScope.trim() || 'To be confirmed',
    '',
    '## Project Details',
    `- Visual Design: ${brief.visualDesign.trim() || 'To be confirmed'}`,
    `- Target Launch Date: ${brief.targetLaunchDate.trim() || 'To be confirmed'}`,
    `- Content Deadline: ${brief.contentDeadline.trim() || 'To be confirmed'}`,
    `- Hosting & Integrations: ${brief.hostingAndIntegrations.trim() || 'To be confirmed'}`,
    `- Definition of Done: ${brief.definitionOfDone.trim() || 'To be confirmed'}`,
  ];

  const tbcFields: string[] = [];
  if (isTbcValue(brief.visualDesign)) tbcFields.push('Visual Design');
  if (isTbcValue(brief.targetLaunchDate)) tbcFields.push('Target Launch Date');
  if (isTbcValue(brief.contentDeadline)) tbcFields.push('Content Deadline');
  if (isTbcValue(brief.hostingAndIntegrations)) tbcFields.push('Hosting & Integrations');
  if (isTbcValue(brief.definitionOfDone)) tbcFields.push('Definition of Done');

  if (tbcFields.length > 0) {
    lines.push('', `**Still To Be Confirmed:** ${tbcFields.join(', ')}`);
  }

  lines.push('', '## Deliverables Checklist');
  if (checklist.length === 0) {
    lines.push('- No deliverables listed yet.');
  } else {
    checklist.forEach((item) => {
      const box = item.done ? '[x]' : '[ ]';
      const suffix = item.tbc ? ' (TBC)' : '';
      lines.push(`- ${box} ${item.text.trim()}${suffix}`);
    });
  }

  lines.push('', '## Prioritised Client Questions');
  if (questions.length === 0) {
    lines.push('No open questions.');
  } else {
    questions.forEach((q, idx) => {
      const cat = q.category.trim() ? `[${q.category.trim()}] ` : '';
      lines.push(`${idx + 1}. ${cat}${q.text.trim()}`);
    });
  }

  return lines.join('\n');
}

export function formatClientQuestions(questions: ClientQuestion[], projectTitle?: string): string {
  const header = projectTitle?.trim()
    ? `Hi! Before we kick off ${projectTitle.trim()}, could you clarify a few quick details?`
    : 'Hi! Before we kick off the project, could you clarify a few quick details?';

  if (questions.length === 0) {
    return `${header}\n\nNo open questions at the moment.`;
  }

  const numbered = questions.map((q, idx) => `${idx + 1}. ${q.text.trim()}`);
  return [header, '', ...numbered, '', 'Thanks!'].join('\n');
}

export async function copyToClipboard(text: string): Promise<boolean> {
  if (navigator.clipboard && window.isSecureContext) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fall through to execCommand fallback
    }
  }

  try {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    textarea.style.pointerEvents = 'none';
    document.body.appendChild(textarea);
    textarea.focus();
    textarea.select();
    const succeeded = document.execCommand('copy');
    document.body.removeChild(textarea);
    return succeeded;
  } catch {
    return false;
  }
}
