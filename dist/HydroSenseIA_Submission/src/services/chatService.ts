import { CropProfile, Recommendation, SensorReading } from "../types";
import { askOllama } from "./ollamaService";

function getReading(readings: SensorReading[], id: string) {
  return readings.find((reading) => reading.id === id);
}

export interface ChatAnswer {
  text: string;
  source: "Ollama local AI" | "HydroSense recommendation engine";
}

export async function answerHydroSenseQuestion(question: string, readings: SensorReading[], crop: CropProfile, recommendations: Recommendation[]): Promise<ChatAnswer> {
  const ollamaAnswer = await askOllama(question, readings, crop, recommendations);
  if (ollamaAnswer) {
    return {
      text: ollamaAnswer.text,
      source: "Ollama local AI"
    };
  }

  return {
    text: answerWithLocalEngine(question, readings, crop, recommendations),
    source: "HydroSense recommendation engine"
  };
}

function answerWithLocalEngine(question: string, readings: SensorReading[], crop: CropProfile, recommendations: Recommendation[]) {
  const normalized = question.toLowerCase();
  const water = getReading(readings, "water-level");
  const ph = getReading(readings, "ph");
  const temp = getReading(readings, "air-temp");
  const humidity = getReading(readings, "humidity");
  const topRecommendation = recommendations[0];

  if (normalized.includes("agua") || normalized.includes("water") || normalized.includes("riego")) {
    return `Nivel de agua actual: ${water?.value}${water?.unit}. Para ${crop.name}, el mínimo recomendado es ${crop.ranges.waterLevel.min}${crop.ranges.waterLevel.unit}. ${topRecommendation?.action ?? "Mantén el sistema monitoreado antes del siguiente ciclo."}`;
  }

  if (normalized.includes("ph")) {
    return `El pH actual es ${ph?.value}. El rango ideal para ${crop.name} es ${crop.ranges.ph.min}-${crop.ranges.ph.max}. Si está fuera de rango, ajusta lentamente, circula 15 minutos y vuelve a medir.`;
  }

  if (normalized.includes("temperatura") || normalized.includes("temperature") || normalized.includes("calor")) {
    return `Temperatura actual: ${temp?.value}${temp?.unit}. Para ${crop.name}, el rango sugerido es ${crop.ranges.airTemperature.min}-${crop.ranges.airTemperature.max}${crop.ranges.airTemperature.unit}. Humedad actual: ${humidity?.value}${humidity?.unit}.`;
  }

  if (normalized.includes("recomend") || normalized.includes("hacer") || normalized.includes("accion") || normalized.includes("action")) {
    return `Recomendación principal: ${topRecommendation?.title}. Acción sugerida: ${topRecommendation?.action}`;
  }

  if (normalized.includes("cultivo") || normalized.includes("planta") || normalized.includes("crop")) {
    return `${crop.name} está en etapa "${crop.growthStage}". Consejo: ${crop.careTip}`;
  }

  return `Analicé sensores, cultivo activo y recomendaciones. Estado clave: agua ${water?.value}${water?.unit}, pH ${ph?.value}, temperatura ${temp?.value}${temp?.unit}. Siguiente acción recomendada: ${topRecommendation?.action}`;
}
