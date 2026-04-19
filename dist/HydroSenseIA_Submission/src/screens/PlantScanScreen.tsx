import * as ImagePicker from "expo-image-picker";
import { useEffect, useState } from "react";
import { Image, StyleSheet, Text, View } from "react-native";
import { Card } from "../components/Card";
import { Header } from "../components/Header";
import { PrimaryButton } from "../components/PrimaryButton";
import { Screen } from "../components/Screen";
import { SectionTitle } from "../components/SectionTitle";
import { theme } from "../constants/theme";
import { useHydroSense } from "../context/HydroSenseContext";
import { t, tx } from "../i18n/translations";
import { analyzePlantImage } from "../services/aiPlantService";
import { AIScanResult, SensorStatus } from "../types";

const progressSteps = ["Image quality", "Leaf color", "Turgor", "Spot detection", "Water stress"];

const statusColor: Record<SensorStatus, string> = {
  normal: theme.colors.success,
  warning: theme.colors.warning,
  critical: theme.colors.critical
};

export function PlantScanScreen() {
  const { addPlantScan, language } = useHydroSense();
  const [imageUri, setImageUri] = useState<string | null>(null);
  const [result, setResult] = useState<AIScanResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [activeStep, setActiveStep] = useState(progressSteps[0]);
  const [message, setMessage] = useState(tx(language, "Choose or capture a plant photo to run the AI analysis."));

  useEffect(() => {
    setMessage(tx(language, "Choose or capture a plant photo to run the AI analysis."));
  }, [language]);

  async function chooseImage() {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permission.granted) {
      setMessage(tx(language, "Gallery permission is required to choose a plant image."));
      return;
    }

    const response = await ImagePicker.launchImageLibraryAsync({ allowsEditing: true, aspect: [4, 3], quality: 0.8 });
    if (!response.canceled) {
      setImageUri(response.assets[0].uri);
      setResult(null);
      setProgress(0);
      setMessage(tx(language, "Image ready. Run analysis when the leaf area is clearly visible."));
    }
  }

  async function takePhoto() {
    const permission = await ImagePicker.requestCameraPermissionsAsync();
    if (!permission.granted) {
      setMessage(tx(language, "Camera permission is required to take a plant photo."));
      return;
    }

    const response = await ImagePicker.launchCameraAsync({ allowsEditing: true, aspect: [4, 3], quality: 0.8 });
    if (!response.canceled) {
      setImageUri(response.assets[0].uri);
      setResult(null);
      setProgress(0);
      setMessage(tx(language, "Photo captured. Run analysis to receive a recommendation."));
    }
  }

  async function analyze() {
    if (!imageUri) {
      setMessage(tx(language, "Select or capture a plant image first."));
      return;
    }

    setLoading(true);
    setResult(null);
    setProgress(8);
    setMessage(language === "es" ? "Procesando imagen con IA..." : "Processing image with AI...");

    for (let index = 0; index < progressSteps.length; index += 1) {
      setActiveStep(progressSteps[index]);
      setProgress(Math.round(((index + 1) / progressSteps.length) * 82));
      await new Promise((resolve) => setTimeout(resolve, 260));
    }

    const scan = await analyzePlantImage(imageUri);
    setProgress(100);
    setResult(scan);
    addPlantScan(scan);
    setLoading(false);
    setMessage(
      scan.analysisMode === "backend"
        ? language === "es"
          ? "Analisis completado desde la API de IA."
          : "Analysis completed from the AI API."
        : language === "es"
          ? "Analisis completado en modo local."
          : "Analysis completed in local mode."
    );
  }

  return (
    <Screen>
      <Header title={t(language, "aiPlantScan")} subtitle={language === "es" ? "Analisis visual de salud vegetal con factores detectados." : "Visual plant-health analysis with detected factors."} />

      <Card>
        {imageUri ? (
          <Image source={{ uri: imageUri }} style={styles.preview} />
        ) : (
          <View style={styles.emptyPreview}>
            <Text style={styles.emptyText}>{t(language, "plantPreview")}</Text>
          </View>
        )}

        {loading || progress > 0 ? (
          <View style={styles.analysisBox}>
            <Text style={styles.analysisTitle}>{language === "es" ? "Procesando imagen con IA" : "Processing image with AI"}</Text>
            <View style={styles.progressTrack}>
              <View style={[styles.progressFill, { width: `${progress}%` }]} />
            </View>
            <Text style={styles.analysisStep}>
              {activeStep} · {progress}%
            </Text>
          </View>
        ) : null}

        <View style={styles.buttonRow}>
          <PrimaryButton label={t(language, "gallery")} onPress={chooseImage} variant="secondary" style={styles.flexButton} />
          <PrimaryButton label={t(language, "camera")} onPress={takePhoto} variant="secondary" style={styles.flexButton} />
        </View>
        <PrimaryButton label={t(language, "analyzePlant")} onPress={analyze} loading={loading} disabled={!imageUri} style={styles.analyzeButton} />
        <Text style={styles.message}>{message}</Text>
      </Card>

      {result ? (
        <>
          <Card style={styles.resultCard}>
            <Text style={styles.resultLabel}>{t(language, "diagnosis")}</Text>
            <Text style={styles.resultTitle}>{tx(language, result.diagnosis)}</Text>
            <Text style={styles.confidence}>
              {result.confidence}% {tx(language, "confidence")}
            </Text>
            {result.analysisSource ? (
              <View style={styles.sourceBadge}>
                <Text style={styles.sourceText}>{language === "es" ? "Fuente" : "Source"}: {result.analysisSource}</Text>
              </View>
            ) : null}
            <Text style={styles.recommendation}>{tx(language, result.recommendation)}</Text>
          </Card>

          <SectionTitle title={language === "es" ? "Factores detectados" : "Detected Factors"} />
          {result.factors?.map((factor) => (
            <Card key={factor.id} style={styles.factorCard}>
              <View style={styles.factorRow}>
                <View>
                  <Text style={styles.factorLabel}>{translateFactor(language, factor.label)}</Text>
                  <Text style={styles.factorValue}>{translateFactor(language, factor.value)}</Text>
                </View>
                <View style={[styles.factorBadge, { backgroundColor: `${statusColor[factor.status]}18` }]}>
                  <Text style={[styles.factorConfidence, { color: statusColor[factor.status] }]}>{factor.confidence}%</Text>
                </View>
              </View>
            </Card>
          ))}

          <Card style={styles.agronomicCard}>
            <Text style={styles.resultLabel}>{language === "es" ? "Recomendacion agronomica" : "Agronomic Recommendation"}</Text>
            <Text style={styles.recommendation}>{result.agronomicRecommendation}</Text>
          </Card>
        </>
      ) : null}
    </Screen>
  );
}

