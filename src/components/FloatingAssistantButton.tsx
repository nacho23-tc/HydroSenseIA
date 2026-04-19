import { MaterialCommunityIcons } from "@expo/vector-icons";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { theme } from "../constants/theme";

interface Props {
  onPress: () => void;
}

export function FloatingAssistantButton({ onPress }: Props) {
  return (
    <View pointerEvents="box-none" style={styles.wrapper}>
      <Pressable onPress={onPress} style={({ pressed }) => [styles.button, pressed && styles.pressed]}>
        <MaterialCommunityIcons name="robot-happy-outline" color="#FFFFFF" size={24} />
        <Text style={styles.label}>IA</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    bottom: 82,
    position: "absolute",
    right: 18,
    zIndex: 20
  },
  button: {
    alignItems: "center",
    backgroundColor: theme.colors.primary,
    borderColor: "rgba(255,255,255,0.7)",
    borderRadius: 8,
    borderWidth: 1,
    elevation: 6,
    flexDirection: "row",
    gap: 6,
    paddingHorizontal: 14,
    paddingVertical: 12,
    shadowColor: "#0B5CAD",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.22,
    shadowRadius: 10
  },
  label: {
    color: "#FFFFFF",
    fontSize: 13,
    fontWeight: "900"
  },
  pressed: {
    opacity: 0.86,
    transform: [{ scale: 0.98 }]
  }
});
