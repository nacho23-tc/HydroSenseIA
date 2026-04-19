import { AI_API_URLS, OLLAMA_API_URLS, OLLAMA_MODEL, OLLAMA_TIMEOUT_MS } from "../constants/api";
import { CropProfile, Recommendation, SensorReading } from "../types";

interface OllamaResponse {
  message?: {
    content?: string;
  };
}

interface HydroSenseChatResponse {
  answer?: string;
  source?: string;
  mode?: "ollama" | "fallback";
}

export interface OllamaAnswer {
  text: string;
  source: string;
}

export async function askOllama(question: string, readings: SensorReading[], crop: CropProfile, recommendations: Recommendation[]): Promise<OllamaAnswer | null> {
  const context = buildHydroSensePrompt(readings, crop, recommendations);
  const proxyAnswer = await askHydroSenseProxy(question, context);
  if (proxyAnswer) {
    return proxyAnswer;
  }

  return askOllamaDirectly(question, context);
}

async function askHydroSenseProxy(question: string, context: string): Promise<OllamaAnswer | null> {
  for (const apiUrl of AI_API_URLS) {
    try {
      const response = await fetchWithTimeout(`${apiUrl}/ai/chat`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          question,
          context,
          model: OLLAMA_MODEL
        })
      });

      if (!response.ok) {
        continue;
      }

      const payload = (await response.json()) as HydroSenseChatResponse;
      if (payload.mode === "ollama" && payload.answer?.trim()) {
        return {
          text: payload.answer.trim(),
          source: payload.source || `Ollama local AI (${OLLAMA_MODEL})`
        };
      }
    } catch {
      // Try direct Ollama if the HydroSense API proxy is not available.
    }
  }

  return null;
}

async function askOllamaDirectly(question: string, systemPrompt: string): Promise<OllamaAnswer | null> {
  for (const apiUrl of OLLAMA_API_URLS) {
    try {
      const response = await fetchWithTimeout(`${apiUrl}/api/chat`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: OLLAMA_MODEL,
          stream: false,
          messages: [
            { role: "system", content: systemPrompt },
            { role: "user", content: question }
          ],
          options: {
            temperature: 0.35,
            num_predict: 180
          }
        })
      });

      if (!response.ok) {
        continue;
      }

      const payload = (await response.json()) as OllamaResponse;
      const content = payload.message?.content?.trim();
      if (content) {
        return {
          text: content,
          source: `Ollama local AI (${OLLAMA_MODEL})`
        };
      }
    } catch {
      // Try the next local endpoint before falling back to the built-in advisor.
    }
  }

  return null;
}

function buildHydroSensePrompt(readings: SensorReading[], crop: CropProfile, recommendations: Recommendation[]) {
  const sensorSummary = readings.map((reading) => `${reading.label}: ${reading.value}${reading.unit} (${reading.status})`).join("; ");
  const recommendationSummary = recommendations.map((item) => `${item.title}: ${item.action}`).join("; ");

  return [
    "You are HydroSense IA, an agronomic assistant for an educational hydroponic system.",
    "Answer in the same language as the user.",
    "Be concise, practical, and safe. Do not invent hardware readings beyond the provided context.",
    `Active crop: ${crop.name}, stage: ${crop.growthStage}.`,
    `Crop care tip: ${crop.careTip}.`,
    `Sensor readings: ${sensorSummary}.`,
    `Current recommendations: ${recommendationSummary || "No active recommendation."}`,
    "When suggesting actions, focus on water level, pH, EC, temperature, humidity, pump status, and plant health."
  ].join("\n");
}

async function fetchWithTimeout(url: string, options: RequestInit) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), OLLAMA_TIMEOUT_MS);

  try {
    return await fetch(url, { ...options, signal: controller.signal });
  } finally {
    clearTimeout(timeout);
  }
}
