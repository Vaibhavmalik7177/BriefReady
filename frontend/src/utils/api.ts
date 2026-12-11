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

  const controller = new AbortController();
  const timeoutId = window.setTimeout(() => controller.abort(), 90000);

  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ requestText: trimmed }),
      signal: controller.signal,
    });

    window.clearTimeout(timeoutId);

    if (!response.ok) {
      let serverMessage = '';
      try {
        const errBody = await response.json();
        serverMessage = errBody?.error || errBody?.message || '';
      } catch {
        // Ignore JSON parse failure on error body
      }

      if (response.status >= 400 && response.status < 500) {
        throw new Error(
          serverMessage || `Request could not be analysed (HTTP ${response.status}). Please check your input.`
        );
      }

      // 5xx backend failure — fall back smoothly to Demo Mode
      return {
        result: normalizeAnalysis(runOfflineMockAnalysis(trimmed)),
        usedFallback: true,
        notice: `Analysis backend returned HTTP ${response.status} — switched to Demo Mode (Offline Mock) automatically.`,
      };
    }

    const payload = (await response.json()) as Partial<AnalysisResult>;
    if (!payload || typeof payload !== 'object' || !Array.isArray(payload.items)) {
      throw new Error('The analysis API returned an unexpected response format.');
    }

    return {
      result: normalizeAnalysis(payload),
      usedFallback: false,
    };
  } catch (err) {
    window.clearTimeout(timeoutId);

    const isReachabilityError =
      err instanceof TypeError ||
      (err instanceof DOMException && err.name === 'AbortError');

    if (isReachabilityError) {
      console.error('Analyze request failed:', endpoint, err);
      return {
        result: normalizeAnalysis(runOfflineMockAnalysis(trimmed)),
        usedFallback: true,
        notice: `Backend API was unreachable (${endpoint}) — Demo Mode (Offline Mock) was enabled automatically so you can review and edit the brief.`,
      };
    }

    throw err instanceof Error
      ? err
      : new Error('Unable to analyse the request right now. Please try again.');
  }
}
