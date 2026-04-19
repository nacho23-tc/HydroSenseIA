import { createContext, ReactNode, useContext, useEffect, useMemo, useState } from "react";
import { cropProfiles } from "../data/cropProfiles";
import { demoScenarios } from "../data/demoScenarios";
import { initialMaintenanceTasks } from "../data/maintenanceTasks";
import { alerts as initialAlerts, irrigationEvents, scanResults, sensorReadings } from "../data/mockData";
import { buildRecommendations } from "../services/recommendationService";
import { getStoredSession, storeSession } from "../services/storageService";
import {
  AIScanResult,
  AlertItem,
  AppLanguage,
  AuditLogItem,
  CropProfile,
  DemoScenario,
  DemoScenarioId,
  DeviceState,
  IrrigationEvent,
  MaintenanceTask,
  Recommendation,
  SensorReading
} from "../types";

interface HydroSenseState {
  alerts: AlertItem[];
  auditLog: AuditLogItem[];
  irrigationEvents: IrrigationEvent[];
  plantScans: AIScanResult[];
  recommendations: Recommendation[];
  readings: SensorReading[];
  activeCrop: CropProfile;
  activeCropId: string;
  activeScenario: DemoScenario;
  activeScenarioId: DemoScenarioId;
  device: DeviceState;
  demoIssueActive: boolean;
  language: AppLanguage;
  liveSimulationEnabled: boolean;
  maintenanceTasks: MaintenanceTask[];
  sessionHydrated: boolean;
  addIrrigationEvent: (event: IrrigationEvent) => void;
  addPlantScan: (scan: AIScanResult) => void;
  applyScenario: (scenarioId: DemoScenarioId) => void;
  setActiveCropId: (cropId: string) => void;
  setLanguage: (language: AppLanguage) => void;
  setLiveSimulationEnabled: (enabled: boolean) => void;
  testDeviceConnection: () => Promise<void>;
  toggleMaintenanceTask: (taskId: string) => void;
  addAuditLog: (action: string, detail: string) => void;
  simulateIssue: () => void;
  stabilizeSystem: () => void;
}

const HydroSenseContext = createContext<HydroSenseState | undefined>(undefined);

const normalReadings: SensorReading[] = sensorReadings.map((reading) => ({ ...reading }));

const stableReadings: SensorReading[] = sensorReadings.map((reading) => {
  if (reading.id === "air-temp") {
    return { ...reading, value: 25.6, status: "normal" };
  }
  if (reading.id === "water-level") {
    return { ...reading, value: 76, status: "normal" };
  }
  if (reading.id === "ph") {
    return { ...reading, value: 6.1, status: "normal" };
  }
  return { ...reading, status: "normal" };
});

const demoAlerts: AlertItem[] = [
  {
    id: "demo-low-water",
    title: "Demo: Reservoir dropping fast",
    severity: "critical",
    metric: "Water Level",
    message: "The simulated reservoir is below the classroom safety threshold.",
    suggestedAction: "Refill the tank and start a short manual irrigation cycle.",
    createdAt: "Just now"
  },
  {
    id: "demo-heat",
    title: "Demo: Heat stress risk",
    severity: "warning",
    metric: "Air Temperature",
    message: "The simulated canopy temperature is rising above the ideal range.",
    suggestedAction: "Increase ventilation and delay the next nutrient pulse by 10 minutes.",
    createdAt: "Just now"
  }
];

const initialDevice: DeviceState = {
  apiHost: "http://192.168.1.80:3000",
  connected: true,
  controllerMode: "Mock",
  firmwareVersion: "HydroController 0.9.2",
  lastHeartbeat: "Just now",
  signalStrength: 92
};

