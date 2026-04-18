import { MaterialCommunityIcons } from "@expo/vector-icons";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { Image, StyleSheet, Text, View } from "react-native";
import { Card } from "../components/Card";
import { PrimaryButton } from "../components/PrimaryButton";
import { Screen } from "../components/Screen";
import { theme } from "../constants/theme";
import { AuthStackParamList } from "../navigation/types";

type Props = NativeStackScreenProps<AuthStackParamList, "Onboarding">;

export function OnboardingScreen({ navigation }: Props) {
  return (
    <Screen>
      <View style={styles.hero}>
        <Image source={require("../../assets/logo-hydrosense-ia.png")} style={styles.logoImage} />
        <Text style={styles.title}>HydroSense IA</Text>
        <Text style={styles.subtitle}>Smart hydroponic monitoring, irrigation, and AI plant care for classrooms and small growers.</Text>
      </View>

      <Card style={styles.card}>
        <Feature icon="chart-line" title="Monitor conditions" text="Track pH, humidity, water level, temperature, and pump status from one dashboard." />
        <Feature icon="water-pump" title="Control irrigation" text="Switch between automatic and manual watering with clear status feedback." />
        <Feature icon="leaf-circle-outline" title="Scan plant health" text="Use image-based AI simulation to explain plant stress and recommendations." />
      </Card>

      <PrimaryButton label="Start" onPress={() => navigation.navigate("Login")} style={styles.button} />
    </Screen>
  );
}

function Feature({ icon, title, text }: { icon: keyof typeof MaterialCommunityIcons.glyphMap; title: string; text: string }) {
  return (
    <View style={styles.feature}>
      <MaterialCommunityIcons name={icon} size={26} color={theme.colors.secondary} />
      <View style={styles.featureText}>
        <Text style={styles.featureTitle}>{title}</Text>
        <Text style={styles.featureBody}>{text}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  hero: { alignItems: "center", marginBottom: 24, marginTop: 24 },
  logoImage: { borderRadius: 8, height: 132, width: 132 },
  title: { color: theme.colors.text, fontSize: 34, fontWeight: "900", marginTop: 18 },
  subtitle: { color: theme.colors.muted, fontSize: 16, lineHeight: 23, marginTop: 8, textAlign: "center" },
  card: { gap: 18 },
  feature: { flexDirection: "row", gap: 14 },
  featureText: { flex: 1 },
  featureTitle: { color: theme.colors.text, fontSize: 15, fontWeight: "900" },
  featureBody: { color: theme.colors.muted, fontSize: 13, lineHeight: 19, marginTop: 2 },
  button: { marginTop: theme.spacing.lg }
});
