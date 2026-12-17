import { jsPDF } from 'jspdf';
import { AnalysisResult } from '../types/brief';
import { isTbcValue } from './formatters';

function toFileSlug(title: string): string {
  const cleaned = title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
  return cleaned || 'project-brief';
}

export function formatMarkdownBrief(analysis: AnalysisResult): string {
  const { brief, checklist, questions, items } = analysis;
  const title = brief.title.trim() || analysis.projectTitle || 'Project Brief';
  const version = analysis.version ?? 1;
  const projectType = analysis.projectType ?? 'Website';

  const lines: string[] = [
    `# ${title}`,
    '',
    `**Project Type:** ${projectType} · **Version:** v${version}`,
    '',
    '## Confirmed Scope',
    brief.confirmedScope.trim() || 'To be confirmed',
    '',
    '## Project Details',
    `- **Visual Design:** ${brief.visualDesign.trim() || 'To be confirmed'}`,
    `- **Target Launch Date:** ${brief.targetLaunchDate.trim() || 'To be confirmed'}`,
    `- **Content Deadline:** ${brief.contentDeadline.trim() || 'To be confirmed'}`,
    `- **Hosting & Integrations:** ${brief.hostingAndIntegrations.trim() || 'To be confirmed'}`,
    `- **Definition of Done:** ${brief.definitionOfDone.trim() || 'To be confirmed'}`,
  ];

  const tbcFields: string[] = [];
  if (isTbcValue(brief.visualDesign)) tbcFields.push('Visual Design');
  if (isTbcValue(brief.targetLaunchDate)) tbcFields.push('Target Launch Date');
  if (isTbcValue(brief.contentDeadline)) tbcFields.push('Content Deadline');
  if (isTbcValue(brief.hostingAndIntegrations)) tbcFields.push('Hosting & Integrations');
  if (isTbcValue(brief.definitionOfDone)) tbcFields.push('Definition of Done');

  if (tbcFields.length > 0) {
    lines.push('', `> **Still To Be Confirmed:** ${tbcFields.join(', ')}`);
  }

  const conflicts = items.filter((it) => Boolean(it.contradiction));
  if (conflicts.length > 0) {
    lines.push('', '## Detected Contradictions & Shifts');
    conflicts.forEach((item, idx) => {
      const c = item.contradiction!;
      lines.push(
        `### ${idx + 1}. ${c.conflictType} (${item.category})`,
        `- **Summary:** ${item.point}`,
        `- **Earlier Quote:** "${c.earlierQuote}"`,
        `- **Conflicting / Later Quote:** "${c.latestQuote}"`,
        ''
      );
    });
  }

  lines.push('', '## Deliverables Checklist');
  if (checklist.length === 0) {
    lines.push('- No deliverables listed yet.');
  } else {
    checklist.forEach((item) => {
      const box = item.done ? '[x]' : '[ ]';
      const suffix = item.tbc ? ' *(TBC)*' : '';
      lines.push(`- ${box} ${item.text.trim()}${suffix}`);
    });
  }

  lines.push('', '## Prioritised Client Questions');
  if (questions.length === 0) {
    lines.push('- No open questions.');
  } else {
    questions.forEach((q, idx) => {
      const cat = q.category.trim() ? `**[${q.category.trim()}]** ` : '';
      lines.push(`${idx + 1}. ${cat}${q.text.trim()}`);
    });
  }

  lines.push('', '## Quote-Backed Requirement Signals');
  (['Confirmed', 'Unclear', 'Missing'] as const).forEach((label) => {
    const group = items.filter((i) => i.label === label);
    if (group.length === 0) return;
    lines.push('', `### ${label} (${group.length})`);
    group.forEach((it) => {
      const quotePart = it.quote ? ` — *"${it.quote}"*` : '';
      const reasonPart = it.reason ? ` (${it.reason})` : '';
      lines.push(`- **[${it.category}]** ${it.point}${quotePart}${reasonPart}`);
    });
  });

  if (analysis.changeLog && analysis.changeLog.length > 0) {
    lines.push('', '## Version Change Log');
    analysis.changeLog.forEach((entry) => {
      lines.push('', `### v${entry.version} (${new Date(entry.timestamp).toLocaleString()})`);
      if (entry.changes.length === 0) {
        lines.push('- Reconciled reply with no structural brief changes.');
      } else {
        entry.changes.forEach((ch) => {
          lines.push(
            `- **${ch.section} · ${ch.target}:** ${ch.previousValue} → ${ch.newValue}${
              ch.quote ? ` ("${ch.quote}")` : ''
            }`
          );
        });
      }
    });
  }

  return lines.join('\n');
}

