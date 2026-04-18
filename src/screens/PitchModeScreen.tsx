import { MaterialCommunityIcons } from "@expo/vector-icons";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { useMemo, useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { Card } from "../components/Card";
import { Header } from "../components/Header";
import { PrimaryButton } from "../components/PrimaryButton";
import { Screen } from "../components/Screen";
import { SectionTitle } from "../components/SectionTitle";
import { theme } from "../constants/theme";
import { useHydroSense } from "../context/HydroSenseContext";
import { t, tx } from "../i18n/translations";
import { MoreStackParamList } from "../navigation/types";
import { startIrrigationCycle } from "../services/irrigationService";

interface Props {
  navigation: NativeStackNavigationProp<MoreStackParamList, "Pitch">;
}

type PitchStepId = "stable" | "simulate" | "recommendation" | "irrigation" | "report" | "share";

interface PitchStep {
  id: PitchStepId;
  icon: keyof typeof MaterialCommunityIcons.glyphMap;
  titleEn: string;
  titleEs: string;
  bodyEn: string;
  bodyEs: string;
}

const steps: PitchStep[] = [
  {
    id: "stable",
    icon: "check-decagram-outline",
    titleEn: "Start with a stable system",
    titleEs: "Iniciar con sistema estable",
    bodyEn: "Reset the demo so judges see normal conditions before the problem appears.",
    bodyEs: "Reinicia la demo para que el jurado vea condiciones normales antes del problema."
  },
  {
    id: "simulate",
    icon: "waves-arrow-up",
    titleEn: "Simulate low water level",
    titleEs: "Simular bajo nivel de agua",
    bodyEn: "Trigger a realistic reservoir issue that updates sensors, alerts, and recommendations.",
    bodyEs: "Activa una falla realista del deposito que cambia sensores, alertas y recomendaciones."
  },
  {
    id: "recommendation",
    icon: "lightbulb-on-outline",
    titleEn: "Show the smart recommendation",
    titleEs: "Mostrar recomendacion inteligente",
    bodyEn: "Explain why HydroSense IA recommends refilling the tank before the next cycle.",
    bodyEs: "Explica por que HydroSense IA recomienda rellenar el tanque antes del siguiente ciclo."
  },
  {
    id: "irrigation",
    icon: "water-pump",
    titleEn: "Run corrective irrigation",
    titleEs: "Ejecutar riego correctivo",
    bodyEn: "Create a manual irrigation event and improve the simulated water level.",
    bodyEs: "Crea un evento de riego manual y mejora el nivel de agua simulado."
  },
  {
    id: "report",
    icon: "file-chart-outline",
    titleEn: "Open the report",
    titleEs: "Abrir reporte",
    bodyEn: "Review the problem, action, result, evidence, and current crop status.",
    bodyEs: "Revisa problema, accion, resultado, evidencia y estado actual del cultivo."
  },
  {
    id: "share",
    icon: "share-variant-outline",
    titleEn: "Share the report",
    titleEs: "Compartir reporte",
    bodyEn: "Use the export button in Report to share the summary as text.",
    bodyEs: "Usa el boton de exportar en Reporte para compartir el resumen como texto."
  }
];

export function PitchModeScreen({ navigation }: Props) {
  const { addIrrigationEvent, applyScenario, language, recommendations } = useHydroSense();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [completed, setCompleted] = useState<Record<PitchStepId, boolean>>({} as Record<PitchStepId, boolean>);
  const [running, setRunning] = useState(false);
  const current = steps[currentIndex];
  const completedCount = steps.filter((step) => completed[step.id]).length;
  const progress = Math.round((completedCount / steps.length) * 100);
  const mainRecommendation = recommendations[0];

  const actionLabel = useMemo(() => {
    if (language === "es") {
      return current.id === "report" || current.id === "share" ? "Abrir reporte" : current.id === "recommendation" ? "Marcar explicado" : "Ejecutar paso";
    }
    return current.id === "report" || current.id === "share" ? "Open report" : current.id === "recommendation" ? "Mark explained" : "Run step";
  }, [current.id, language]);

  async function runStep() {
    setRunning(true);

    if (current.id === "stable") {
      applyScenario("stable");
    }

    if (current.id === "simulate") {
      applyScenario("low-water");
    }

    if (current.id === "irrigation") {
      const event = await startIrrigationCycle();
      addIrrigationEvent(event);
    }

    if (current.id === "report" || current.id === "share") {
      navigation.navigate("Report");
    }

    setCompleted((state) => ({ ...state, [current.id]: true }));
    setRunning(false);
    if (currentIndex < steps.length - 1 && current.id !== "report" && current.id !== "share") {
      setCurrentIndex((value) => value + 1);
    }
  }

  function goNext() {
    setCurrentIndex((value) => Math.min(steps.length - 1, value + 1));
  }

  function goBack() {
    setCurrentIndex((value) => Math.max(0, value - 1));
  }

  return (
    <Screen>
      <Header
        title={t(language, "pitchMode")}
        subtitle={language === "es" ? "Flujo guiado para validar el sistema paso a paso." : "Guided flow to validate the system step by step."}
      />

      <Card style={styles.heroCard}>
        <View style={styles.progressRow}>
          <Text style={styles.progressText}>{progress}%</Text>
          <Text style={styles.progressLabel}>{language === "es" ? "progreso" : "progress"}</Text>
        </View>
        <View style={styles.progressTrack}>
          <View style={[styles.progressFill, { width: `${progress}%` }]} />
        </View>
      </Card>

      <Card style={styles.stepCard}>
        <View style={styles.stepHeader}>
          <View style={styles.iconWrap}>
            <MaterialCommunityIcons name={current.icon} size={30} color={theme.colors.primary} />
          </View>
          <View style={styles.stepTextWrap}>
            <Text style={styles.stepCounter}>
              {language === "es" ? "Paso" : "Step"} {currentIndex + 1} / {steps.length}
            </Text>
            <Text style={styles.stepTitle}>{language === "es" ? current.titleEs : current.titleEn}</Text>
          </View>
        </View>
        <Text style={styles.stepBody}>{language === "es" ? current.bodyEs : current.bodyEn}</Text>

        {current.id === "recommendation" && mainRecommendation ? (
          <View style={styles.recommendationBox}>
            <Text style={styles.recommendationLabel}>{t(language, "smartRecommendations")}</Text>
            <Text style={styles.recommendationText}>{tx(language, mainRecommendation.action)}</Text>
          </View>
        ) : null}

        <PrimaryButton label={actionLabel} onPress={runStep} loading={running} style={styles.actionButton} />
        <View style={styles.navRow}>
          <Pressable onPress={goBack} disabled={currentIndex === 0} style={[styles.navButton, currentIndex === 0 && styles.navButtonDisabled]}>
            <Text style={styles.navText}>{language === "es" ? "Anterior" : "Back"}</Text>
          </Pressable>
          <Pressable onPress={goNext} disabled={currentIndex === steps.length - 1} style={[styles.navButton, currentIndex === steps.length - 1 && styles.navButtonDisabled]}>
            <Text style={styles.navText}>{language === "es" ? "Siguiente" : "Next"}</Text>
          </Pressable>
        </View>
      </Card>

      <SectionTitle title={language === "es" ? "Guion completo" : "Full Script"} />
      {steps.map((step, index) => (
        <Pressable key={step.id} onPress={() => setCurrentIndex(index)}>
          <View style={[styles.timelineFrame, current.id === step.id && styles.timelineItemActive]}>
            <Card style={styles.timelineItem}>
              <View style={styles.timelineRow}>
                <View style={[styles.timelineDot, completed[step.id] && styles.timelineDotDone]}>
                  <Text style={styles.timelineNumber}>{completed[step.id] ? "✓" : index + 1}</Text>
                </View>
                <View style={styles.timelineText}>
                  <Text style={styles.timelineTitle}>{language === "es" ? step.titleEs : step.titleEn}</Text>
                  <Text style={styles.timelineBody}>{language === "es" ? step.bodyEs : step.bodyEn}</Text>
                </View>
              </View>
            </Card>
          </View>
        </Pressable>
      ))}
    </Screen>
  );
}

const styles = StyleSheet.create({
  heroCard: { backgroundColor: "#EAF8F2", borderColor: "#CBEBDD", marginBottom: theme.spacing.md },
  progressRow: { alignItems: "baseline", flexDirection: "row", gap: 8 },
  progressText: { color: theme.colors.secondary, fontSize: 34, fontWeight: "900" },
  progressLabel: { color: theme.colors.text, fontSize: 13, fontWeight: "900" },
  progressTrack: { backgroundColor: "#FFFFFF", borderRadius: 8, height: 10, marginTop: 12, overflow: "hidden" },
  progressFill: { backgroundColor: theme.colors.secondary, borderRadius: 8, height: "100%" },
  stepCard: { marginBottom: theme.spacing.md },
  stepHeader: { alignItems: "center", flexDirection: "row", gap: 12 },
  iconWrap: { alignItems: "center", backgroundColor: "#F4FAFE", borderRadius: 8, height: 58, justifyContent: "center", width: 58 },
  stepTextWrap: { flex: 1 },
  stepCounter: { color: theme.colors.primary, fontSize: 12, fontWeight: "900", textTransform: "uppercase" },
  stepTitle: { color: theme.colors.text, fontSize: 20, fontWeight: "900", marginTop: 3 },
  stepBody: { color: theme.colors.text, fontSize: 14, lineHeight: 21, marginTop: 14 },
  recommendationBox: { backgroundColor: "#F4FAFE", borderRadius: 8, marginTop: 14, padding: 12 },
  recommendationLabel: { color: theme.colors.primary, fontSize: 12, fontWeight: "900" },
  recommendationText: { color: theme.colors.text, fontSize: 13, lineHeight: 19, marginTop: 4 },
  actionButton: { marginTop: theme.spacing.md },
  navRow: { flexDirection: "row", gap: 10, marginTop: 10 },
  navButton: { alignItems: "center", borderColor: theme.colors.border, borderRadius: 8, borderWidth: 1, flex: 1, padding: 12 },
  navButtonDisabled: { opacity: 0.45 },
  navText: { color: theme.colors.primary, fontSize: 13, fontWeight: "900" },
  timelineFrame: { borderRadius: 8, marginBottom: theme.spacing.sm },
  timelineItem: {},
  timelineItemActive: { borderColor: theme.colors.primary, borderWidth: 2 },
  timelineRow: { flexDirection: "row", gap: 12 },
  timelineDot: { alignItems: "center", backgroundColor: "#EAF5FC", borderRadius: 8, height: 34, justifyContent: "center", width: 34 },
  timelineDotDone: { backgroundColor: theme.colors.secondary },
  timelineNumber: { color: theme.colors.text, fontSize: 13, fontWeight: "900" },
  timelineText: { flex: 1 },
  timelineTitle: { color: theme.colors.text, fontSize: 15, fontWeight: "900" },
  timelineBody: { color: theme.colors.muted, fontSize: 12, lineHeight: 18, marginTop: 3 }
});
