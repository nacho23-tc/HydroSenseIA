import { MaterialCommunityIcons } from "@expo/vector-icons";
import * as Print from "expo-print";
import * as Sharing from "expo-sharing";
import { Image, Share, StyleSheet, Text, View } from "react-native";
import { Card } from "../components/Card";
import { Header } from "../components/Header";
import { PrimaryButton } from "../components/PrimaryButton";
import { Screen } from "../components/Screen";
import { SectionTitle } from "../components/SectionTitle";
import { theme } from "../constants/theme";
import { useHydroSense } from "../context/HydroSenseContext";
import { t, translateCrop, translateRecommendation, translateScenario, tx } from "../i18n/translations";

export function ReportScreen() {
  const { activeCrop, activeScenario, alerts, device, irrigationEvents, language, maintenanceTasks, plantScans, readings, recommendations } = useHydroSense();
  const criticalAlerts = alerts.filter((alert) => alert.severity === "critical").length;
  const latestScan = plantScans[0];
  const totalWater = irrigationEvents.reduce((sum, event) => sum + event.waterUsedLiters, 0);
  const normalReadings = readings.filter((reading) => reading.status === "normal").length;
  const healthScore = Math.round((normalReadings / readings.length) * 100);
  const completedTasks = maintenanceTasks.filter((task) => task.completed).length;
  const statusLabel = healthScore >= 85 ? (language === "es" ? "Estable" : "Stable") : healthScore >= 65 ? (language === "es" ? "Atencion" : "Attention") : (language === "es" ? "Urgente" : "Urgent");

  const reportText = buildReportText({
    action: translateScenario(language, activeScenario.id, "action") || activeScenario.action,
    crop: translateCrop(language, activeCrop.name),
    diagnosis: tx(language, latestScan.diagnosis),
    healthScore,
    language,
    maintenance: `${completedTasks}/${maintenanceTasks.length}`,
    problem: translateScenario(language, activeScenario.id, "problem") || activeScenario.problem,
    recommendation: translateRecommendation(language, recommendations[0]?.id ?? "rec-stable", "action", recommendations[0]?.action ?? ""),
    result: translateScenario(language, activeScenario.id, "result") || activeScenario.result,
    water: totalWater.toFixed(1)
  });

  async function shareReport() {
    await Share.share({
      title: language === "es" ? "Reporte HydroSense IA" : "HydroSense IA Report",
      message: reportText
    });
  }

  async function exportPdf() {
    const html = buildReportHtml(reportText);
    const file = await Print.printToFileAsync({ html, base64: false });
    if (await Sharing.isAvailableAsync()) {
      await Sharing.shareAsync(file.uri, {
        dialogTitle: language === "es" ? "Exportar reporte HydroSense IA" : "Export HydroSense IA report",
        mimeType: "application/pdf",
        UTI: "com.adobe.pdf"
      });
    } else {
      await Share.share({ message: reportText });
    }
  }

  return (
    <Screen>
      <View style={styles.brandRow}>
        <Image source={require("../../assets/logo-hydrosense-ia.png")} style={styles.logo} />
        <Header title={t(language, "report")} subtitle={language === "es" ? "Resumen exportable del estado del sistema." : "Exportable summary of the system state."} />
      </View>

      <Card style={styles.reportHeader}>
        <View style={styles.reportTop}>
          <View>
            <Text style={styles.kicker}>HydroSense IA</Text>
            <Text style={styles.reportTitle}>{language === "es" ? "Ficha tecnica de cultivo" : "Crop status sheet"}</Text>
          </View>
          <View style={styles.statusPill}>
            <Text style={styles.statusPillText}>{statusLabel}</Text>
          </View>
        </View>
        <View style={styles.scoreRow}>
          <Text style={styles.score}>{healthScore}%</Text>
          <Text style={styles.heroText}>
            {language === "es"
              ? `${translateCrop(language, activeCrop.name)} en ${translateCrop(language, activeCrop.growthStage).toLowerCase()}. ${criticalAlerts} alertas criticas y ${recommendations.length} recomendaciones activas.`
              : `${activeCrop.name} in ${activeCrop.growthStage.toLowerCase()}. ${criticalAlerts} critical alerts and ${recommendations.length} active recommendations.`}
          </Text>
        </View>
        <View style={styles.reportActions}>
          <PrimaryButton label={language === "es" ? "Exportar PDF" : "Export PDF"} onPress={exportPdf} variant="secondary" style={styles.actionButton} />
          <PrimaryButton label={language === "es" ? "Compartir texto" : "Share text"} onPress={shareReport} style={styles.actionButton} />
        </View>
      </Card>

      <View style={styles.metricRow}>
        <ReportMetric icon="water" label={tx(language, "Water used")} value={`${totalWater.toFixed(1)} L`} />
        <ReportMetric icon="leaf" label={tx(language, "Crop")} value={translateCrop(language, activeCrop.name)} />
        <ReportMetric icon="camera-iris" label={tx(language, "Last scan")} value={`${latestScan.confidence}%`} />
      </View>

      <SectionTitle title={t(language, "story")} />
      <Card style={styles.storyCard}>
        <StoryLine label={t(language, "problem")} value={translateScenario(language, activeScenario.id, "problem") || activeScenario.problem} />
        <StoryLine label={t(language, "action")} value={translateScenario(language, activeScenario.id, "action") || activeScenario.action} />
        <StoryLine label={t(language, "result")} value={translateScenario(language, activeScenario.id, "result") || activeScenario.result} />
      </Card>

      <SectionTitle title={t(language, "topRecommendations")} />
      {recommendations.slice(0, 3).map((item) => (
        <Card key={item.id} style={styles.itemCard}>
          <Text style={styles.itemTitle}>{translateRecommendation(language, item.id, "title", item.title)}</Text>
          <Text style={styles.itemBody}>{translateRecommendation(language, item.id, "action", item.action)}</Text>
        </Card>
      ))}

      <SectionTitle title={t(language, "evidence")} />
      <Card style={styles.evidenceCard}>
        <Evidence label={tx(language, "Latest AI diagnosis")} value={tx(language, latestScan.diagnosis)} />
        <Evidence label={tx(language, "Latest irrigation")} value={`${tx(language, irrigationEvents[0]?.type ?? "No cycle")} - ${tx(language, irrigationEvents[0]?.createdAt ?? "Pending")}`} />
        <Evidence label={tx(language, "Controller status")} value={`${device.connected ? t(language, "connected") : t(language, "offline")} - ${device.controllerMode}`} />
        <Evidence label={t(language, "maintenance")} value={`${completedTasks}/${maintenanceTasks.length} ${language === "es" ? "tareas completadas" : "tasks completed"}`} />
        <Evidence label={tx(language, "Crop target pH")} value={`${activeCrop.ranges.ph.min}-${activeCrop.ranges.ph.max}`} />
        <Evidence label={tx(language, "Care note")} value={tx(language, activeCrop.careTip)} />
      </Card>
    </Screen>
  );
}

