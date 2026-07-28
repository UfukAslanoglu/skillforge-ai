/**
 * Thin client for Google Gemini's free API tier (no credit card required —
 * see https://aistudio.google.com/apikey). Used only by the AI Study
 * Planner. If VITE_GEMINI_API_KEY isn't set, isGeminiConfigured is false and
 * the planner silently falls back to the local rule-based generator, so the
 * app never depends on this to function.
 *
 * Note: this key is currently used directly from the browser because the
 * app isn't deployed behind a server yet. Once deployed (e.g. to Vercel),
 * move this call behind a serverless function so the key isn't shipped in
 * the client bundle.
 */

const GEMINI_API_KEY = import.meta.env.VITE_GEMINI_API_KEY as string | undefined;
// gemini-2.5-flash-lite was retired for new API projects in 2026; the
// current free-tier-eligible fast model is gemini-3.5-flash-lite.
const MODEL = "gemini-3.5-flash-lite";
const ENDPOINT = `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent`;

export const isGeminiConfigured = Boolean(GEMINI_API_KEY);

export interface GeminiPlanItem {
  title: string;
  reason: string;
  minutes: number;
}

export interface GeminiPlanResponse {
  headline: string;
  focusArea: string;
  habitNudge: string | null;
  items: GeminiPlanItem[];
}

const RESPONSE_SCHEMA = {
  type: "OBJECT",
  properties: {
    headline: { type: "STRING" },
    focusArea: { type: "STRING" },
    habitNudge: { type: "STRING", nullable: true },
    items: {
      type: "ARRAY",
      items: {
        type: "OBJECT",
        properties: {
          title: { type: "STRING" },
          reason: { type: "STRING" },
          minutes: { type: "INTEGER" },
        },
        required: ["title", "reason", "minutes"],
      },
    },
  },
  required: ["headline", "focusArea", "items"],
};

/**
 * Sends a plain-text summary of the user's own data to Gemini and asks it
 * to return a structured weekly study plan. Returns null on any failure
 * (network error, quota exceeded, malformed response) so callers can
 * transparently fall back to the local generator.
 */
export async function callGeminiForStudyPlan(prompt: string): Promise<GeminiPlanResponse | null> {
  if (!GEMINI_API_KEY) return null;

  try {
    const res = await fetch(ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-goog-api-key": GEMINI_API_KEY },
      body: JSON.stringify({
        contents: [{ role: "user", parts: [{ text: prompt }] }],
        // Note: temperature/top_p/top_k are deprecated on Gemini 3.x models
        // and the API rejects requests that include them — don't add them
        // back without checking the current docs.
        generationConfig: {
          responseMimeType: "application/json",
          responseSchema: RESPONSE_SCHEMA,
        },
      }),
    });

    if (!res.ok) {
      const body = await res.text().catch(() => "<no body>");
      // eslint-disable-next-line no-console
      console.error(`Gemini API error ${res.status} ${res.statusText}:`, body);
      return null;
    }

    const data = await res.json();
    const text: string | undefined = data?.candidates?.[0]?.content?.parts?.[0]?.text;
    if (!text) {
      // eslint-disable-next-line no-console
      console.error("Gemini API: no text in response", data);
      return null;
    }

    const parsed = JSON.parse(text) as GeminiPlanResponse;
    if (!Array.isArray(parsed.items) || parsed.items.length === 0) {
      // eslint-disable-next-line no-console
      console.error("Gemini API: malformed plan shape", parsed);
      return null;
    }
    return parsed;
  } catch (err) {
    // eslint-disable-next-line no-console
    console.error("Gemini API: request failed", err);
    return null;
  }
}
