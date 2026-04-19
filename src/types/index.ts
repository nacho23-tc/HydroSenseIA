export type UserRole = "Admin";

export interface User {
  id: string;
  name: string;
  role: UserRole;
  school: string;
}

export type SensorStatus = "normal" | "warning" | "critical";

export interface SensorReading {
  id: string;
  label: string;
  value: number | string;
  unit: string;
  status: SensorStatus;
  min?: number;
  max?: number;
  icon: string;
  updatedAt: string;
}

export interface HistoricalPoint {
  label: string;
  temperature: number;
  humidity: number;
  ph: number;
  waterLevel: number;
}

export type AlertSeverity = "info" | "warning" | "critical";

export interface AlertItem {
  id: string;
  title: string;
  severity: AlertSeverity;
  metric: string;
  message: string;
  suggestedAction: string;
  createdAt: string;
}

export type PlantDiagnosis = "Healthy" | "Water stress detected" | "Needs attention";

export interface AIScanResult {
  id: string;
  diagnosis: PlantDiagnosis;
  confidence: number;
  recommendation: string;
  agronomicRecommendation?: string;
  factors?: AIScanFactor[];
  imageUri?: string;
  analysisMode?: "backend" | "local";
  analysisSource?: string;
  createdAt: string;
}

export interface AIScanFactor {
  id: string;
  label: string;
  value: string;
  status: SensorStatus;
  confidence: number;
}

export interface IrrigationEvent {
  id: string;
  type: "Automatic cycle" | "Manual cycle" | "Pump toggle";
  status: "Completed" | "Running" | "Skipped";
  durationMinutes: number;
  waterUsedLiters: number;
  createdAt: string;
}

export interface IrrigationSchedule {
  id: string;
  label: string;
  time: string;
  durationMinutes: number;
  enabled: boolean;
}

export interface CropProfile {
  id: string;
  name: string;
  icon: string;
  growthStage: string;
  expectedHarvestDays: number;
  ranges: {
    airTemperature: { min: number; max: number; unit: string };
    humidity: { min: number; max: number; unit: string };
    waterTemperature: { min: number; max: number; unit: string };
    waterLevel: { min: number; max: number; unit: string };
    ph: { min: number; max: number; unit: string };
    ec: { min: number; max: number; unit: string };
  };
  careTip: string;
}

export interface Recommendation {
  id: string;
  title: string;
  severity: AlertSeverity;
  reason: string;
  action: string;
}

export type AppLanguage = "en" | "es";

export type DemoScenarioId = "stable" | "low-water" | "high-temperature" | "ph-imbalance" | "plant-stress";

export interface DemoScenario {
  id: DemoScenarioId;
  title: string;
  description: string;
  problem: string;
  action: string;
  result: string;
  icon: string;
  alert: AlertItem;
  readings: Partial<Record<string, number | string>>;
}

export interface DeviceState {
  apiHost: string;
  connected: boolean;
  controllerMode: "Mock" | "Real API";
  firmwareVersion: string;
  lastHeartbeat: string;
  signalStrength: number;
}

export interface MaintenanceTask {
  id: string;
  title: string;
  description: string;
  cadence: string;
  completed: boolean;
  priority: AlertSeverity;
}

export interface AuditLogItem {
  id: string;
  action: string;
  detail: string;
  createdAt: string;
}
