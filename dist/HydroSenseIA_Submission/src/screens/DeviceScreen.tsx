import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import { Card } from "../components/Card";
import { Header } from "../components/Header";
import { PrimaryButton } from "../components/PrimaryButton";
import { Screen } from "../components/Screen";
import { SectionTitle } from "../components/SectionTitle";
import { theme } from "../constants/theme";
import { useHydroSense } from "../context/HydroSenseContext";
import { t, tx } from "../i18n/translations";

export function DeviceScreen() {
  const { device, language, testDeviceConnection } = useHydroSense();
  const [testing, setTesting] = useState(false);

  async function handleTest() {
    setTesting(true);
    await testDeviceConnection();
    setTesting(false);
  }

  return (
    <Screen>
      <Header title={t(language, "device")} subtitle={tx(language, "Prepared connection layer for ESP32 or Raspberry Pi sensor controllers.")} />

      <Card style={styles.statusCard}>
        <View style={styles.row}>
          <View style={[styles.statusIcon, { backgroundColor: device.connected ? "#EAF8F2" : "#FFF3F3" }]}>
            <MaterialCommunityIcons name={device.connected ? "lan-connect" : "lan-disconnect"} size={30} color={device.connected ? theme.colors.secondary : theme.colors.critical} />
          </View>
          <View style={styles.textWrap}>
            <Text style={styles.statusTitle}>{device.connected ? t(language, "connected") : t(language, "offline")}</Text>
            <Text style={styles.statusText}>{device.controllerMode} · {device.firmwareVersion}</Text>
          </View>
        </View>
        <PrimaryButton label={t(language, "testConnection")} onPress={handleTest} loading={testing} style={styles.testButton} />
      </Card>

      <SectionTitle title={t(language, "controllerDetails")} />
      <Card style={styles.detailCard}>
        <Info label={tx(language, "API host")} value={device.apiHost} />
        <Info label={tx(language, "Last heartbeat")} value={tx(language, device.lastHeartbeat)} />
        <Info label={tx(language, "Signal strength")} value={`${device.signalStrength}%`} />
        <Info label={tx(language, "Sensor endpoint")} value="/sensors/latest" />
        <Info label={tx(language, "Pump endpoint")} value="/irrigation/start" />
      </Card>
    </Screen>
  );
}

function Info({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.infoRow}>
      <Text style={styles.infoLabel}>{label}</Text>
      <Text style={styles.infoValue}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  statusCard: { marginBottom: theme.spacing.md },
  row: { alignItems: "center", flexDirection: "row", gap: 12 },
  statusIcon: { alignItems: "center", borderRadius: 8, height: 58, justifyContent: "center", width: 58 },
  textWrap: { flex: 1 },
  statusTitle: { color: theme.colors.text, fontSize: 22, fontWeight: "900" },
  statusText: { color: theme.colors.muted, fontSize: 13, marginTop: 3 },
  testButton: { marginTop: theme.spacing.md },
  detailCard: { gap: 12 },
  infoRow: { borderBottomColor: theme.colors.border, borderBottomWidth: 1, paddingBottom: 10 },
  infoLabel: { color: theme.colors.muted, fontSize: 12, fontWeight: "900" },
  infoValue: { color: theme.colors.text, fontSize: 14, fontWeight: "800", marginTop: 4 }
});
