import { AIScanResult, AlertItem, HistoricalPoint, IrrigationEvent, IrrigationSchedule, SensorReading } from "../types";

const now = new Date().toISOString();

export const sensorReadings: SensorReading[] = [
  { id: "air-temp", label: "Air Temperature", value: 29.4, unit: "C", status: "warning", min: 18, max: 28, icon: "thermometer", updatedAt: now },
  { id: "humidity", label: "Humidity", value: 62, unit: "%", status: "normal", min: 45, max: 75, icon: "water-percent", updatedAt: now },
  { id: "water-temp", label: "Water Temperature", value: 22.1, unit: "C", status: "normal", min: 18, max: 24, icon: "coolant-temperature", updatedAt: now },
  { id: "water-level", label: "Water Level", value: 38, unit: "%", status: "critical", min: 45, max: 100, icon: "waves", updatedAt: now },
  { id: "ph", label: "pH", value: 6.8, unit: "", status: "warning", min: 5.5, max: 6.5, icon: "flask", updatedAt: now },
  { id: "ec", label: "EC", value: 1.7, unit: "mS/cm", status: "normal", min: 1.2, max: 2.2, icon: "flash", updatedAt: now },
  { id: "pump", label: "Pump Status", value: "Standby", unit: "", status: "normal", icon: "pump", updatedAt: now }
];

export const historicalReadings: HistoricalPoint[] = [
  { label: "08:00", temperature: 24, humidity: 58, ph: 6.1, waterLevel: 82 },
  { label: "10:00", temperature: 26, humidity: 60, ph: 6.2, waterLevel: 74 },
  { label: "12:00", temperature: 28, humidity: 63, ph: 6.4, waterLevel: 65 },
  { label: "14:00", temperature: 30, humidity: 61, ph: 6.7, waterLevel: 53 },
  { label: "16:00", temperature: 29, humidity: 62, ph: 6.8, waterLevel: 38 }
];

export const alerts: AlertItem[] = [
  { id: "alert-water", title: "Low water level", severity: "critical", metric: "Water Level", message: "Reservoir is below the safe operating level.", suggestedAction: "Refill the nutrient reservoir before the next irrigation cycle.", createdAt: "Today, 16:05" },
  { id: "alert-temp", title: "High temperature", severity: "warning", metric: "Air Temperature", message: "Air temperature is slightly above the ideal crop range.", suggestedAction: "Increase ventilation or move the system away from direct sun.", createdAt: "Today, 15:40" },
  { id: "alert-ph", title: "pH out of range", severity: "warning", metric: "pH", message: "Nutrient solution pH is trending alkaline.", suggestedAction: "Add pH down solution gradually and retest after 15 minutes.", createdAt: "Today, 15:25" },
  { id: "alert-plant", title: "Plant stress detected", severity: "info", metric: "AI Scan", message: "Leaf posture suggests early water stress.", suggestedAction: "Review irrigation timing and check root oxygenation.", createdAt: "Yesterday, 17:20" }
];

export const irrigationSchedules: IrrigationSchedule[] = [
  { id: "morning", label: "Morning nutrient pulse", time: "07:30", durationMinutes: 6, enabled: true },
  { id: "midday", label: "Midday cooling cycle", time: "13:00", durationMinutes: 4, enabled: true },
  { id: "evening", label: "Evening refresh", time: "18:30", durationMinutes: 5, enabled: false }
];

export const irrigationEvents: IrrigationEvent[] = [
  { id: "evt-1", type: "Automatic cycle", status: "Completed", durationMinutes: 6, waterUsedLiters: 2.4, createdAt: "Today, 07:36" },
  { id: "evt-2", type: "Manual cycle", status: "Completed", durationMinutes: 3, waterUsedLiters: 1.1, createdAt: "Yesterday, 18:42" },
  { id: "evt-3", type: "Automatic cycle", status: "Skipped", durationMinutes: 0, waterUsedLiters: 0, createdAt: "Yesterday, 13:00" },
  { id: "evt-4", type: "Pump toggle", status: "Completed", durationMinutes: 1, waterUsedLiters: 0.4, createdAt: "Apr 13, 11:14" }
];

export const scanResults: AIScanResult[] = [
  { id: "scan-1", diagnosis: "Water stress detected", confidence: 87, recommendation: "Leaves show mild droop. Confirm reservoir level and run a short irrigation cycle.", createdAt: "Today, 15:12" },
  { id: "scan-2", diagnosis: "Healthy", confidence: 92, recommendation: "Plant color and leaf structure look stable. Continue the current schedule.", createdAt: "Yesterday, 10:18" }
];
