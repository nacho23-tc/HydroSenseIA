import { useEffect, useState } from "react";
import { Pressable, StyleSheet, Switch, Text, View } from "react-native";
import { Card } from "../components/Card";
import { Header } from "../components/Header";
import { PrimaryButton } from "../components/PrimaryButton";
import { Screen } from "../components/Screen";
import { SectionTitle } from "../components/SectionTitle";
import { theme } from "../constants/theme";
import { useHydroSense } from "../context/HydroSenseContext";
import { tx } from "../i18n/translations";
import { getIrrigationSchedule, startIrrigationCycle } from "../services/irrigationService";
import { IrrigationSchedule } from "../types";

export function IrrigationScreen() {
  const { addIrrigationEvent, language } = useHydroSense();
  const [automatic, setAutomatic] = useState(true);
  const [pumpOn, setPumpOn] = useState(false);
  const [running, setRunning] = useState(false);
  const [message, setMessage] = useState(tx(language, "Automatic schedule is active and pump is on standby."));
  const [schedule, setSchedule] = useState<IrrigationSchedule[]>([]);

  useEffect(() => {
    getIrrigationSchedule().then(setSchedule);
  }, []);

  useEffect(() => {
    setMessage(tx(language, "Automatic schedule is active and pump is on standby."));
  }, [language]);

  async function handleCycle() {
    setRunning(true);
    setMessage(tx(language, "Irrigation cycle running..."));
    const event = await startIrrigationCycle();
    addIrrigationEvent(event);
    setRunning(false);
    setPumpOn(false);
    setMessage(`${tx(language, event.type)} ${language === "es" ? "completado" : "completed"}: ${event.durationMinutes} min, ${event.waterUsedLiters} L ${tx(language, "delivered")}.`);
  }

  return (
    <Screen>
      <Header title={tx(language, "Irrigation Control")} subtitle={language === "es" ? "Opera la bomba de forma segura y conserva visible el horario automatico." : "Operate the pump safely while keeping the automatic schedule visible."} />

      <Card>
        <View style={styles.row}>
          <View>
            <Text style={styles.cardTitle}>{tx(language, "Automatic mode")}</Text>
            <Text style={styles.cardText}>{automatic ? tx(language, "Controller follows schedule") : tx(language, "Manual control enabled")}</Text>
          </View>
          <Switch value={automatic} onValueChange={setAutomatic} thumbColor="#FFFFFF" trackColor={{ false: theme.colors.border, true: theme.colors.secondary }} />
        </View>

        <View style={styles.statusBox}>
          <Text style={styles.statusLabel}>{tx(language, "Current pump status")}</Text>
          <Text style={[styles.statusValue, { color: pumpOn ? theme.colors.success : theme.colors.muted }]}>{pumpOn ? tx(language, "Pump on") : tx(language, "Standby")}</Text>
        </View>

        <View style={styles.buttonRow}>
          <PrimaryButton label={pumpOn ? tx(language, "Turn pump off") : tx(language, "Turn pump on")} onPress={() => setPumpOn((value) => !value)} variant="secondary" style={styles.flexButton} />
          <PrimaryButton label={tx(language, "Start cycle")} onPress={handleCycle} loading={running} disabled={automatic && !pumpOn} style={styles.flexButton} />
        </View>
        <Text style={styles.message}>{message}</Text>
      </Card>

      <SectionTitle title={tx(language, "Schedule")} action={tx(language, "Mock controller")} />
      {schedule.map((item) => (
        <Card key={item.id} style={styles.scheduleCard}>
          <View style={styles.row}>
            <View style={styles.scheduleText}>
              <Text style={styles.scheduleTitle}>{tx(language, item.label)}</Text>
              <Text style={styles.cardText}>
                {item.time} - {item.durationMinutes} min
              </Text>
            </View>
            <Pressable style={[styles.pill, item.enabled ? styles.pillOn : styles.pillOff]}>
              <Text style={[styles.pillText, item.enabled ? styles.pillTextOn : styles.pillTextOff]}>{item.enabled ? tx(language, "Enabled") : tx(language, "Paused")}</Text>
            </Pressable>
          </View>
        </Card>
      ))}
    </Screen>
  );
}

const styles = StyleSheet.create({
  row: { alignItems: "center", flexDirection: "row", justifyContent: "space-between" },
  cardTitle: { color: theme.colors.text, fontSize: 17, fontWeight: "900" },
  cardText: { color: theme.colors.muted, fontSize: 13, marginTop: 3 },
  statusBox: { backgroundColor: "#F4FAFE", borderRadius: 8, marginVertical: theme.spacing.md, padding: theme.spacing.md },
  statusLabel: { color: theme.colors.muted, fontSize: 12, fontWeight: "800" },
  statusValue: { fontSize: 22, fontWeight: "900", marginTop: 4 },
  buttonRow: { flexDirection: "row", gap: 10 },
  flexButton: { flex: 1 },
  message: { color: theme.colors.text, fontSize: 13, lineHeight: 19, marginTop: theme.spacing.md },
  scheduleCard: { marginBottom: theme.spacing.sm },
  scheduleText: { flex: 1, paddingRight: 12 },
  scheduleTitle: { color: theme.colors.text, fontSize: 15, fontWeight: "900" },
  pill: { borderRadius: 8, paddingHorizontal: 10, paddingVertical: 7 },
  pillOn: { backgroundColor: "#EAF8F2" },
  pillOff: { backgroundColor: "#EEF2F5" },
  pillText: { fontSize: 12, fontWeight: "900" },
  pillTextOn: { color: theme.colors.success },
  pillTextOff: { color: theme.colors.muted }
});
