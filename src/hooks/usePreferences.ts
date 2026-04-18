import { useEffect, useState } from "react";
import { getStoredPreferences, storePreferences } from "../services/storageService";

export function usePreferences() {
  const [notifications, setNotifications] = useState(true);
  const [metricUnits, setMetricUnits] = useState(true);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    getStoredPreferences()
      .then((preferences) => {
        if (!preferences) {
          return;
        }

        setNotifications(preferences.notifications);
        setMetricUnits(preferences.metricUnits);
      })
      .finally(() => setHydrated(true));
  }, []);

  useEffect(() => {
    if (!hydrated) {
      return;
    }

    storePreferences({ metricUnits, notifications }).catch(() => {
      // Preference persistence is best-effort and should not interrupt settings.
    });
  }, [hydrated, metricUnits, notifications]);

  return {
    hydrated,
    metricUnits,
    notifications,
    setMetricUnits,
    setNotifications
  };
}
