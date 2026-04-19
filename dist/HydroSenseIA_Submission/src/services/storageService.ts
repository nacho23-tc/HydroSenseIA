import AsyncStorage from "@react-native-async-storage/async-storage";
import { AIScanResult, AlertItem, AppLanguage, AuditLogItem, DemoScenarioId, DeviceState, IrrigationEvent, MaintenanceTask, SensorReading, User } from "../types";

const STORAGE_KEYS = {
  user: "hydrosense:user",
  session: "hydrosense:session",
  preferences: "hydrosense:preferences"
};

export interface PersistedSession {
  activeCropId?: string;
  alerts: AlertItem[];
  demoIssueActive: boolean;
  irrigationEvents: IrrigationEvent[];
  plantScans: AIScanResult[];
  readings: SensorReading[];
  liveSimulationEnabled?: boolean;
  activeScenarioId?: DemoScenarioId;
  device?: DeviceState;
  language?: AppLanguage;
  maintenanceTasks?: MaintenanceTask[];
  auditLog?: AuditLogItem[];
}

export interface PersistedPreferences {
  metricUnits: boolean;
  notifications: boolean;
}

async function readJson<T>(key: string): Promise<T | null> {
  const value = await AsyncStorage.getItem(key);
  return value ? (JSON.parse(value) as T) : null;
}

async function writeJson<T>(key: string, value: T): Promise<void> {
  await AsyncStorage.setItem(key, JSON.stringify(value));
}

export function getStoredUser() {
  return readJson<User>(STORAGE_KEYS.user);
}

export function storeUser(user: User) {
  return writeJson(STORAGE_KEYS.user, user);
}

export function clearStoredUser() {
  return AsyncStorage.removeItem(STORAGE_KEYS.user);
}

export function getStoredSession() {
  return readJson<PersistedSession>(STORAGE_KEYS.session);
}

export function storeSession(session: PersistedSession) {
  return writeJson(STORAGE_KEYS.session, session);
}

export function getStoredPreferences() {
  return readJson<PersistedPreferences>(STORAGE_KEYS.preferences);
}

export function storePreferences(preferences: PersistedPreferences) {
  return writeJson(STORAGE_KEYS.preferences, preferences);
}
