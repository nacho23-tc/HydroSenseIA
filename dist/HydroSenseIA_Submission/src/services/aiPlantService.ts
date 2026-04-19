import { AIScanResult, PlantDiagnosis } from "../types";
import { AI_API_TIMEOUT_MS, AI_API_URLS } from "../constants/api";

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

const recommendations: Record<PlantDiagnosis, string> = {
  Healthy: "Leaf color and posture look strong. Keep the current nutrient mix and irrigation timing.",
  "Water stress detected": "Run a short irrigation cycle, verify reservoir level, and inspect roots for oxygenation.",
  "Needs attention": "Check pH and EC, remove damaged leaves, and repeat the scan after adjusting the nutrient solution."
};

export async function analyzePlantImage(imageUri: string): Promise<AIScanResult> {
  const backendResult = await analyzeWithBackend(imageUri);
  if (backendResult) {
    return backendResult;
  }

  return analyzeWithLocalModel(imageUri);
}

async function analyzeWithBackend(imageUri: string): Promise<AIScanResult | null> {
  for (const apiUrl of AI_API_URLS) {
    try {
      const body = await createPlantImageFormData(imageUri);
      const response = await fetchWithTimeout(`${apiUrl}/ai/analyze-plant`, {
        method: "POST",
        body
      });

      if (!response.ok) {
        continue;
      }

      const payload = (await response.json()) as AIBackendResponse;
      return mapBackendResult(payload, imageUri, apiUrl);
    } catch {
      // Try the next URL, then fall back to local inference if none respond.
    }
  }

  return null;
}

async function analyzeWithLocalModel(imageUri: string): Promise<AIScanResult> {
  await wait(1600);

  // Deterministic demo logic keeps pitch recordings consistent while still feeling dynamic.
  const bucket = imageUri.length % 3;
  const diagnosis: PlantDiagnosis = bucket === 0 ? "Healthy" : bucket === 1 ? "Water stress detected" : "Needs attention";

  return {
    id: `scan-${Date.now()}`,
    diagnosis,
    confidence: diagnosis === "Healthy" ? 94 : diagnosis === "Water stress detected" ? 86 : 78,
    recommendation: recommendations[diagnosis],
    agronomicRecommendation:
      diagnosis === "Healthy"
        ? "Maintain nutrient balance and capture another scan in 5 to 7 days."
        : diagnosis === "Water stress detected"
          ? "Prioritize reservoir refill, verify pump flow, and keep roots oxygenated before extending irrigation duration."
          : "Check pH, EC, leaf surface, and root color. Isolate damaged leaves and repeat analysis after corrective action.",
    factors: [
      {
        id: "leaf-color",
        label: "Leaf color",
        value: diagnosis === "Healthy" ? "Uniform green" : diagnosis === "Water stress detected" ? "Slight dullness" : "Irregular tone",
        status: diagnosis === "Healthy" ? "normal" : "warning",
        confidence: diagnosis === "Healthy" ? 93 : 82
      },
      {
        id: "turgor",
        label: "Turgor",
        value: diagnosis === "Healthy" ? "Firm posture" : "Mild droop",
        status: diagnosis === "Healthy" ? "normal" : "warning",
        confidence: diagnosis === "Healthy" ? 91 : 84
      },
      {
        id: "spots",
        label: "Spots",
        value: diagnosis === "Needs attention" ? "Visible marks" : "No severe spotting",
        status: diagnosis === "Needs attention" ? "warning" : "normal",
        confidence: diagnosis === "Needs attention" ? 76 : 88
      },
      {
        id: "water-stress",
        label: "Water stress probability",
        value: diagnosis === "Water stress detected" ? "Elevated" : diagnosis === "Needs attention" ? "Moderate" : "Low",
        status: diagnosis === "Healthy" ? "normal" : "warning",
        confidence: diagnosis === "Water stress detected" ? 86 : diagnosis === "Needs attention" ? 74 : 90
      }
    ],
    imageUri,
    analysisMode: "local",
    analysisSource: "On-device simulation model",
    createdAt: "Just now"
  };
}

