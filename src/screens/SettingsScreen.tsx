import { Pressable, StyleSheet, Switch, Text, View } from "react-native";
import { Card } from "../components/Card";
import { Header } from "../components/Header";
import { PrimaryButton } from "../components/PrimaryButton";
import { Screen } from "../components/Screen";
import { SectionTitle } from "../components/SectionTitle";
import { theme } from "../constants/theme";
import { useHydroSense } from "../context/HydroSenseContext";
import { cropProfiles } from "../data/cropProfiles";
import { usePreferences } from "../hooks/usePreferences";
import { t, translateCrop, tx } from "../i18n/translations";
import { AppLanguage, User } from "../types";

interface Props {
  user: User;
  onLogout: () => void;
}

export function SettingsScreen({ user, onLogout }: Props) {
  const { activeCropId, language, liveSimulationEnabled, setActiveCropId, setLanguage, setLiveSimulationEnabled } = useHydroSense();
  const { metricUnits, notifications, setMetricUnits, setNotifications } = usePreferences();

  return (
    <Screen>
      <Header title={tx(language, "Settings")} subtitle={tx(language, "Configure the demo experience and view integration notes.")} />

      <Card>
        <Text style={styles.name}>{user.name}</Text>
        <Text style={styles.meta}>
          {tx(language, user.role)} - {user.school}
        </Text>
      </Card>

      <SectionTitle title={t(language, "preferences")} />
      <Card style={styles.cardGap}>
        <View>
          <Text style={styles.settingTitle}>{t(language, "language")}</Text>
          <View style={styles.languageRow}>
            {(["en", "es"] as AppLanguage[]).map((item) => (
              <Pressable key={item} onPress={() => setLanguage(item)} style={[styles.languageOption, language === item && styles.languageOptionSelected]}>
                <Text style={[styles.languageText, language === item && styles.languageTextSelected]}>{item === "en" ? t(language, "english") : t(language, "spanish")}</Text>
              </Pressable>
            ))}
          </View>
        </View>
        <SettingRow title={tx(language, "Notifications")} description={tx(language, "Receive alerts for pH, water level, and plant stress.")} value={notifications} onValueChange={setNotifications} />
        <SettingRow title={tx(language, "Metric units")} description={tx(language, "Use Celsius, liters, and centimeters for class labs.")} value={metricUnits} onValueChange={setMetricUnits} />
        <SettingRow title={tx(language, "Live sensor simulation")} description={tx(language, "Animate sensor values every few seconds during demos.")} value={liveSimulationEnabled} onValueChange={setLiveSimulationEnabled} />
      </Card>

      <SectionTitle title={t(language, "cropProfile")} />
      <Card style={styles.cardGap}>
        {cropProfiles.map((crop) => (
          <Pressable key={crop.id} onPress={() => setActiveCropId(crop.id)} style={[styles.cropOption, activeCropId === crop.id && styles.cropOptionSelected]}>
            <View style={styles.cropTextWrap}>
              <Text style={[styles.cropTitle, activeCropId === crop.id && styles.cropTitleSelected]}>{translateCrop(language, crop.name)}</Text>
              <Text style={[styles.cropDescription, activeCropId === crop.id && styles.cropDescriptionSelected]}>
                pH {crop.ranges.ph.min}-{crop.ranges.ph.max} - EC {crop.ranges.ec.min}-{crop.ranges.ec.max}
              </Text>
            </View>
            <Text style={[styles.cropStatus, activeCropId === crop.id && styles.cropStatusSelected]}>{activeCropId === crop.id ? tx(language, "Active") : tx(language, "Select")}</Text>
          </Pressable>
        ))}
      </Card>

      <SectionTitle title={tx(language, "System Information")} />
      <Card>
        <Info label={t(language, "controller")} value="Mock ESP32 Hydroponic Kit" />
        <Info label={tx(language, "Sensor refresh")} value={tx(language, "Every 30 seconds in production")} />
        <Info label={tx(language, "AI service")} value={tx(language, "Local mock diagnosis engine")} />
        <Info label={tx(language, "App version")} value="1.0.0 MVP" />
      </Card>

      <SectionTitle title={tx(language, "About HydroSense IA")} />
      <Card>
        <Text style={styles.about}>
          {language === "es"
            ? "HydroSense IA ayuda a estudiantes a aprender agricultura sostenible conectando datos de sensores, decisiones de riego y analisis de salud vegetal en un flujo movil."
            : "HydroSense IA helps students learn sustainable agriculture by connecting sensor data, irrigation decisions, and plant health analysis in one mobile workflow."}
        </Text>
      </Card>

      <PrimaryButton label={tx(language, "Log out")} onPress={onLogout} variant="danger" style={styles.logout} />
    </Screen>
  );
}

function SettingRow({ title, description, value, onValueChange }: { title: string; description: string; value: boolean; onValueChange: (value: boolean) => void }) {
  return (
    <View style={styles.settingRow}>
      <View style={styles.settingText}>
        <Text style={styles.settingTitle}>{title}</Text>
        <Text style={styles.settingDescription}>{description}</Text>
      </View>
      <Switch value={value} onValueChange={onValueChange} thumbColor="#FFFFFF" trackColor={{ false: theme.colors.border, true: theme.colors.secondary }} />
    </View>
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
  name: { color: theme.colors.text, fontSize: 20, fontWeight: "900" },
  meta: { color: theme.colors.muted, fontSize: 13, marginTop: 4 },
  cardGap: { gap: 18 },
  settingRow: { alignItems: "center", flexDirection: "row", gap: 12, justifyContent: "space-between" },
  settingText: { flex: 1 },
  settingTitle: { color: theme.colors.text, fontSize: 15, fontWeight: "900" },
  settingDescription: { color: theme.colors.muted, fontSize: 12, lineHeight: 18, marginTop: 3 },
  infoRow: { borderBottomColor: theme.colors.border, borderBottomWidth: 1, paddingVertical: 11 },
  infoLabel: { color: theme.colors.muted, fontSize: 12, fontWeight: "800" },
  infoValue: { color: theme.colors.text, fontSize: 14, fontWeight: "800", marginTop: 3 },
  about: { color: theme.colors.text, fontSize: 14, lineHeight: 21 },
  cropOption: {
    alignItems: "center",
    borderColor: theme.colors.border,
    borderRadius: 8,
    borderWidth: 1,
    flexDirection: "row",
    justifyContent: "space-between",
    padding: 12
  },
  cropOptionSelected: { backgroundColor: "#EAF8F2", borderColor: theme.colors.secondary },
  cropTextWrap: { flex: 1, paddingRight: 10 },
  cropTitle: { color: theme.colors.text, fontSize: 15, fontWeight: "900" },
  cropTitleSelected: { color: theme.colors.secondary },
  cropDescription: { color: theme.colors.muted, fontSize: 12, marginTop: 3 },
  cropDescriptionSelected: { color: theme.colors.text },
  cropStatus: { color: theme.colors.muted, fontSize: 12, fontWeight: "900" },
  cropStatusSelected: { color: theme.colors.secondary },
  languageRow: { flexDirection: "row", gap: 10, marginTop: 10 },
  languageOption: { alignItems: "center", borderColor: theme.colors.border, borderRadius: 8, borderWidth: 1, flex: 1, padding: 12 },
  languageOptionSelected: { backgroundColor: theme.colors.primary, borderColor: theme.colors.primary },
  languageText: { color: theme.colors.muted, fontSize: 13, fontWeight: "900" },
  languageTextSelected: { color: "#FFFFFF" },
  logout: { marginTop: theme.spacing.lg }
});
