import { StyleSheet, Text, View } from "react-native";
import { theme } from "../constants/theme";

interface Props {
  title: string;
  action?: string;
}

export function SectionTitle({ title, action }: Props) {
  return (
    <View style={styles.row}>
      <Text style={styles.title}>{title}</Text>
      {action ? <Text style={styles.action}>{action}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: theme.spacing.sm,
    marginTop: theme.spacing.sm
  },
  title: { color: theme.colors.text, fontSize: 17, fontWeight: "900" },
  action: { color: theme.colors.primary, fontSize: 13, fontWeight: "800" }
});
