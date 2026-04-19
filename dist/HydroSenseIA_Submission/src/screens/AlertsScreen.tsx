import { MaterialCommunityIcons } from "@expo/vector-icons";
import { StyleSheet, Text, View } from "react-native";
import { Card } from "../components/Card";
import { Header } from "../components/Header";
import { Screen } from "../components/Screen";
import { theme } from "../constants/theme";
import { useHydroSense } from "../context/HydroSenseContext";
import { t, tx } from "../i18n/translations";
import { AlertSeverity } from "../types";

const severityColor: Record<AlertSeverity, string> = {
  info: theme.colors.primary,
  warning: theme.colors.warning,
  critical: theme.colors.critical
};

export function AlertsScreen() {
  const { alerts, language } = useHydroSense();

  return (
    <Screen>
      <Header title={tx(language, "Alerts & Recommendations")} subtitle={tx(language, "Prioritized actions help students respond before crops are affected.")} />
      {alerts.map((alert) => (
        <Card key={alert.id} style={styles.alertCard}>
          <View style={styles.row}>
            <View style={[styles.icon, { backgroundColor: `${severityColor[alert.severity]}18` }]}>
              <MaterialCommunityIcons name="alert-outline" size={23} color={severityColor[alert.severity]} />
            </View>
            <View style={styles.textWrap}>
              <Text style={styles.title}>{tx(language, alert.title)}</Text>
              <Text style={styles.meta}>
                {tx(language, alert.metric)} - {tx(language, alert.createdAt)}
              </Text>
            </View>
            <Text style={[styles.severity, { color: severityColor[alert.severity] }]}>{tx(language, alert.severity)}</Text>
          </View>
          <Text style={styles.message}>{tx(language, alert.message)}</Text>
          <View style={styles.actionBox}>
            <Text style={styles.actionLabel}>{t(language, "suggestedAction")}</Text>
            <Text style={styles.actionText}>{tx(language, alert.suggestedAction)}</Text>
          </View>
        </Card>
      ))}
    </Screen>
  );
}

const styles = StyleSheet.create({
  alertCard: { marginBottom: theme.spacing.md },
  row: { alignItems: "center", flexDirection: "row", gap: 12 },
  icon: { alignItems: "center", borderRadius: 8, height: 44, justifyContent: "center", width: 44 },
  textWrap: { flex: 1 },
  title: { color: theme.colors.text, fontSize: 16, fontWeight: "900" },
  meta: { color: theme.colors.muted, fontSize: 12, marginTop: 3 },
  severity: { fontSize: 12, fontWeight: "900", textTransform: "uppercase" },
  message: { color: theme.colors.text, fontSize: 14, lineHeight: 20, marginTop: 14 },
  actionBox: { backgroundColor: "#F4FAFE", borderRadius: 8, marginTop: 12, padding: 12 },
  actionLabel: { color: theme.colors.primary, fontSize: 12, fontWeight: "900" },
  actionText: { color: theme.colors.text, fontSize: 13, lineHeight: 19, marginTop: 4 }
});
