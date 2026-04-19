import { AIScanResult, PlantDiagnosis } from "../types";

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

const recommendations: Record<PlantDiagnosis, string> = {
  Healthy: "Leaf color and posture look strong. Keep the current nutrient mix and irrigation timing.",
  "Water stress detected": "Run a short irrigation cycle, verify reservoir level, and inspect roots for oxygenation.",
  "Needs attention": "Check pH and EC, remove damaged leaves, and repeat the scan after adjusting the nutrient solution."
};

export async function analyzePlantImage(imageUri: string): Promise<AIScanResult> {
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
    createdAt: "Just now"
  };
}
