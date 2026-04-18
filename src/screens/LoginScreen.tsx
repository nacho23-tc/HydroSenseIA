import { useState } from "react";
import { Image, KeyboardAvoidingView, Platform, StyleSheet, Text, TextInput, View } from "react-native";
import { Card } from "../components/Card";
import { Header } from "../components/Header";
import { PrimaryButton } from "../components/PrimaryButton";
import { Screen } from "../components/Screen";
import { theme } from "../constants/theme";
import { login } from "../services/authService";
import { User } from "../types";

interface Props {
  onLogin: (user: User) => void;
}

export function LoginScreen({ onLogin }: Props) {
  const [username, setUsername] = useState("admin");
  const [password, setPassword] = useState("admin123");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleLogin() {
    try {
      setError(null);
      setLoading(true);
      const user = await login(username, password);
      onLogin(user);
    } catch (loginError) {
      setError(loginError instanceof Error ? loginError.message : "No se pudo iniciar sesión.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <Screen>
      <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : undefined}>
        <View style={styles.loginBrand}>
          <Image source={require("../../assets/logo-hydrosense-ia.png")} style={styles.logo} />
          <Header title="Welcome to HydroSense IA" subtitle="Smart water, healthy crops, better decisions." />
        </View>
        <Card>
          <Text style={styles.label}>Admin user</Text>
          <TextInput value={username} onChangeText={setUsername} autoCapitalize="none" autoCorrect={false} placeholder="admin" style={styles.input} />

          <Text style={styles.label}>Password</Text>
          <TextInput value={password} onChangeText={setPassword} autoCapitalize="none" autoCorrect={false} placeholder="admin123" secureTextEntry style={styles.input} />

          {error ? <Text style={styles.error}>{error}</Text> : null}

          <PrimaryButton label="Enter dashboard" onPress={handleLogin} loading={loading} style={styles.button} />
          <Text style={styles.note}>Admin access protects irrigation control, crop monitoring, and system reports.</Text>
        </Card>
      </KeyboardAvoidingView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  loginBrand: { alignItems: "center", flexDirection: "row", gap: 12 },
  logo: { borderRadius: 8, height: 64, width: 64 },
  label: { color: theme.colors.text, fontSize: 13, fontWeight: "900", marginBottom: 8, marginTop: 8 },
  input: {
    backgroundColor: "#F4FAFE",
    borderColor: theme.colors.border,
    borderRadius: 8,
    borderWidth: 1,
    color: theme.colors.text,
    fontSize: 16,
    padding: 14
  },
  button: { marginTop: theme.spacing.lg },
  error: { color: theme.colors.critical, fontSize: 13, fontWeight: "800", marginTop: 12 },
  note: { color: theme.colors.muted, fontSize: 12, lineHeight: 18, marginTop: 12, textAlign: "center" }
});
