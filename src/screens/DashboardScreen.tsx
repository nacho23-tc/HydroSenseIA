import { Image, StyleSheet, Text, View } from "react-native";
import { AlertBanner } from "../components/AlertBanner";
import { Card } from "../components/Card";
import { Header } from "../components/Header";
import { MetricCard } from "../components/MetricCard";
import { PrimaryButton } from "../components/PrimaryButton";
import { Screen } from "../components/Screen";
import { SectionTitle } from "../components/SectionTitle";
import { theme } from "../constants/theme";
import { useHydroSense } from "../context/HydroSenseContext";
import { t, translateCrop, translateRecommendation, translateScenario, tx } from "../i18n/translations";
import { User } from "../types";
import { formatDateTime } from "../utils/format";

interface Props {
  user: User;
}

export function DashboardScreen({ user }: Props) {
  const { activeCrop, activeScenario, demoIssueActive, language, liveSimulationEnabled, plantScans, readings, recommendations, simulateIssue, stabilizeSystem } =
    useHydroSense();
  const outOfRange = readings.filter((reading) => reading.status !== "normal");
  const latestScan = plantScans[0];
  const normalReadings = readings.filter((reading) => reading.status === "normal").length;
  const healthScore = Math.round((normalReadings / readings.length) * 100);
  const lastUpdated = readings[0] ? formatDateTime(readings[0].updatedAt) : tx(language, "now");

  return (
    <Screen>
      <View style={styles.brandRow}>
        <Image source={require("../../assets/logo-hydrosense-ia.png")} style={styles.logo} />
        <Header title={`${tx(language, "Hi")}, ${user.name.split(" ")[0]}`} subtitle={`${user.school} - ${tx(language, user.role)} ${tx(language, "view")}`} />
      </View>

      {outOfRange.length ? (
        <AlertBanner
          title={t(language, "actionNeeded")}
          message={`${tx(language, outOfRange[0].label)} ${tx(language, "is outside the ideal range. Review recommendations before the next cycle.")}`}
        />
      ) : null}

      <Card style={styles.heroStatus}>
        <View style={styles.scoreWrap}>
          <Text style={styles.scoreValue}>{healthScore}%</Text>
          <Text style={styles.scoreLabel}>{language === "es" ? "Salud del sistema" : "System health"}</Text>
        </View>
        <View style={styles.heroTextWrap}>
          <Text style={styles.heroTitle}>{demoIssueActive ? (language === "es" ? "Requiere atencion" : "Needs attention") : t(language, "stable")}</Text>
          <Text style={styles.heroText}>
            {language === "es" ? "Lecturas actualizadas cada 5 segundos para monitoreo en tiempo real." : "Readings update every 5 seconds for real-time monitoring."}
          </Text>
          <Text style={styles.updatedText}>
            {tx(language, "Updated")} {lastUpdated}
          </Text>
        </View>
      </Card>

      <View style={styles.impactRow}>
        <ImpactCard label={t(language, "waterSaved")} value="34 L" />
        <ImpactCard label={t(language, "efficiency")} value="91%" />
        <ImpactCard label={t(language, "ecoScore")} value="A-" />
      </View>

      <Card style={styles.cropCard}>
        <View>
          <Text style={styles.demoLabel}>{t(language, "activeCropProfile")}</Text>
          <Text style={styles.cropName}>{translateCrop(language, activeCrop.name)}</Text>
          <Text style={styles.cropText}>
            {translateCrop(language, activeCrop.growthStage)} - {tx(language, "Harvest in")} {activeCrop.expectedHarvestDays} {tx(language, "days")}
          </Text>
        </View>
        <View style={styles.liveBadge}>
          <Text style={styles.liveBadgeText}>{liveSimulationEnabled ? t(language, "live") : t(language, "paused")}</Text>
        </View>
      </Card>

      <Card style={styles.scenarioCard}>
        <Text style={styles.demoLabel}>{language === "es" ? "Escenario activo" : "Active scenario"}</Text>
        <Text style={styles.cropName}>{translateScenario(language, activeScenario.id, "title") || activeScenario.title}</Text>
        <Text style={styles.cropText}>{translateScenario(language, activeScenario.id, "result") || activeScenario.result}</Text>
      </Card>

      <Card style={styles.demoCard}>
        <View style={styles.demoTextWrap}>
          <Text style={styles.demoLabel}>{language === "es" ? "Modo operativo" : "Operating mode"}</Text>
          <Text style={styles.demoText}>
            {demoIssueActive ? tx(language, "A simulated issue is active for the live presentation.") : tx(language, "The system is currently stabilized for normal operation.")}
          </Text>
        </View>
        <PrimaryButton
          label={demoIssueActive ? t(language, "stabilize") : t(language, "simulate")}
          onPress={demoIssueActive ? stabilizeSystem : simulateIssue}
          variant={demoIssueActive ? "secondary" : "primary"}
          style={styles.demoButton}
        />
      </Card>

      <SectionTitle title={t(language, "systemOverview")} action={demoIssueActive ? (language === "es" ? "Atencion" : "Attention") : t(language, "stable")} />
      <View style={styles.grid}>{readings.slice(0, 6).map((reading) => <MetricCard key={reading.id} reading={reading} language={language} />)}</View>

      <SectionTitle title={t(language, "health")} />
      <Card style={styles.healthCard}>
        <View style={styles.healthTextWrap}>
          <Text style={styles.healthLabel}>{t(language, "currentAiStatus")}</Text>
          <Text style={styles.healthValue}>{tx(language, latestScan.diagnosis)}</Text>
          <Text style={styles.healthText}>{tx(language, latestScan.recommendation)}</Text>
        </View>
        <View style={styles.healthBadge}>
          <Text style={styles.healthBadgeText}>{latestScan.confidence}%</Text>
        </View>
      </Card>

      <SectionTitle title={t(language, "smartRecommendations")} action={`${recommendations.length} ${t(language, "active")}`} />
      {recommendations.slice(0, 3).map((item) => (
        <Card key={item.id} style={styles.recommendationCard}>
          <Text style={styles.recommendationTitle}>{translateRecommendation(language, item.id, "title", item.title)}</Text>
          <Text style={styles.recommendationReason}>{translateRecommendation(language, item.id, "reason", item.reason)}</Text>
          <Text style={styles.recommendationAction}>{translateRecommendation(language, item.id, "action", item.action)}</Text>
        </Card>
      ))}
    </Screen>
  );
}

