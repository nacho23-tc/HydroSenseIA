import { MaterialCommunityIcons } from "@expo/vector-icons";
import { StyleSheet, Text, View } from "react-native";
import { theme } from "../constants/theme";

interface Props {
  title: string;
  message: string;
}

export function AlertBanner({ title, message }: Props) {
  return (
    <View style={styles.container}>
      <MaterialCommunityIcons name="alert-circle-outline" size={24} color={theme.colors.critical} />
      <View style={styles.textWrap}>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.message}>{message}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    backgroundColor: "#FFF3F3",
    borderColor: "#FFD3D3",
    borderRadius: 8,
    borderWidth: 1,
    flexDirection: "row",
    gap: 12,
    marginBottom: theme.spacing.md,
    padding: theme.spacing.md
  },
  textWrap: { flex: 1 },
  title: { color: theme.colors.critical, fontSize: 14, fontWeight: "900" },
  message: { color: theme.colors.text, fontSize: 13, lineHeight: 18, marginTop: 2 }
});
