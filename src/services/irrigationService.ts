import { irrigationEvents, irrigationSchedules } from "../data/mockData";
import { IrrigationEvent, IrrigationSchedule } from "../types";

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export async function getIrrigationSchedule(): Promise<IrrigationSchedule[]> {
  await wait(250);
  return irrigationSchedules;
}

export async function startIrrigationCycle(): Promise<IrrigationEvent> {
  await wait(900);
  return {
    id: `evt-${Date.now()}`,
    type: "Manual cycle",
    status: "Completed",
    durationMinutes: 4,
    waterUsedLiters: 1.6,
    createdAt: "Just now"
  };
}

export async function getIrrigationEvents(): Promise<IrrigationEvent[]> {
  await wait(250);
  return irrigationEvents;
}
