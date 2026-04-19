import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { Pressable, StyleSheet, Text } from "react-native";
import { AIAssistantPanel } from "../components/AIAssistantPanel";
import { Header } from "../components/Header";
import { Screen } from "../components/Screen";
import { theme } from "../constants/theme";

export function AIAssistantScreen() {
  const navigation = useNavigation<any>();

  return (
    <Screen>
      <Pressable onPress={() => navigation.navigate("MoreMenu")} style={styles.backButton}>
        <MaterialCommunityIcons name="arrow-left" color={theme.colors.primary} size={20} />
        <Text style={styles.backText}>Volver a Mas</Text>
      </Pressable>
      <Header title="AI Assistant" subtitle="Ask questions about crop health, irrigation, and sensor readings." />
      <AIAssistantPanel />
    </Screen>
  );
}

const styles = StyleSheet.create({
  backButton: { alignItems: "center", alignSelf: "flex-start", flexDirection: "row", gap: 6, marginBottom: theme.spacing.sm },
  backText: { color: theme.colors.primary, fontSize: 13, fontWeight: "900" }
});
