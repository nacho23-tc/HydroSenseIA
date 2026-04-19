import { Image, StyleSheet, Text, View } from "react-native";
import { Card } from "../components/Card";
import { Header } from "../components/Header";
import { Screen } from "../components/Screen";
import { SectionTitle } from "../components/SectionTitle";
import { SimpleChart } from "../components/SimpleChart";
import { theme } from "../constants/theme";
import { useHydroSense } from "../context/HydroSenseContext";
import { historicalReadings } from "../data/mockData";
import { tx } from "../i18n/translations";

export function HistoryScreen() {
  const { irrigationEvents, language, plantScans } = useHydroSense();

  return (
    <Screen>
      <Header title={tx(language, "History")} subtitle={tx(language, "Review irrigation activity, scan outcomes, and short-term trends for class reports.")} />

      <SectionTitle title={tx(language, "Trend Summary")} />
      <Card style={styles.chartCard}>
        <SimpleChart
          title={tx(language, "Reservoir level")}
          values={historicalReadings.map((point) => point.waterLevel)}
          labels={historicalReadings.map((point) => point.label)}
          suffix="%"
          color={theme.colors.primary}
        />
        <Text style={styles.summary}>{tx(language, "Water level dropped 44% today, which explains the current critical alert.")}</Text>
      </Card>

      <SectionTitle title={tx(language, "Irrigation Events")} />
      {irrigationEvents.map((event) => (
        <Card key={event.id} style={styles.item}>
          <View style={styles.row}>
            <View>
              <Text style={styles.title}>{tx(language, event.type)}</Text>
              <Text style={styles.meta}>{tx(language, event.createdAt)}</Text>
            </View>
            <Text style={[styles.status, event.status === "Skipped" && styles.skipped]}>{tx(language, event.status)}</Text>
          </View>
          <Text style={styles.detail}>
            {event.durationMinutes} min - {event.waterUsedLiters} L {tx(language, "delivered")}
          </Text>
        </Card>
      ))}

      <SectionTitle title={tx(language, "Plant Scan Results")} />
      {plantScans.map((scan) => (
        <Card key={scan.id} style={styles.item}>
          <View style={styles.scanRow}>
            {scan.imageUri ? <Image source={{ uri: scan.imageUri }} style={styles.scanThumb} /> : null}
            <View>
              <Text style={styles.title}>{tx(language, scan.diagnosis)}</Text>
              <Text style={styles.meta}>{tx(language, scan.createdAt)}</Text>
              <Text style={styles.detail}>{tx(language, scan.recommendation)}</Text>
            </View>
            <Text style={styles.confidence}>{scan.confidence}%</Text>
          </View>
        </Card>
      ))}
    </Screen>
  );
}

const styles = StyleSheet.create({
  chartCard: { marginBottom: theme.spacing.md },
  summary: { color: theme.colors.text, fontSize: 13, lineHeight: 19, marginTop: 12 },
  item: { marginBottom: theme.spacing.sm },
  row: { alignItems: "center", flexDirection: "row", justifyContent: "space-between" },
  scanRow: { alignItems: "center", flexDirection: "row", gap: 12 },
  scanThumb: { borderRadius: 8, height: 62, width: 62 },
  title: { color: theme.colors.text, fontSize: 15, fontWeight: "900" },
  meta: { color: theme.colors.muted, fontSize: 12, marginTop: 3 },
  status: { color: theme.colors.success, fontSize: 12, fontWeight: "900" },
  skipped: { color: theme.colors.warning },
  confidence: { color: theme.colors.primary, fontSize: 15, fontWeight: "900" },
  detail: { color: theme.colors.muted, fontSize: 13, lineHeight: 19, marginTop: 10 }
});
