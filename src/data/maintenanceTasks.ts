import { MaintenanceTask } from "../types";

export const initialMaintenanceTasks: MaintenanceTask[] = [
  {
    id: "tank",
    title: "Check reservoir level",
    description: "Confirm the tank is above the minimum level before class starts.",
    cadence: "Daily",
    completed: false,
    priority: "critical"
  },
  {
    id: "ph-calibration",
    title: "Calibrate pH sensor",
    description: "Use calibration solution and record the reading in the lab notebook.",
    cadence: "Weekly",
    completed: false,
    priority: "warning"
  },
  {
    id: "pump-cleaning",
    title: "Clean pump inlet",
    description: "Remove roots or particles from the pump filter and tubing.",
    cadence: "Weekly",
    completed: false,
    priority: "warning"
  },
  {
    id: "root-check",
    title: "Inspect roots",
    description: "Look for healthy white roots and signs of low oxygenation.",
    cadence: "Twice per week",
    completed: false,
    priority: "info"
  },
  {
    id: "scan",
    title: "Capture plant scan",
    description: "Take a consistent plant photo for AI comparison and report evidence.",
    cadence: "Weekly",
    completed: true,
    priority: "info"
  }
];
