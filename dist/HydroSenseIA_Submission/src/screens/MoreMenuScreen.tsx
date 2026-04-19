import { MaterialCommunityIcons } from "@expo/vector-icons";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { Card } from "../components/Card";
import { Header } from "../components/Header";
import { Screen } from "../components/Screen";
import { theme } from "../constants/theme";
import { useHydroSense } from "../context/HydroSenseContext";
import { t, tx } from "../i18n/translations";
import { MoreStackParamList } from "../navigation/types";

interface Props {
  navigation: NativeStackNavigationProp<MoreStackParamList, "MoreMenu">;
}

const items: Array<{
  route: keyof Omit<MoreStackParamList, "MoreMenu" | "Settings">;
  icon: keyof typeof MaterialCommunityIcons.glyphMap;
  labelKey: string;
  description: string;
}> = [
  { route: "Assistant", icon: "robot-outline", labelKey: "assistant", description: "Ask the AI assistant about sensors, crops, and actions." },
  { route: "AdminProfile", icon: "shield-account-outline", labelKey: "adminProfile", description: "Review admin session, security, and action log." },
  { route: "Pitch", icon: "presentation-play", labelKey: "pitchMode", description: "Guided operating flow for system validation." },
  { route: "Report", icon: "file-chart-outline", labelKey: "report", description: "Presentation-ready report and export summary." },
  { route: "Scenarios", icon: "play-circle-outline", labelKey: "scenarios", description: "Control demo situations for the pitch." },
  { route: "Alerts", icon: "bell-alert-outline", labelKey: "alerts", description: "Warnings and recommended actions." },
  { route: "History", icon: "history", labelKey: "history", description: "Irrigation events and plant scan evidence." },
  { route: "Device", icon: "chip", labelKey: "device", description: "Controller connection and mock API status." },
  { route: "Maintenance", icon: "clipboard-check-outline", labelKey: "maintenance", description: "Classroom maintenance checklist." }
];

export function MoreMenuScreen({ navigation }: Props) {
  const { language } = useHydroSense();

  return (
    <Screen>
      <Header title={language === "es" ? "Mas" : "More"} subtitle={language === "es" ? "Herramientas del sistema, reportes y configuracion." : "System tools, reports, and configuration."} />
      {items.map((item) => (
        <Pressable key={item.route} onPress={() => navigation.navigate(item.route as never)}>
          <Card style={styles.itemCard}>
            <View style={styles.row}>
              <View style={styles.iconWrap}>
                <MaterialCommunityIcons name={item.icon} size={24} color={theme.colors.primary} />
              </View>
              <View style={styles.textWrap}>
                <Text style={styles.title}>{t(language, item.labelKey)}</Text>
                <Text style={styles.description}>{tx(language, item.description)}</Text>
              </View>
              <MaterialCommunityIcons name="chevron-right" size={24} color={theme.colors.muted} />
            </View>
          </Card>
        </Pressable>
      ))}
      <Pressable onPress={() => navigation.navigate("Settings" as never)}>
        <Card style={styles.settingsCard}>
          <View style={styles.row}>
            <View style={styles.iconWrap}>
              <MaterialCommunityIcons name="cog-outline" size={24} color={theme.colors.secondary} />
            </View>
            <View style={styles.textWrap}>
              <Text style={styles.title}>{t(language, "settings")}</Text>
              <Text style={styles.description}>{tx(language, "Configure the demo experience and view integration notes.")}</Text>
            </View>
            <MaterialCommunityIcons name="chevron-right" size={24} color={theme.colors.muted} />
          </View>
        </Card>
      </Pressable>
    </Screen>
  );
}

const styles = StyleSheet.create({
  itemCard: { marginBottom: theme.spacing.sm },
  settingsCard: { backgroundColor: "#EAF8F2", borderColor: "#CBEBDD", marginTop: theme.spacing.sm },
  row: { alignItems: "center", flexDirection: "row", gap: 12 },
  iconWrap: { alignItems: "center", backgroundColor: "#F4FAFE", borderRadius: 8, height: 44, justifyContent: "center", width: 44 },
  textWrap: { flex: 1 },
  title: { color: theme.colors.text, fontSize: 16, fontWeight: "900" },
  description: { color: theme.colors.muted, fontSize: 13, lineHeight: 18, marginTop: 3 }
});
