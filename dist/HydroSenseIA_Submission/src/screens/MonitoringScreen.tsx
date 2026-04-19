import { useEffect } from "react";
import { StyleSheet, Text, View } from "react-native";
import { Card } from "../components/Card";
import { Header } from "../components/Header";
import { MetricCard } from "../components/MetricCard";
import { Screen } from "../components/Screen";
import { SectionTitle } from "../components/SectionTitle";
import { SimpleChart } from "../components/SimpleChart";
import { theme } from "../constants/theme";
import { useHydroSense } from "../context/HydroSenseContext";
import { historicalReadings } from "../data/mockData";
import { t, translateCrop, tx } from "../i18n/translations";
import { formatDateTime } from "../utils/format";

export function MonitoringScreen() {
  const { activeCrop, language, liveSimulationEnabled, readings, setLiveSimulationEnabled } = useHydroSense();
  const history = historicalReadings;
  const labels = history.map((point) => point.label);

  useEffect(() => {
    if (!liveSimulationEnabled) {
      setLiveSimulationEnabled(true);
    }
  }, [liveSimulationEnabled, setLiveSimulationEnabled]);

  return (
    <Screen>
      <Header title={tx(language, "Real-time Monitoring")} subtitle={tx(language, "Live telemetry updates from the HydroSense controller every few seconds.")} />
      <Card style={styles.liveCard}>
        <View>
          <Text style={styles.liveTitle}>{liveSimulationEnabled ? tx(language, "Live simulator running") : tx(language, "Live simulator paused")}</Text>
          <Text style={styles.liveText}>
            {tx(language, "Active crop")}: {translateCrop(language, activeCrop.name)} - {tx(language, "pH target")} {activeCrop.ranges.ph.min}-{activeCrop.ranges.ph.max}
          </Text>
        </View>
      </Card>
      <SectionTitle title={t(language, "sensorDetail")} action={`${tx(language, "Updated")} ${readings[0] ? formatDateTime(readings[0].updatedAt) : tx(language, "now")}`} />
      <View style={styles.grid}>{readings.map((reading) => <MetricCard key={reading.id} reading={reading} language={language} />)}</View>

      <SectionTitle title={t(language, "trends")} />
      <Card style={styles.chartCard}>
        <SimpleChart title={tx(language, "Air temperature")} values={history.map((point) => point.temperature)} labels={labels} suffix="C" color={theme.colors.warning} />
      </Card>
      <Card style={styles.chartCard}>
        <SimpleChart title={tx(language, "Water level")} values={history.map((point) => point.waterLevel)} labels={labels} suffix="%" color={theme.colors.primary} />
      </Card>
      <Card style={styles.chartCard}>
        <SimpleChart title={tx(language, "pH stability")} values={history.map((point) => Math.round(point.ph * 10))} labels={labels} color={theme.colors.secondary} />
        <Text style={styles.rangeNote}>{tx(language, "Normal target: pH 5.5 to 6.5. Warning begins outside this range.")}</Text>
      </Card>
    </Screen>
  );
}

const styles = StyleSheet.create({
  liveCard: { backgroundColor: "#EAF8F2", borderColor: "#CBEBDD", marginBottom: theme.spacing.md },
  liveTitle: { color: theme.colors.secondary, fontSize: 15, fontWeight: "900" },
  liveText: { color: theme.colors.text, fontSize: 13, lineHeight: 19, marginTop: 4 },
  grid: { flexDirection: "row", flexWrap: "wrap", justifyContent: "space-between" },
  chartCard: { marginBottom: theme.spacing.md },
  rangeNote: { color: theme.colors.muted, fontSize: 12, lineHeight: 18, marginTop: 12 }
});
