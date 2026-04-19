import { MaterialCommunityIcons } from "@expo/vector-icons";
import { Modal, Pressable, StyleSheet, Text, View } from "react-native";
import { theme } from "../constants/theme";
import { AIAssistantPanel } from "./AIAssistantPanel";

interface Props {
  visible: boolean;
  onClose: () => void;
}

export function AIAssistantModal({ visible, onClose }: Props) {
  return (
    <Modal animationType="fade" transparent visible={visible} onRequestClose={onClose}>
      <View style={styles.backdrop}>
        <Pressable style={styles.backdropPressable} onPress={onClose} />
        <View style={styles.window}>
          <View style={styles.header}>
            <View>
              <Text style={styles.title}>AI Assistant</Text>
              <Text style={styles.subtitle}>Preguntale sobre sensores, riego y cultivo.</Text>
            </View>
            <Pressable onPress={onClose} style={styles.closeButton}>
              <MaterialCommunityIcons name="close" color={theme.colors.text} size={22} />
            </Pressable>
          </View>
          <AIAssistantPanel compact />
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    backgroundColor: "rgba(15, 35, 48, 0.28)",
    flex: 1,
    justifyContent: "flex-end",
    padding: 14
  },
  backdropPressable: {
    ...StyleSheet.absoluteFillObject
  },
  window: {
    backgroundColor: theme.colors.surface,
    borderColor: theme.colors.border,
    borderRadius: 8,
    borderWidth: 1,
    elevation: 12,
    maxHeight: "82%",
    padding: theme.spacing.md,
    shadowColor: "#0F2330",
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.22,
    shadowRadius: 18
  },
  header: {
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: theme.spacing.md
  },
  title: {
    color: theme.colors.text,
    fontSize: 18,
    fontWeight: "900"
  },
  subtitle: {
    color: theme.colors.muted,
    fontSize: 12,
    fontWeight: "700",
    marginTop: 3
  },
  closeButton: {
    alignItems: "center",
    backgroundColor: "#F4FAFE",
    borderRadius: 8,
    height: 38,
    justifyContent: "center",
    width: 38
  }
});
