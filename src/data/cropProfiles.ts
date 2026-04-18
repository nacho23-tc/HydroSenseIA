import { CropProfile } from "../types";

export const cropProfiles: CropProfile[] = [
  {
    id: "corn",
    name: "Corn",
    icon: "corn",
    growthStage: "Vegetative growth",
    expectedHarvestDays: 75,
    ranges: {
      airTemperature: { min: 20, max: 30, unit: "C" },
      humidity: { min: 45, max: 70, unit: "%" },
      waterTemperature: { min: 18, max: 24, unit: "C" },
      waterLevel: { min: 55, max: 100, unit: "%" },
      ph: { min: 5.8, max: 6.5, unit: "" },
      ec: { min: 1.6, max: 2.4, unit: "mS/cm" }
    },
    careTip: "Keep nutrient flow consistent during early vegetative growth and avoid heat spikes."
  },
  {
    id: "lettuce",
    name: "Lettuce",
    icon: "sprout",
    growthStage: "Vegetative growth",
    expectedHarvestDays: 28,
    ranges: {
      airTemperature: { min: 18, max: 24, unit: "C" },
      humidity: { min: 50, max: 70, unit: "%" },
      waterTemperature: { min: 18, max: 22, unit: "C" },
      waterLevel: { min: 50, max: 100, unit: "%" },
      ph: { min: 5.8, max: 6.4, unit: "" },
      ec: { min: 1.2, max: 1.8, unit: "mS/cm" }
    },
    careTip: "Keep roots cool and avoid long dry periods during warm afternoons."
  },
  {
    id: "tomato",
    name: "Tomato",
    icon: "fruit-cherries",
    growthStage: "Flowering",
    expectedHarvestDays: 65,
    ranges: {
      airTemperature: { min: 20, max: 27, unit: "C" },
      humidity: { min: 50, max: 70, unit: "%" },
      waterTemperature: { min: 18, max: 24, unit: "C" },
      waterLevel: { min: 55, max: 100, unit: "%" },
      ph: { min: 5.8, max: 6.5, unit: "" },
      ec: { min: 2.0, max: 3.5, unit: "mS/cm" }
    },
    careTip: "Keep pH stable and monitor EC closely during flowering and fruit development."
  }
];
