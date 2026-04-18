import { DemoScenario } from "../types";

export const demoScenarios: DemoScenario[] = [
  {
    id: "stable",
    title: "System stable",
    description: "Return the hydroponic system to healthy demo conditions.",
    problem: "The class needs a clean baseline before explaining the solution.",
    action: "Stabilize pH, water level, temperature, and plant status.",
    result: "Dashboard, monitoring, alerts, and report show a healthy operating state.",
    icon: "check-decagram-outline",
    readings: { "air-temp": 25.6, humidity: 62, "water-temp": 21.5, "water-level": 78, ph: 6.1, ec: 1.5, pump: "Standby" },
    alert: {
      id: "scenario-stable",
      title: "System stabilized",
      severity: "info",
      metric: "Scenario",
      message: "All major readings are back inside the expected crop range.",
      suggestedAction: "Continue monitoring and capture weekly plant scans.",
      createdAt: "Just now"
    }
  },
  {
    id: "low-water",
    title: "Low water level",
    description: "Show how the app detects reservoir risk and recommends action.",
    problem: "Reservoir is too low for reliable irrigation.",
    action: "Refill tank and run a short manual cycle.",
    result: "Water-level alert appears and recommendations prioritize refill.",
    icon: "waves-arrow-up",
    readings: { "water-level": 24, pump: "Standby" },
    alert: {
      id: "scenario-low-water",
      title: "Scenario: Low water level",
      severity: "critical",
      metric: "Water Level",
      message: "Reservoir is below the minimum safe threshold.",
      suggestedAction: "Refill the tank before running another irrigation cycle.",
      createdAt: "Just now"
    }
  },
  {
    id: "high-temperature",
    title: "High temperature",
    description: "Simulate heat stress risk during a warm classroom demo.",
    problem: "Air temperature is rising above the crop comfort zone.",
    action: "Increase ventilation and reduce direct sunlight.",
    result: "Temperature warning appears with cooling recommendations.",
    icon: "thermometer-alert",
    readings: { "air-temp": 33.2, humidity: 42 },
    alert: {
      id: "scenario-high-temperature",
      title: "Scenario: High temperature",
      severity: "warning",
      metric: "Air Temperature",
      message: "Canopy temperature is above the recommended range.",
      suggestedAction: "Improve airflow and add shade while monitoring humidity.",
      createdAt: "Just now"
    }
  },
  {
    id: "ph-imbalance",
    title: "pH imbalance",
    description: "Demonstrate nutrient solution monitoring and correction.",
    problem: "pH drift can block nutrient uptake.",
    action: "Adjust pH gradually and retest after circulation.",
    result: "pH alert and nutrient recommendation appear in the report.",
    icon: "flask-outline",
    readings: { ph: 7.2, ec: 1.9 },
    alert: {
      id: "scenario-ph-imbalance",
      title: "Scenario: pH out of range",
      severity: "warning",
      metric: "pH",
      message: "Nutrient solution is outside the active crop target range.",
      suggestedAction: "Adjust pH slowly, circulate, and measure again.",
      createdAt: "Just now"
    }
  },
  {
    id: "plant-stress",
    title: "Plant stress",
    description: "Create a combined sensor and AI story for judges.",
    problem: "Plant scan and environmental readings suggest early stress.",
    action: "Review irrigation, root oxygenation, and temperature.",
    result: "AI scan, alerts, and recommendations align around plant recovery.",
    icon: "leaf-off",
    readings: { "water-level": 36, "air-temp": 30.4, humidity: 44 },
    alert: {
      id: "scenario-plant-stress",
      title: "Scenario: Plant stress detected",
      severity: "warning",
      metric: "AI + Sensors",
      message: "Combined readings suggest early water stress.",
      suggestedAction: "Run a short irrigation cycle and inspect roots for oxygenation.",
      createdAt: "Just now"
    }
  }
];
