import { MaterialCommunityIcons } from "@expo/vector-icons";
import { StyleSheet, Text, View } from "react-native";
import { theme } from "../constants/theme";
import { tx, translateSensorLabel } from "../i18n/translations";
import { AppLanguage, SensorReading } from "../types";
import { Card } from "./Card";

const statusColor = {
  normal: theme.colors.success,
  warning: theme.colors.warning,
  critical: theme.colors.critical
};

interface Props {
  reading: SensorReading;
  language?: AppLanguage;
}

export function MetricCard({ reading, language = "en" }: Props) {
  return (
    <Card style={styles.card}>
      <View style={styles.topRow}>
        <View style={[styles.iconBubble, { backgroundColor: `${statusColor[reading.status]}18` }]}>
          <MaterialCommunityIcons
            name={reading.icon as keyof typeof MaterialCommunityIcons.glyphMap}
            size={22}
            color={statusColor[reading.status]}
          />
        </View>
        <View style={[styles.dot, { backgroundColor: statusColor[reading.status] }]} />
      </View>
      <Text style={styles.label}>{translateSensorLabel(language, reading.label)}</Text>
      <Text style={styles.value}>
        {reading.value}
        <Text style={styles.unit}> {reading.unit}</Text>
      </Text>
      {reading.min !== undefined && reading.max !== undefined ? (
        <Text style={styles.range}>
          {tx(language, "Ideal")} {reading.min}-{reading.max}
          {reading.unit}
        </Text>
      ) : (
        <Text style={styles.range}>{language === "es" ? "Controlador en linea" : "Controller online"}</Text>
      )}
    </Card>
  );
}

const styles = StyleSheet.create({
  card: { flexBasis: "48%", marginBottom: theme.spacing.md, minHeight: 148 },
  topRow: { alignItems: "center", flexDirection: "row", justifyContent: "space-between" },
  iconBubble: { alignItems: "center", borderRadius: 8, height: 42, justifyContent: "center", width: 42 },
  dot: { borderRadius: 8, height: 10, width: 10 },
  label: { color: theme.colors.muted, fontSize: 13, fontWeight: "700", marginTop: 14 },
  value: { color: theme.colors.text, fontSize: 24, fontWeight: "900", marginTop: 4 },
  unit: { color: theme.colors.muted, fontSize: 13, fontWeight: "700" },
  range: { color: theme.colors.muted, fontSize: 12, marginTop: 6 }
});
