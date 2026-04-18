import { StyleSheet, Text, View } from "react-native";
import { theme } from "../constants/theme";

interface Props {
  title: string;
  values: number[];
  labels: string[];
  color?: string;
  suffix?: string;
}

export function SimpleChart({ title, values, labels, color = theme.colors.primary, suffix = "" }: Props) {
  const max = Math.max(...values, 1);

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.current}>
          {values[values.length - 1]}
          {suffix}
        </Text>
      </View>
      <View style={styles.chart}>
        {values.map((value, index) => (
          <View key={`${title}-${labels[index]}`} style={styles.barWrap}>
            <View style={[styles.bar, { height: `${Math.max(18, (value / max) * 100)}%`, backgroundColor: color }]} />
            <Text style={styles.label}>{labels[index]}</Text>
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { marginTop: 4 },
  header: { alignItems: "center", flexDirection: "row", justifyContent: "space-between" },
  title: { color: theme.colors.text, fontSize: 14, fontWeight: "900" },
  current: { color: theme.colors.primary, fontSize: 14, fontWeight: "900" },
  chart: { alignItems: "flex-end", flexDirection: "row", gap: 8, height: 120, marginTop: theme.spacing.md },
  barWrap: { alignItems: "center", flex: 1, height: "100%", justifyContent: "flex-end" },
  bar: { borderRadius: 8, width: "100%" },
  label: { color: theme.colors.muted, fontSize: 10, marginTop: 6 }
});
