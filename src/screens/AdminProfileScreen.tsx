import { useState } from "react";
import { StyleSheet, Switch, Text, View } from "react-native";
import { Card } from "../components/Card";
import { Header } from "../components/Header";
import { PrimaryButton } from "../components/PrimaryButton";
import { Screen } from "../components/Screen";
import { SectionTitle } from "../components/SectionTitle";
import { theme } from "../constants/theme";
import { useHydroSense } from "../context/HydroSenseContext";
import { User } from "../types";

interface Props {
  user: User;
  onLogout: () => void;
}

export function AdminProfileScreen({ user, onLogout }: Props) {
  const { auditLog, device, language } = useHydroSense();
  const [autoLock, setAutoLock] = useState(true);

  return (
    <Screen>
      <Header title={language === "es" ? "Perfil admin" : "Admin Profile"} subtitle={language === "es" ? "Sesion, seguridad ligera y bitacora del sistema." : "Session, light security, and system action log."} />

      <Card style={styles.profileCard}>
        <Text style={styles.name}>{user.name}</Text>
        <Text style={styles.meta}>
          {user.role} - {user.school}
        </Text>
        <View style={styles.sessionPill}>
          <Text style={styles.sessionText}>{language === "es" ? "Admin session activa" : "Active admin session"}</Text>
        </View>
      </Card>

      <SectionTitle title={language === "es" ? "Seguridad" : "Security"} />
      <Card style={styles.securityCard}>
        <View style={styles.row}>
          <View style={styles.textWrap}>
            <Text style={styles.title}>{language === "es" ? "Bloqueo automatico" : "Auto lock"}</Text>
            <Text style={styles.description}>{language === "es" ? "Recomendado para proteger controles de riego y reportes." : "Recommended to protect irrigation controls and reports."}</Text>
          </View>
          <Switch value={autoLock} onValueChange={setAutoLock} thumbColor="#FFFFFF" trackColor={{ false: theme.colors.border, true: theme.colors.secondary }} />
        </View>
        <Info label={language === "es" ? "Controlador" : "Controller"} value={`${device.connected ? "Online" : "Offline"} - ${device.controllerMode}`} />
        <Info label={language === "es" ? "Ultima actividad" : "Last activity"} value={auditLog[0]?.createdAt ?? "Just now" } />
      </Card>

      <SectionTitle title={language === "es" ? "Bitacora de acciones" : "Action Log"} />
      {auditLog.length ? (
        auditLog.slice(0, 12).map((item) => (
          <Card key={item.id} style={styles.logCard}>
            <Text style={styles.logTitle}>{item.action}</Text>
            <Text style={styles.logDetail}>{item.detail}</Text>
            <Text style={styles.logTime}>{item.createdAt}</Text>
          </Card>
        ))
      ) : (
        <Card>
          <Text style={styles.description}>{language === "es" ? "Aun no hay acciones registradas." : "No actions recorded yet."}</Text>
        </Card>
      )}

      <PrimaryButton label={language === "es" ? "Cerrar sesion" : "Log out"} onPress={onLogout} variant="danger" style={styles.logout} />
    </Screen>
  );
}

function Info({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.infoRow}>
      <Text style={styles.infoLabel}>{label}</Text>
      <Text style={styles.infoValue}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  profileCard: { marginBottom: theme.spacing.md },
  name: { color: theme.colors.text, fontSize: 24, fontWeight: "900" },
  meta: { color: theme.colors.muted, fontSize: 13, marginTop: 4 },
  sessionPill: { alignSelf: "flex-start", backgroundColor: "#EAF8F2", borderRadius: 8, marginTop: 14, paddingHorizontal: 12, paddingVertical: 8 },
  sessionText: { color: theme.colors.secondary, fontSize: 12, fontWeight: "900" },
  securityCard: { gap: 14 },
  row: { alignItems: "center", flexDirection: "row", justifyContent: "space-between" },
  textWrap: { flex: 1, paddingRight: 12 },
  title: { color: theme.colors.text, fontSize: 15, fontWeight: "900" },
  description: { color: theme.colors.muted, fontSize: 13, lineHeight: 19, marginTop: 4 },
  infoRow: { borderTopColor: theme.colors.border, borderTopWidth: 1, paddingTop: 12 },
  infoLabel: { color: theme.colors.muted, fontSize: 12, fontWeight: "900" },
  infoValue: { color: theme.colors.text, fontSize: 14, fontWeight: "800", marginTop: 3 },
  logCard: { marginBottom: theme.spacing.sm },
  logTitle: { color: theme.colors.text, fontSize: 15, fontWeight: "900" },
  logDetail: { color: theme.colors.muted, fontSize: 13, lineHeight: 19, marginTop: 4 },
  logTime: { color: theme.colors.primary, fontSize: 12, fontWeight: "800", marginTop: 8 },
  logout: { marginTop: theme.spacing.md }
});