function translateFactor(language: string, text: string) {
  if (language !== "es") {
    return text;
  }

  const map: Record<string, string> = {
    "Leaf color": "Color de hoja",
    Turgor: "Turgencia",
    Spots: "Manchas",
    "Water stress probability": "Probabilidad de estres hidrico",
    "Uniform green": "Verde uniforme",
    "Slight dullness": "Ligera opacidad",
    "Irregular tone": "Tono irregular",
    "Firm posture": "Postura firme",
    "Mild droop": "Caida ligera",
    "Visible marks": "Marcas visibles",
    "No severe spotting": "Sin manchas severas",
    Elevated: "Elevada",
    Moderate: "Moderada",
    Low: "Baja",
    "On-device simulation model": "Modelo local del dispositivo"
  };

  return map[text] ?? text;
}

const styles = StyleSheet.create({
  preview: { backgroundColor: "#DDECF5", borderRadius: 8, height: 240, width: "100%" },
  emptyPreview: { alignItems: "center", backgroundColor: "#EAF5FC", borderColor: theme.colors.border, borderRadius: 8, borderWidth: 1, height: 240, justifyContent: "center" },
  emptyText: { color: theme.colors.muted, fontWeight: "800" },
  analysisBox: { backgroundColor: "#F4FAFE", borderRadius: 8, marginTop: theme.spacing.md, padding: 12 },
  analysisTitle: { color: theme.colors.primary, fontSize: 13, fontWeight: "900" },
  progressTrack: { backgroundColor: "#FFFFFF", borderRadius: 8, height: 10, marginTop: 10, overflow: "hidden" },
  progressFill: { backgroundColor: theme.colors.secondary, borderRadius: 8, height: "100%" },
  analysisStep: { color: theme.colors.muted, fontSize: 12, fontWeight: "800", marginTop: 8 },
  buttonRow: { flexDirection: "row", gap: 10, marginTop: theme.spacing.md },
  flexButton: { flex: 1 },
  analyzeButton: { marginTop: 10 },
  message: { color: theme.colors.muted, fontSize: 13, lineHeight: 19, marginTop: 12, textAlign: "center" },
  resultCard: { marginTop: theme.spacing.md },
  resultLabel: { color: theme.colors.muted, fontSize: 12, fontWeight: "900" },
  resultTitle: { color: theme.colors.secondary, fontSize: 24, fontWeight: "900", marginTop: 4 },
  confidence: { color: theme.colors.primary, fontSize: 15, fontWeight: "900", marginTop: 8 },
  sourceBadge: { alignSelf: "flex-start", backgroundColor: "#EAF5FC", borderRadius: 8, marginTop: 10, paddingHorizontal: 10, paddingVertical: 7 },
  sourceText: { color: theme.colors.primary, fontSize: 12, fontWeight: "900" },
  recommendation: { color: theme.colors.text, fontSize: 14, lineHeight: 21, marginTop: 10 },
  factorCard: { marginBottom: theme.spacing.sm },
  factorRow: { alignItems: "center", flexDirection: "row", justifyContent: "space-between" },
  factorLabel: { color: theme.colors.text, fontSize: 15, fontWeight: "900" },
  factorValue: { color: theme.colors.muted, fontSize: 13, marginTop: 3 },
  factorBadge: { borderRadius: 8, paddingHorizontal: 12, paddingVertical: 8 },
  factorConfidence: { fontSize: 13, fontWeight: "900" },
  agronomicCard: { backgroundColor: "#EAF8F2", borderColor: "#CBEBDD", marginTop: theme.spacing.sm }
});