function ImpactCard({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.impactCard}>
      <Text style={styles.impactValue}>{value}</Text>
      <Text style={styles.impactLabel}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  brandRow: { alignItems: "center", flexDirection: "row", gap: 12 },
  logo: { borderRadius: 8, height: 64, width: 64 },
  impactRow: { flexDirection: "row", gap: 10, marginBottom: theme.spacing.md },
  heroStatus: { alignItems: "center", backgroundColor: "#EAF8F2", borderColor: "#CBEBDD", flexDirection: "row", gap: 16, marginBottom: theme.spacing.md },
  scoreWrap: { alignItems: "center", backgroundColor: "#FFFFFF", borderRadius: 8, minWidth: 104, padding: 14 },
  scoreValue: { color: theme.colors.secondary, fontSize: 34, fontWeight: "900" },
  scoreLabel: { color: theme.colors.muted, fontSize: 11, fontWeight: "900", marginTop: 2, textAlign: "center" },
  heroTextWrap: { flex: 1 },
  heroTitle: { color: theme.colors.text, fontSize: 19, fontWeight: "900" },
  heroText: { color: theme.colors.text, fontSize: 13, lineHeight: 19, marginTop: 4 },
  updatedText: { color: theme.colors.primary, fontSize: 12, fontWeight: "900", marginTop: 8 },
  impactCard: { backgroundColor: theme.colors.surfaceAlt, borderColor: "#CBEBDD", borderRadius: 8, borderWidth: 1, flex: 1, padding: 12 },
  impactValue: { color: theme.colors.secondary, fontSize: 20, fontWeight: "900" },
  impactLabel: { color: theme.colors.muted, fontSize: 11, fontWeight: "800", marginTop: 4 },
  grid: { flexDirection: "row", flexWrap: "wrap", justifyContent: "space-between" },
  cropCard: { alignItems: "center", flexDirection: "row", justifyContent: "space-between", marginBottom: theme.spacing.md },
  scenarioCard: { marginBottom: theme.spacing.md },
  cropName: { color: theme.colors.text, fontSize: 20, fontWeight: "900", marginTop: 3 },
  cropText: { color: theme.colors.muted, fontSize: 13, marginTop: 3 },
  liveBadge: { backgroundColor: "#EAF8F2", borderRadius: 8, paddingHorizontal: 12, paddingVertical: 8 },
  liveBadgeText: { color: theme.colors.secondary, fontSize: 12, fontWeight: "900" },
  demoCard: { alignItems: "center", flexDirection: "row", gap: 12, marginBottom: theme.spacing.md },
  demoTextWrap: { flex: 1 },
  demoLabel: { color: theme.colors.primary, fontSize: 13, fontWeight: "900" },
  demoText: { color: theme.colors.text, fontSize: 13, lineHeight: 19, marginTop: 4 },
  demoButton: { minHeight: 44, minWidth: 104 },
  healthCard: { alignItems: "center", flexDirection: "row", gap: 16 },
  healthTextWrap: { flex: 1 },
  healthLabel: { color: theme.colors.muted, fontSize: 13, fontWeight: "800" },
  healthValue: { color: theme.colors.warning, fontSize: 20, fontWeight: "900", marginTop: 4 },
  healthText: { color: theme.colors.text, fontSize: 13, lineHeight: 19, marginTop: 6 },
  healthBadge: { alignItems: "center", backgroundColor: "#FFF8E8", borderRadius: 8, height: 58, justifyContent: "center", width: 58 },
  healthBadgeText: { color: theme.colors.warning, fontSize: 18, fontWeight: "900" },
  recommendationCard: { marginBottom: theme.spacing.sm },
  recommendationTitle: { color: theme.colors.text, fontSize: 15, fontWeight: "900" },
  recommendationReason: { color: theme.colors.muted, fontSize: 13, lineHeight: 19, marginTop: 6 },
  recommendationAction: { color: theme.colors.primaryDark, fontSize: 13, fontWeight: "800", lineHeight: 19, marginTop: 8 }
});
