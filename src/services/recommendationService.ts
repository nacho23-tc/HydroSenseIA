import { AIScanResult, AlertSeverity, CropProfile, Recommendation, SensorReading } from "../types";

function numberValue(reading: SensorReading | undefined) {
  return typeof reading?.value === "number" ? reading.value : Number(reading?.value ?? 0);
}

function severityFor(reading: SensorReading | undefined): AlertSeverity {
  if (reading?.status === "critical") {
    return "critical";
  }
  if (reading?.status === "warning") {
    return "warning";
  }
  return "info";
}

export function buildRecommendations(readings: SensorReading[], crop: CropProfile, latestScan?: AIScanResult): Recommendation[] {
  const waterLevel = readings.find((reading) => reading.id === "water-level");
  const airTemperature = readings.find((reading) => reading.id === "air-temp");
  const ph = readings.find((reading) => reading.id === "ph");
  const humidity = readings.find((reading) => reading.id === "humidity");
  const recommendations: Recommendation[] = [];

  if (numberValue(waterLevel) < crop.ranges.waterLevel.min) {
    recommendations.push({
      id: "rec-water",
      title: "Refill reservoir before the next cycle",
      severity: severityFor(waterLevel),
      reason: `${crop.name} needs at least ${crop.ranges.waterLevel.min}% reservoir level for stable irrigation.`,
      action: "Refill the tank, inspect the inlet filter, and run a short manual cycle."
    });
  }

  if (numberValue(airTemperature) > crop.ranges.airTemperature.max) {
    recommendations.push({
      id: "rec-temp",
      title: "Reduce canopy temperature",
      severity: severityFor(airTemperature),
      reason: `Current air temperature is above the ${crop.name} target range.`,
      action: "Increase ventilation, add shade, or move the system away from direct sun."
    });
  }

  if (numberValue(ph) < crop.ranges.ph.min || numberValue(ph) > crop.ranges.ph.max) {
    recommendations.push({
      id: "rec-ph",
      title: "Correct nutrient solution pH",
      severity: severityFor(ph),
      reason: `${crop.name} target pH is ${crop.ranges.ph.min}-${crop.ranges.ph.max}.`,
      action: "Adjust pH gradually, circulate for 15 minutes, then measure again."
    });
  }

  if (numberValue(humidity) < crop.ranges.humidity.min && numberValue(airTemperature) > crop.ranges.airTemperature.max) {
    recommendations.push({
      id: "rec-stress",
      title: "Water stress risk is increasing",
      severity: "warning",
      reason: "High temperature combined with low humidity can accelerate transpiration.",
      action: "Run a shorter but more frequent irrigation schedule until conditions stabilize."
    });
  }

  if (latestScan && latestScan.diagnosis !== "Healthy") {
    recommendations.push({
      id: "rec-scan",
      title: "Follow up on AI plant scan",
      severity: latestScan.diagnosis === "Needs attention" ? "warning" : "info",
      reason: `${latestScan.diagnosis} was detected with ${latestScan.confidence}% confidence.`,
      action: latestScan.recommendation
    });
  }

  if (!recommendations.length) {
    recommendations.push({
      id: "rec-stable",
      title: "System is operating inside the crop plan",
      severity: "info",
      reason: `${crop.name} readings are currently within the expected classroom demo range.`,
      action: "Continue monitoring and capture a weekly plant scan for the project report."
    });
  }

  return recommendations;
}