function buildReportText(input: {
  action: string;
  crop: string;
  diagnosis: string;
  healthScore: number;
  language: string;
  maintenance: string;
  problem: string;
  recommendation: string;
  result: string;
  water: string;
}) {
  if (input.language === "es") {
    return `Reporte HydroSense IA\n\nCultivo: ${input.crop}\nSalud del sistema: ${input.healthScore}%\nAgua usada: ${input.water} L\nDiagnostico IA: ${input.diagnosis}\nMantenimiento: ${input.maintenance} tareas\n\nProblema:\n${input.problem}\n\nAccion:\n${input.action}\n\nResultado:\n${input.result}\n\nRecomendacion principal:\n${input.recommendation}`;
  }

  return `HydroSense IA Report\n\nCrop: ${input.crop}\nSystem health: ${input.healthScore}%\nWater used: ${input.water} L\nAI diagnosis: ${input.diagnosis}\nMaintenance: ${input.maintenance} tasks\n\nProblem:\n${input.problem}\n\nAction:\n${input.action}\n\nResult:\n${input.result}\n\nMain recommendation:\n${input.recommendation}`;
}

function buildReportHtml(reportText: string) {
  const escaped = reportText
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/\n/g, "<br />");

  return `
    <html>
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <style>
          body { font-family: Arial, sans-serif; padding: 28px; color: #17324D; }
          .header { border-bottom: 3px solid #20A67A; padding-bottom: 14px; margin-bottom: 24px; }
          h1 { color: #0877C9; margin: 0; font-size: 28px; }
          .tagline { color: #20A67A; font-weight: 700; margin-top: 6px; }
          .content { font-size: 14px; line-height: 1.55; }
        </style>
      </head>
      <body>
        <div class="header">
          <h1>HydroSense IA</h1>
          <div class="tagline">Smart water. Healthy crops. Better decisions.</div>
        </div>
        <div class="content">${escaped}</div>
      </body>
    </html>
  `;
}

