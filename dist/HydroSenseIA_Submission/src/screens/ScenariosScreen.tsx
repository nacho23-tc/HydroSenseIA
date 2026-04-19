import { MaterialCommunityIcons } from "@expo/vector-icons";
import { StyleSheet, Text, View } from "react-native";
import { Card } from "../components/Card";
import { Header } from "../components/Header";
import { PrimaryButton } from "../components/PrimaryButton";
import { Screen } from "../components/Screen";
import { SectionTitle } from "../components/SectionTitle";
import { theme } from "../constants/theme";
import { demoScenarios } from "../data/demoScenarios";
import { useHydroSense } from "../context/HydroSenseContext";
import { t, translateScenario } from "../i18n/translations";
import { DemoScenarioId } from "../types";

export function ScenariosScreen() {
  const { activeScenario, activeScenarioId, applyScenario, language } = useHydroSense();

  return (
    <Screen>
      <Header title={t(language, "scenarios")} subtitle="Control the story during a live pitch without waiting for real hardware failures." />

      <Card style={styles.activeCard}>
        <Text style={styles.kicker}>{t(language, "activeScenario")}</Text>
        <Text style={styles.activeTitle}>{translateScenario(language, activeScenario.id, "title") || activeScenario.title}</Text>
        <Text style={styles.activeText}>{translateScenario(language, activeScenario.id, "description") || activeScenario.description}</Text>
      </Card>

      <SectionTitle title={t(language, "demoLibrary")} />
      {demoScenarios.map((scenario) => (
        <Card key={scenario.id} style={styles.scenarioCard}>
          <View style={styles.row}>
            <View style={styles.iconWrap}>
              <MaterialCommunityIcons name={scenario.icon as keyof typeof MaterialCommunityIcons.glyphMap} size={26} color={theme.colors.primary} />
            </View>
            <View style={styles.textWrap}>
              <Text style={styles.title}>{translateScenario(language, scenario.id, "title") || scenario.title}</Text>
              <Text style={styles.description}>{translateScenario(language, scenario.id, "description") || scenario.description}</Text>
            </View>
          </View>
          <View style={styles.storyBox}>
            <Story label={t(language, "problem")} value={translateScenario(language, scenario.id, "problem") || scenario.problem} />
            <Story label={t(language, "action")} value={translateScenario(language, scenario.id, "action") || scenario.action} />
            <Story label={t(language, "result")} value={translateScenario(language, scenario.id, "result") || scenario.result} />
          </View>
          <PrimaryButton
            label={activeScenarioId === scenario.id ? "Active" : t(language, "applyScenario")}
            onPress={() => applyScenario(scenario.id as DemoScenarioId)}
            variant={activeScenarioId === scenario.id ? "secondary" : "primary"}
            style={styles.button}
          />
        </Card>
      ))}
    </Screen>
  );
}

function Story({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.storyRow}>
      <Text style={styles.storyLabel}>{label}</Text>
      <Text style={styles.storyValue}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  activeCard: { backgroundColor: "#EAF8F2", borderColor: "#CBEBDD", marginBottom: theme.spacing.md },
  kicker: { color: theme.colors.secondary, fontSize: 12, fontWeight: "900", textTransform: "uppercase" },
  activeTitle: { color: theme.colors.text, fontSize: 24, fontWeight: "900", marginTop: 4 },
  activeText: { color: theme.colors.text, fontSize: 13, lineHeight: 19, marginTop: 6 },
  scenarioCard: { marginBottom: theme.spacing.md },
  row: { alignItems: "center", flexDirection: "row", gap: 12 },
  iconWrap: { alignItems: "center", backgroundColor: "#EAF5FC", borderRadius: 8, height: 46, justifyContent: "center", width: 46 },
  textWrap: { flex: 1 },
  title: { color: theme.colors.text, fontSize: 16, fontWeight: "900" },
  description: { color: theme.colors.muted, fontSize: 13, lineHeight: 18, marginTop: 3 },
  storyBox: { backgroundColor: "#F4FAFE", borderRadius: 8, gap: 8, marginTop: 12, padding: 12 },
  storyRow: { gap: 2 },
  storyLabel: { color: theme.colors.primary, fontSize: 11, fontWeight: "900", textTransform: "uppercase" },
  storyValue: { color: theme.colors.text, fontSize: 13, lineHeight: 18 },
  button: { marginTop: 12 }
});