async function createPlantImageFormData(imageUri: string) {
  const extension = imageUri.split(".").pop()?.toLowerCase();
  const mimeType = extension === "png" ? "image/png" : "image/jpeg";
  const formData = new FormData();

  if (imageUri.startsWith("blob:") || imageUri.startsWith("data:") || imageUri.startsWith("http")) {
    const imageResponse = await fetch(imageUri);
    const imageBlob = await imageResponse.blob();
    formData.append("file", imageBlob, `hydrosense-plant-scan.${extension || "jpg"}`);
    return formData;
  }

  formData.append("file", {
    uri: imageUri,
    name: `hydrosense-plant-scan.${extension || "jpg"}`,
    type: mimeType
  } as unknown as Blob);

  return formData;
}

async function fetchWithTimeout(url: string, options: RequestInit) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), AI_API_TIMEOUT_MS);

  try {
    return await fetch(url, { ...options, signal: controller.signal });
  } finally {
    clearTimeout(timeout);
  }
}

function mapBackendResult(payload: AIBackendResponse, imageUri: string, apiUrl: string): AIScanResult {
  const diagnosis = normalizeDiagnosis(payload.diagnosis);
  const confidence = payload.confidence <= 1 ? Math.round(payload.confidence * 100) : Math.round(payload.confidence);

  return {
    id: `scan-${Date.now()}`,
    diagnosis,
    confidence,
    recommendation: payload.recommendation || recommendations[diagnosis],
    agronomicRecommendation: agronomicRecommendationFor(diagnosis, payload.mode),
    factors: [
      {
        id: "leaf-color",
        label: "Leaf color",
        value: payload.signals?.leafColor ?? "Analyzed by API",
        status: diagnosis === "Healthy" ? "normal" : "warning",
        confidence: Math.max(70, Math.min(96, confidence - 2))
      },
      {
        id: "turgor",
        label: "Turgor",
        value: payload.signals?.turgor ?? "Analyzed by API",
        status: diagnosis === "Healthy" ? "normal" : "warning",
        confidence: Math.max(70, Math.min(95, confidence - 4))
      },
      {
        id: "spots",
        label: "Spots",
        value: payload.signals?.spots ?? "Analyzed by API",
        status: diagnosis === "Needs attention" ? "warning" : "normal",
        confidence: Math.max(68, Math.min(93, confidence - 7))
      },
      {
        id: "water-stress",
        label: "Water stress probability",
        value: formatWaterStress(payload.signals?.waterStressProbability, diagnosis),
        status: diagnosis === "Healthy" ? "normal" : "warning",
        confidence: Math.max(70, Math.min(96, confidence))
      }
    ],
    imageUri,
    analysisMode: "backend",
    analysisSource: payload.mode === "model" ? `AI model API (${apiUrl})` : `AI API fallback (${apiUrl})`,
    createdAt: "Just now"
  };
}

function normalizeDiagnosis(value: string): PlantDiagnosis {
  if (value === "Healthy" || value === "Water stress detected" || value === "Needs attention") {
    return value;
  }

  return "Needs attention";
}

function agronomicRecommendationFor(diagnosis: PlantDiagnosis, mode?: string) {
  const prefix = mode === "model" ? "Model inference completed." : "API analysis completed with current service mode.";

  if (diagnosis === "Healthy") {
    return `${prefix} Maintain nutrient balance and capture another scan in 5 to 7 days.`;
  }

  if (diagnosis === "Water stress detected") {
    return `${prefix} Refill reservoir if needed, verify pump flow, and keep roots oxygenated before extending irrigation duration.`;
  }

  return `${prefix} Check pH, EC, leaf surface, and root color. Repeat analysis after corrective action.`;
}

function formatWaterStress(probability: number | undefined, diagnosis: PlantDiagnosis) {
  if (typeof probability === "number") {
    return `${Math.round(probability * 100)}%`;
  }

  return diagnosis === "Healthy" ? "Low" : diagnosis === "Water stress detected" ? "Elevated" : "Moderate";
}

interface AIBackendResponse {
  diagnosis: string;
  confidence: number;
  recommendation?: string;
  mode?: "model" | "fallback" | "ml-dependencies-missing";
  signals?: {
    leafColor?: string;
    turgor?: string;
    spots?: string;
    waterStressProbability?: number;
  };
}
