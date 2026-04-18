import { NavigationContainer } from "@react-navigation/native";
import { StatusBar } from "expo-status-bar";
import { useEffect, useState } from "react";
import { ActivityIndicator, StyleSheet, View } from "react-native";
import { theme } from "./src/constants/theme";
import { AppNavigator } from "./src/navigation/AppNavigator";
import { AuthNavigator } from "./src/navigation/AuthNavigator";
import { clearStoredUser, getStoredUser, storeUser } from "./src/services/storageService";
import { User } from "./src/types";

export default function App() {
  const [user, setUser] = useState<User | null>(null);
  const [hydrating, setHydrating] = useState(true);

  useEffect(() => {
    getStoredUser()
      .then((storedUser) => {
        if (storedUser) {
          setUser(storedUser);
        }
      })
      .finally(() => setHydrating(false));
  }, []);

  async function handleLogin(nextUser: User) {
    setUser(nextUser);
    await storeUser(nextUser);
  }

  async function handleLogout() {
    setUser(null);
    await clearStoredUser();
  }

  if (hydrating) {
    return (
      <View style={styles.loading}>
        <ActivityIndicator color={theme.colors.primary} size="large" />
      </View>
    );
  }

  return (
    <NavigationContainer>
      <StatusBar style="dark" backgroundColor={theme.colors.background} />
      {user ? <AppNavigator user={user} onLogout={handleLogout} /> : <AuthNavigator onLogin={handleLogin} />}
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  loading: {
    alignItems: "center",
    backgroundColor: theme.colors.background,
    flex: 1,
    justifyContent: "center"
  }
});
