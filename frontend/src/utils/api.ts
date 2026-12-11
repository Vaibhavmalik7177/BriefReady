import { AnalysisResult } from '../types/brief';
import { runOfflineMockAnalysis } from './mockAnalyzer';

const TBC = 'To be confirmed';

function getBaseUrl(): string {
  return (
    import.meta.env.VITE_API_URL ?? (import.meta.env.DEV ? 'http://localhost:5000' : '')
  ).replace(/\/$/, '');
}

/** Fire-and-forget ping so a sleeping free-tier backend wakes up before the user clicks Analyse. */
export function warmUpBackend(): void {
  fetch(`${getBaseUrl()}/health`, { mode: 'no-cors' }).catch(() => {});
}

class NonRetryableError extends Error {}

const sleep = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms));

export interface AnalyzeResponse {
  result: AnalysisResult;
  usedFallback: boolean;
  notice?: string;
}

function normalizeAnalysis(data: Partial<AnalysisResult>): AnalysisResult {
  const title = data.brief?.title?.trim() || data.projectTitle?.trim() || 'Untitled Project Brief';

  return {
    projectTitle: title,
    items: Array.isArray(data.items) ? data.items : [],
    vagueTerms: Array.isArray(data.vagueTerms) ? data.vagueTerms : [],
    brief: {
      title,
      confirmedScope: data.brief?.confirmedScope?.trim() || TBC,
      visualDesign: data.brief?.visualDesign?.trim() || TBC,
      targetLaunchDate: data.brief?.targetLaunchDate?.trim() || TBC,
      contentDeadline: data.brief?.contentDeadline?.trim() || TBC,
      hostingAndIntegrations: data.brief?.hostingAndIntegrations?.trim() || TBC,
      definitionOfDone: data.brief?.definitionOfDone?.trim() || TBC,
    },
    checklist: Array.isArray(data.checklist) ? data.checklist : [],
    questions: Array.isArray(data.questions)
      ? data.questions.map((q, index) => ({
          ...q,
          priority: typeof q.priority === 'number' ? q.priority : index + 1,
        }))
      : [],
  };
}

export async function analyzeClientRequest(
  requestText: string,
  demoMode: boolean
): Promise<AnalyzeResponse> {
  const trimmed = requestText.trim();
  if (!trimmed) {
    throw new Error('Please paste a client message before running an analysis.');
  }

  if (demoMode) {
    // Allow the 800ms shimmer/laser-scan animation to complete cleanly
    await new Promise((resolve) => setTimeout(resolve, 820));
    return {
      result: normalizeAnalysis(runOfflineMockAnalysis(trimmed)),
      usedFallback: false,
    };
  }

  const baseUrl = getBaseUrl();
  const endpoint = `${baseUrl}/api/analyze`;

  const MAX_ATTEMPTS = 3;
  const TOTAL_BUDGET_MS = 100_000; // never keep the user waiting longer than this overall
  const startedAt = Date.now();
  let lastReason = '';

  for (let attempt = 1; attempt <= MAX_ATTEMPTS; attempt++) {
    const remaining = TOTAL_BUDGET_MS - (Date.now() - startedAt);
    if (attempt > 1 && remaining < 15_000) break;

    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), Math.min(90_000, remaining));

    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ requestText: trimmed }),
        signal: controller.signal,
      });
      window.clearTimeout(timeoutId);

      if (response.ok) {
        const payload = (await response.json()) as Partial<AnalysisResult>;
        if (!payload || typeof payload !== 'object' || !Array.isArray(payload.items)) {
          throw new NonRetryableError('The analysis API returned an unexpected response format.');
        }
        return { result: normalizeAnalysis(payload), usedFallback: false };
      }

      let serverMessage = '';
      try {
        const errBody = await response.json();
        serverMessage = errBody?.error || errBody?.message || '';
      } catch {
        // Ignore JSON parse failure on error body
      }

      if (response.status >= 400 && response.status < 500) {
        throw new NonRetryableError(
          serverMessage || `Request could not be analysed (HTTP ${response.status}). Please check your input.`
        );
      }

      // 5xx: temporary backend or model trouble — worth another try
      lastReason = `Analysis backend returned HTTP ${response.status}`;
    } catch (err) {
      window.clearTimeout(timeoutId);
      if (err instanceof NonRetryableError) throw err;

      const isReachabilityError =
        err instanceof TypeError || (err instanceof DOMException && err.name === 'AbortError');
      if (!isReachabilityError) {
        throw err instanceof Error
          ? err
          : new Error('Unable to analyse the request right now. Please try again.');
      }
      console.error(`Analyze request failed (attempt ${attempt}):`, endpoint, err);
      lastReason = `Backend API was unreachable (${endpoint})`;
    }

    if (attempt < MAX_ATTEMPTS) await sleep(attempt * 2500);
  }

  return {
    result: normalizeAnalysis(runOfflineMockAnalysis(trimmed)),
    usedFallback: true,
    notice: `${lastReason} after several tries — Demo Mode (Offline Mock) was enabled automatically so you can review and edit the brief.`,
  };
}
