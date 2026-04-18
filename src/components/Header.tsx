import { StyleSheet, Text, View } from "react-native";
import { heading, theme } from "../constants/theme";

interface Props {
  title: string;
  subtitle?: string;
}

export function Header({ title, subtitle }: Props) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>{title}</Text>
      {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { marginBottom: theme.spacing.md },
  title: { ...heading },
  subtitle: { color: theme.colors.muted, fontSize: 14, lineHeight: 20, marginTop: 4 }
});