export function HydroSenseProvider({ children }: { children: ReactNode }) {
  const [activeCropId, setActiveCropId] = useState(cropProfiles[0].id);
  const [activeScenarioId, setActiveScenarioId] = useState<DemoScenarioId>("low-water");
  const [device, setDevice] = useState<DeviceState>(initialDevice);
  const [language, setLanguage] = useState<AppLanguage>("en");
  const [maintenanceTasks, setMaintenanceTasks] = useState<MaintenanceTask[]>(initialMaintenanceTasks);
  const [readings, setReadings] = useState<SensorReading[]>(normalReadings);
  const [alerts, setAlerts] = useState<AlertItem[]>(initialAlerts);
  const [auditLog, setAuditLog] = useState<AuditLogItem[]>([]);
  const [events, setEvents] = useState<IrrigationEvent[]>(irrigationEvents);
  const [scans, setScans] = useState<AIScanResult[]>(scanResults);
  const [demoIssueActive, setDemoIssueActive] = useState(true);
  const [liveSimulationEnabled, setLiveSimulationEnabled] = useState(true);
  const [sessionHydrated, setSessionHydrated] = useState(false);

  useEffect(() => {
    getStoredSession()
      .then((session) => {
        if (!session) {
          return;
        }

        setActiveCropId(session.activeCropId ?? cropProfiles[0].id);
        setActiveScenarioId(session.activeScenarioId ?? "low-water");
        setAlerts(session.alerts);
        setAuditLog(session.auditLog ?? []);
        setDevice(session.device ?? initialDevice);
        setDemoIssueActive(session.demoIssueActive);
        setEvents(session.irrigationEvents);
        setLanguage(session.language ?? "en");
        setLiveSimulationEnabled(session.liveSimulationEnabled ?? true);
        setMaintenanceTasks(session.maintenanceTasks ?? initialMaintenanceTasks);
        setReadings(session.readings);
        setScans(session.plantScans);
      })
      .finally(() => setSessionHydrated(true));
  }, []);

  useEffect(() => {
    if (!sessionHydrated) {
      return;
    }

    storeSession({
      activeCropId,
      activeScenarioId,
      alerts,
      auditLog,
      device,
      demoIssueActive,
      irrigationEvents: events,
      language,
      liveSimulationEnabled,
      maintenanceTasks,
      plantScans: scans,
      readings
    }).catch(() => {
      // Local persistence should never block the live demo flow.
    });
  }, [activeCropId, activeScenarioId, alerts, auditLog, device, demoIssueActive, events, language, liveSimulationEnabled, maintenanceTasks, readings, scans, sessionHydrated]);

  useEffect(() => {
    if (!sessionHydrated || !liveSimulationEnabled) {
      return undefined;
    }

    const timer = setInterval(() => {
      setReadings((current) =>
        current.map((reading) => {
          if (typeof reading.value !== "number") {
            return reading;
          }

          const direction = Math.random() > 0.5 ? 1 : -1;
          const drift = reading.id === "ph" ? 0.08 : reading.id === "water-level" ? -1.8 : 0.7 * direction;
          const nextValue = Math.round((reading.value + drift) * 10) / 10;
          return evaluateReading({ ...reading, value: clampReading(reading.id, nextValue), updatedAt: new Date().toISOString() });
        })
      );
    }, 5000);

    return () => clearInterval(timer);
  }, [liveSimulationEnabled, sessionHydrated]);

  const activeCrop = cropProfiles.find((crop) => crop.id === activeCropId) ?? cropProfiles[0];
  const activeScenario = demoScenarios.find((scenario) => scenario.id === activeScenarioId) ?? demoScenarios[0];
  const recommendations = buildRecommendations(readings, activeCrop, scans[0]);

  function addIrrigationEvent(event: IrrigationEvent) {
    setEvents((current) => [event, ...current]);
    addAuditLog("Irrigation cycle", `${event.type} completed with ${event.waterUsedLiters} L delivered.`);
    setReadings((current) =>
      current.map((reading) =>
        reading.id === "pump"
          ? { ...reading, value: "Standby", status: "normal", updatedAt: new Date().toISOString() }
          : reading.id === "water-level"
            ? { ...reading, value: Math.min(100, Number(reading.value) + 12), status: "normal", updatedAt: new Date().toISOString() }
            : reading
      )
    );
  }

  function addPlantScan(scan: AIScanResult) {
    setScans((current) => [scan, ...current]);
    addAuditLog("AI plant scan", `${scan.diagnosis} (${scan.confidence}% confidence).`);

    if (scan.diagnosis !== "Healthy") {
      setAlerts((current) => [
        {
          id: `scan-alert-${scan.id}`,
          title: "Plant stress detected",
          severity: scan.diagnosis === "Needs attention" ? "warning" : "info",
          metric: "AI Scan",
          message: `${scan.diagnosis} with ${scan.confidence}% confidence.`,
          suggestedAction: scan.recommendation,
          createdAt: "Just now"
        },
        ...current
      ]);
    }
  }

  function simulateIssue() {
    applyScenario("low-water");
  }

  function stabilizeSystem() {
    applyScenario("stable");
  }

  function applyScenario(scenarioId: DemoScenarioId) {
    const scenario = demoScenarios.find((item) => item.id === scenarioId) ?? demoScenarios[0];
    const base = scenarioId === "stable" ? stableReadings : normalReadings;

    setActiveScenarioId(scenario.id);
    setDemoIssueActive(scenario.id !== "stable");
    setLiveSimulationEnabled(false);
    setReadings(
      base.map((reading) => {
        const value = scenario.readings[reading.id] ?? reading.value;
        return evaluateReading({ ...reading, value, updatedAt: new Date().toISOString() });
      })
    );
    setAlerts((current) => [scenario.alert, ...current.filter((alert) => !alert.id.startsWith("scenario-") && !alert.id.startsWith("demo-"))]);
    addAuditLog("Scenario applied", scenario.title);
  }

  async function testDeviceConnection() {
    setDevice((current) => ({ ...current, connected: false, lastHeartbeat: "Testing..." }));
    await new Promise((resolve) => setTimeout(resolve, 850));
    setDevice((current) => ({
      ...current,
      connected: true,
      lastHeartbeat: "Just now",
      signalStrength: Math.min(99, Math.max(70, current.signalStrength + 2))
    }));
    addAuditLog("Device connection test", "Controller heartbeat confirmed.");
  }

  function toggleMaintenanceTask(taskId: string) {
    setMaintenanceTasks((current) => current.map((task) => (task.id === taskId ? { ...task, completed: !task.completed } : task)));
    addAuditLog("Maintenance update", `Task ${taskId} status changed.`);
  }

  function addAuditLog(action: string, detail: string) {
    setAuditLog((current) => [
      {
        id: `log-${Date.now()}`,
        action,
        detail,
        createdAt: "Just now"
      },
      ...current
    ]);
  }

  const value = useMemo(
    () => ({
      alerts,
      auditLog,
      activeCrop,
      activeCropId,
      activeScenario,
      activeScenarioId,
      device,
      irrigationEvents: events,
      language,
      maintenanceTasks,
      plantScans: scans,
      recommendations,
      readings,
      demoIssueActive,
      liveSimulationEnabled,
      sessionHydrated,
      addIrrigationEvent,
      addPlantScan,
      applyScenario,
      setActiveCropId,
      setLanguage,
      setLiveSimulationEnabled,
      testDeviceConnection,
      toggleMaintenanceTask,
      addAuditLog,
      simulateIssue,
      stabilizeSystem
    }),
    [
      activeCrop,
      activeCropId,
      activeScenario,
      activeScenarioId,
      alerts,
      auditLog,
      demoIssueActive,
      device,
      events,
      language,
      liveSimulationEnabled,
      maintenanceTasks,
      readings,
      recommendations,
      scans,
      sessionHydrated
    ]
  );

  return <HydroSenseContext.Provider value={value}>{children}</HydroSenseContext.Provider>;
}

function clampReading(id: string, value: number) {
  if (id === "water-level") {
    return Math.max(10, Math.min(100, value));
  }
  if (id === "ph") {
    return Math.max(4.8, Math.min(7.4, value));
  }
  if (id === "humidity") {
    return Math.max(30, Math.min(90, value));
  }
  return Math.max(10, Math.min(36, value));
}

function evaluateReading(reading: SensorReading): SensorReading {
  if (reading.min === undefined || reading.max === undefined || typeof reading.value !== "number") {
    return reading;
  }

  const status = reading.value < reading.min || reading.value > reading.max ? "warning" : "normal";
  const critical =
    reading.id === "water-level" && reading.value < reading.min - 10
      ? "critical"
      : reading.id === "air-temp" && reading.value > reading.max + 4
        ? "critical"
        : status;

  return { ...reading, status: critical };
}

export function useHydroSense() {
  const context = useContext(HydroSenseContext);
  if (!context) {
    throw new Error("useHydroSense must be used inside HydroSenseProvider");
  }
  return context;
}