export function downloadMarkdownBrief(analysis: AnalysisResult): string {
  const title = analysis.brief.title.trim() || analysis.projectTitle || 'Project Brief';
  const version = analysis.version ?? 1;
  const filename = `${toFileSlug(title)}-v${version}.md`;
  const markdown = formatMarkdownBrief(analysis);

  const blob = new Blob([markdown], { type: 'text/markdown;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
  return filename;
}

export function downloadPdfBrief(analysis: AnalysisResult): string {
  const { brief, checklist, questions, items } = analysis;
  const title = brief.title.trim() || analysis.projectTitle || 'Project Brief';
  const version = analysis.version ?? 1;
  const projectType = analysis.projectType ?? 'Website';
  const filename = `${toFileSlug(title)}-v${version}.pdf`;

  const doc = new jsPDF({ unit: 'pt', format: 'a4' });
  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const margin = 46;
  const contentWidth = pageWidth - margin * 2;
  let y = 52;

  const ensureSpace = (needed: number) => {
    if (y + needed > pageHeight - 48) {
      doc.addPage();
      y = 48;
    }
  };

  const writeWrapped = (
    text: string,
    opts: {
      fontSize?: number;
      bold?: boolean;
      color?: [number, number, number];
      indent?: number;
      lineHeight?: number;
      gapAfter?: number;
    } = {}
  ) => {
    const {
      fontSize = 10,
      bold = false,
      color = [30, 41, 59],
      indent = 0,
      lineHeight = 14,
      gapAfter = 6,
    } = opts;
    doc.setFont('helvetica', bold ? 'bold' : 'normal');
    doc.setFontSize(fontSize);
    doc.setTextColor(color[0], color[1], color[2]);
    const lines = doc.splitTextToSize(text, contentWidth - indent);
    ensureSpace(lines.length * lineHeight + gapAfter);
    lines.forEach((line: string) => {
      doc.text(line, margin + indent, y);
      y += lineHeight;
    });
    y += gapAfter;
  };

  const writeSectionHeader = (label: string) => {
    ensureSpace(32);
    y += 6;
    doc.setDrawColor(226, 232, 240);
    doc.line(margin, y, pageWidth - margin, y);
    y += 16;
    writeWrapped(label.toUpperCase(), {
      fontSize: 9.5,
      bold: true,
      color: [79, 70, 229],
      lineHeight: 13,
      gapAfter: 6,
    });
  };

  // Top Header Band
  doc.setFillColor(15, 23, 42);
  doc.roundedRect(margin, y - 24, contentWidth, 66, 8, 8, 'F');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(16);
  doc.setTextColor(255, 255, 255);
  doc.text(doc.splitTextToSize(title, contentWidth - 28)[0] || title, margin + 16, y);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.setTextColor(199, 210, 254);
  doc.text(
    `BriefReady Project Brief  |  Type: ${projectType}  |  Version: v${version}  |  ${new Date().toLocaleDateString()}`,
    margin + 16,
    y + 22
  );
  y += 64;

  // Confirmed Scope
  writeSectionHeader('Confirmed Scope');
  writeWrapped(brief.confirmedScope.trim() || 'To be confirmed', {
    fontSize: 10.5,
    color: [15, 23, 42],
    lineHeight: 15,
    gapAfter: 8,
  });

  // Project Details
  writeSectionHeader('Project Details');
  const detailRows: Array<[string, string]> = [
    ['Visual Design', brief.visualDesign],
    ['Target Launch Date', brief.targetLaunchDate],
    ['Content Deadline', brief.contentDeadline],
    ['Hosting & Integrations', brief.hostingAndIntegrations],
    ['Definition of Done', brief.definitionOfDone],
  ];
  detailRows.forEach(([label, rawVal]) => {
    const val = rawVal.trim() || 'To be confirmed';
    const tbc = isTbcValue(val);
    writeWrapped(`${label}: ${val}`, {
      fontSize: 10,
      bold: false,
      color: tbc ? [180, 83, 9] : [30, 41, 59],
      lineHeight: 14,
      gapAfter: 4,
    });
  });

  // Contradictions
  const conflicts = items.filter((it) => Boolean(it.contradiction));
  if (conflicts.length > 0) {
    writeSectionHeader('Detected Contradictions & Thread Shifts');
    conflicts.forEach((item, idx) => {
      const c = item.contradiction!;
      writeWrapped(`${idx + 1}. [${c.conflictType}] ${item.point}`, {
        fontSize: 10,
        bold: true,
        color: [180, 83, 9],
        gapAfter: 3,
      });
      writeWrapped(`Earlier quote: "${c.earlierQuote}"`, {
        fontSize: 9.5,
        indent: 12,
        color: [71, 85, 105],
        gapAfter: 2,
      });
      writeWrapped(`Later / conflicting quote: "${c.latestQuote}"`, {
        fontSize: 9.5,
        indent: 12,
        color: [185, 28, 28],
        gapAfter: 6,
      });
    });
  }

  // Deliverables Checklist
  writeSectionHeader(`Deliverables Checklist (${checklist.length})`);
  if (checklist.length === 0) {
    writeWrapped('No deliverables listed.', { color: [100, 116, 139] });
  } else {
    checklist.forEach((item) => {
      const mark = item.done ? '[x]' : '[ ]';
      const suffix = item.tbc ? ' (TBC)' : '';
      writeWrapped(`${mark} ${item.text.trim()}${suffix}`, {
        fontSize: 10,
        color: item.tbc ? [146, 64, 14] : [30, 41, 59],
        indent: 6,
        gapAfter: 4,
      });
    });
  }

  // Prioritised Client Questions
  writeSectionHeader(`Prioritised Client Questions (${questions.length})`);
  if (questions.length === 0) {
    writeWrapped('No open questions.', { color: [100, 116, 139] });
  } else {
    questions.forEach((q, idx) => {
      writeWrapped(`${idx + 1}. [${q.category}] ${q.text.trim()}`, {
        fontSize: 10,
        indent: 6,
        gapAfter: 5,
      });
    });
  }

  // Requirement Signals Summary
  writeSectionHeader(`Quote-Backed Requirement Signals (${items.length})`);
  items.forEach((it) => {
    const color: [number, number, number] =
      it.label === 'Confirmed'
        ? [5, 150, 105]
        : it.label === 'Unclear'
          ? [180, 83, 9]
          : [190, 18, 60];
    const quoteSuffix = it.quote ? ` — "${it.quote}"` : '';
    writeWrapped(`[${it.label.toUpperCase()}] ${it.category}: ${it.point}${quoteSuffix}`, {
      fontSize: 9.5,
      color,
      indent: 4,
      lineHeight: 13,
      gapAfter: 4,
    });
  });

  // Change Log
  if (analysis.changeLog && analysis.changeLog.length > 0) {
    writeSectionHeader('Version Change Log');
    analysis.changeLog.forEach((entry) => {
      writeWrapped(`Version v${entry.version} — ${new Date(entry.timestamp).toLocaleString()}`, {
        fontSize: 10,
        bold: true,
        color: [79, 70, 229],
        gapAfter: 3,
      });
      entry.changes.forEach((ch) => {
        writeWrapped(
          `• ${ch.section} (${ch.target}): ${ch.previousValue} -> ${ch.newValue}`,
          {
            fontSize: 9.5,
            indent: 10,
            color: [51, 65, 85],
            gapAfter: 3,
          }
        );
      });
    });
  }

  doc.save(filename);
  return filename;
}
