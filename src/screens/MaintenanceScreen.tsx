import { MaterialCommunityIcons } from "@expo/vector-icons";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { Card } from "../components/Card";
import { Header } from "../components/Header";
import { Screen } from "../components/Screen";
import { theme } from "../constants/theme";
import { useHydroSense } from "../context/HydroSenseContext";
import { t, translateMaintenance, tx } from "../i18n/translations";

const severityColor = {
  info: theme.colors.primary,
  warning: theme.colors.warning,
  critical: theme.colors.critical
};

export function MaintenanceScreen() {
  const { language, maintenanceTasks, toggleMaintenanceTask } = useHydroSense();
  const completed = maintenanceTasks.filter((task) => task.completed).length;

  return (
    <Screen>
      <Header title={t(language, "maintenance")} subtitle={tx(language, "A classroom-ready checklist for keeping the hydroponic system reliable.")} />
      <Card style={styles.summaryCard}>
        <Text style={styles.summaryValue}>{completed}/{maintenanceTasks.length}</Text>
        <Text style={styles.summaryLabel}>{t(language, "completed")}</Text>
      </Card>

      {maintenanceTasks.map((task) => (
        <Pressable key={task.id} onPress={() => toggleMaintenanceTask(task.id)}>
          <Card style={styles.taskCard}>
            <View style={styles.row}>
              <View style={[styles.check, task.completed && styles.checkDone]}>
                <MaterialCommunityIcons name={task.completed ? "check" : "clock-outline"} size={22} color={task.completed ? "#FFFFFF" : severityColor[task.priority]} />
              </View>
              <View style={styles.textWrap}>
                <Text style={styles.title}>{translateMaintenance(language, task.id, "title") || task.title}</Text>
                <Text style={styles.description}>{translateMaintenance(language, task.id, "description") || task.description}</Text>
                <Text style={styles.meta}>{translateMaintenance(language, task.id, "cadence") || task.cadence} - {task.completed ? t(language, "completed") : t(language, "pending")}</Text>
              </View>
            </View>
          </Card>
        </Pressable>
      ))}
    </Screen>
  );
}

const styles = StyleSheet.create({
  summaryCard: { alignItems: "center", backgroundColor: "#EAF8F2", borderColor: "#CBEBDD", marginBottom: theme.spacing.md },
  summaryValue: { color: theme.colors.secondary, fontSize: 36, fontWeight: "900" },
  summaryLabel: { color: theme.colors.text, fontSize: 13, fontWeight: "900", marginTop: 2 },
  taskCard: { marginBottom: theme.spacing.sm },
  row: { alignItems: "center", flexDirection: "row", gap: 12 },
  check: { alignItems: "center", backgroundColor: "#F4FAFE", borderRadius: 8, height: 46, justifyContent: "center", width: 46 },
  checkDone: { backgroundColor: theme.colors.secondary },
  textWrap: { flex: 1 },
  title: { color: theme.colors.text, fontSize: 15, fontWeight: "900" },
  description: { color: theme.colors.muted, fontSize: 13, lineHeight: 18, marginTop: 3 },
  meta: { color: theme.colors.primary, fontSize: 12, fontWeight: "800", marginTop: 6 }
});