function ReportMetric({ icon, label, value }: { icon: keyof typeof MaterialCommunityIcons.glyphMap; label: string; value: string }) {
  return (
    <Card style={styles.metricCard}>
      <MaterialCommunityIcons name={icon} size={22} color={theme.colors.secondary} />
      <Text style={styles.metricValue}>{value}</Text>
      <Text style={styles.metricLabel}>{label}</Text>
    </Card>
  );
}

function Evidence({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.evidenceRow}>
      <Text style={styles.evidenceLabel}>{label}</Text>
      <Text style={styles.evidenceValue}>{value}</Text>
    </View>
  );
}

function StoryLine({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.storyLine}>
      <Text style={styles.storyLabel}>{label}</Text>
      <Text style={styles.storyValue}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  brandRow: { alignItems: "center", flexDirection: "row", gap: 12 },
  logo: { borderRadius: 8, height: 64, width: 64 },
  reportHeader: { backgroundColor: "#EAF8F2", borderColor: "#CBEBDD", marginBottom: theme.spacing.md },
  reportTop: { alignItems: "center", flexDirection: "row", justifyContent: "space-between" },
  kicker: { color: theme.colors.secondary, fontSize: 12, fontWeight: "900", textTransform: "uppercase" },
  reportTitle: { color: theme.colors.text, fontSize: 20, fontWeight: "900", marginTop: 3 },
  statusPill: { backgroundColor: "#FFFFFF", borderRadius: 8, paddingHorizontal: 12, paddingVertical: 8 },
  statusPillText: { color: theme.colors.secondary, fontSize: 12, fontWeight: "900" },
  scoreRow: { alignItems: "center", flexDirection: "row", gap: 14, marginTop: theme.spacing.md },
  score: { color: theme.colors.text, fontSize: 48, fontWeight: "900" },
  heroText: { color: theme.colors.text, flex: 1, fontSize: 14, lineHeight: 21 },
  reportActions: { flexDirection: "row", gap: 10, marginTop: theme.spacing.md },
  actionButton: { flex: 1 },
  storyCard: { gap: 12, marginBottom: theme.spacing.md },
  storyLine: { backgroundColor: "#F4FAFE", borderRadius: 8, padding: 12 },
  storyLabel: { color: theme.colors.primary, fontSize: 12, fontWeight: "900", textTransform: "uppercase" },
  storyValue: { color: theme.colors.text, fontSize: 14, lineHeight: 20, marginTop: 4 },
  metricRow: { flexDirection: "row", gap: 10, marginBottom: theme.spacing.md },
  metricCard: { flex: 1, minHeight: 122 },
  metricValue: { color: theme.colors.text, fontSize: 17, fontWeight: "900", marginTop: 12 },
  metricLabel: { color: theme.colors.muted, fontSize: 11, fontWeight: "800", marginTop: 4 },
  itemCard: { marginBottom: theme.spacing.sm },
  itemTitle: { color: theme.colors.text, fontSize: 15, fontWeight: "900" },
  itemBody: { color: theme.colors.muted, fontSize: 13, lineHeight: 19, marginTop: 6 },
  evidenceCard: { gap: 12 },
  evidenceRow: { borderBottomColor: theme.colors.border, borderBottomWidth: 1, paddingBottom: 10 },
  evidenceLabel: { color: theme.colors.muted, fontSize: 12, fontWeight: "900" },
  evidenceValue: { color: theme.colors.text, fontSize: 14, lineHeight: 20, marginTop: 4 }
});
