import { alerts, historicalReadings, sensorReadings } from "../data/mockData";
import { AlertItem, HistoricalPoint, SensorReading } from "../types";

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export async function getCurrentSensorReadings(): Promise<SensorReading[]> {
  await wait(450);
  return sensorReadings.map((reading) => ({ ...reading, updatedAt: new Date().toISOString() }));
}

export async function getHistoricalReadings(): Promise<HistoricalPoint[]> {
  await wait(350);
  return historicalReadings;
}

export async function getActiveAlerts(): Promise<AlertItem[]> {
  await wait(300);
  return alerts;
}
