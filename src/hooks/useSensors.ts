import { useCallback, useEffect, useState } from "react";
import { getCurrentSensorReadings, getHistoricalReadings } from "../services/sensorService";
import { HistoricalPoint, SensorReading } from "../types";

export function useSensors() {
  const [readings, setReadings] = useState<SensorReading[]>([]);
  const [history, setHistory] = useState<HistoricalPoint[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const refresh = useCallback(async () => {
    try {
      setError(null);
      setLoading(true);
      const [current, historical] = await Promise.all([getCurrentSensorReadings(), getHistoricalReadings()]);
      setReadings(current);
      setHistory(historical);
    } catch {
      setError("Unable to load sensor data. Check the controller connection.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  return { readings, history, loading, error, refresh };
}
