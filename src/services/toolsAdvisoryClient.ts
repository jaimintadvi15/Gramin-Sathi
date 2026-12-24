import {
  buildToolsFallback,
  type ToolAdvisoryRequest,
  type ToolAdvisoryResponse,
} from '../../server/toolsPrompt.ts';

export async function fetchToolAdvisory(req: ToolAdvisoryRequest): Promise<ToolAdvisoryResponse> {
  const fallback = buildToolsFallback(req);
  try {
    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), 7000);
    const res = await fetch('/api/tools-advisory', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(req),
      signal: controller.signal,
    });
    window.clearTimeout(timer);
    if (!res.ok) return fallback;
    const data = (await res.json()) as ToolAdvisoryResponse;
    if (data && typeof data.headline === 'string' && Array.isArray(data.tips)) {
      return data;
    }
    return fallback;
  } catch {
    return fallback;
  }
}
