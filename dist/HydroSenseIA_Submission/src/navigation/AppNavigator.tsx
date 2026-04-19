import { MaterialCommunityIcons } from "@expo/vector-icons";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { ReactNode, useState } from "react";
import { Platform, StyleSheet, View } from "react-native";
import { AIAssistantModal } from "../components/AIAssistantModal";
import { FloatingAssistantButton } from "../components/FloatingAssistantButton";
import { theme } from "../constants/theme";
import { HydroSenseProvider, useHydroSense } from "../context/HydroSenseContext";
import { t } from "../i18n/translations";
import { DashboardScreen } from "../screens/DashboardScreen";
import { IrrigationScreen } from "../screens/IrrigationScreen";
import { MonitoringScreen } from "../screens/MonitoringScreen";
import { PlantScanScreen } from "../screens/PlantScanScreen";
import { User } from "../types";
import { MoreNavigator } from "./MoreNavigator";
import { RootTabParamList } from "./types";

const Tab = createBottomTabNavigator<RootTabParamList>();

const icons: Record<keyof RootTabParamList, keyof typeof MaterialCommunityIcons.glyphMap> = {
  Dashboard: "view-dashboard-outline",
  Monitoring: "chart-line",
  Irrigation: "water-pump",
  Scan: "leaf-circle-outline",
  More: "dots-grid"
};

interface Props {
  user: User;
  onLogout: () => void;
}

export function AppNavigator({ user, onLogout }: Props) {
  return (
    <HydroSenseProvider>
      <AppTabs user={user} onLogout={onLogout} />
    </HydroSenseProvider>
  );
}

function AppTabs({ user, onLogout }: Props) {
  const { language } = useHydroSense();
  const [assistantOpen, setAssistantOpen] = useState(false);

  return (
    <>
      <Tab.Navigator
        screenOptions={({ route }) => ({
          headerShown: false,
          tabBarLabel: route.name === "More" ? (language === "es" ? "Mas" : "More") : t(language, route.name.toLowerCase()),
          tabBarActiveTintColor: theme.colors.primary,
          tabBarInactiveTintColor: theme.colors.muted,
          tabBarLabelStyle: { fontSize: 11, fontWeight: "700" },
          tabBarStyle: {
            height: Platform.OS === "ios" ? 86 : 68,
            paddingTop: 8,
            paddingBottom: Platform.OS === "ios" ? 24 : 10,
            borderTopColor: theme.colors.border
          },
          tabBarIcon: ({ color, size }) => <MaterialCommunityIcons name={icons[route.name]} color={color} size={size} />
        })}
      >
        <Tab.Screen name="Dashboard">{() => <AssistantOverlay onOpenAssistant={() => setAssistantOpen(true)}><DashboardScreen user={user} /></AssistantOverlay>}</Tab.Screen>
        <Tab.Screen name="Monitoring">{() => <AssistantOverlay onOpenAssistant={() => setAssistantOpen(true)}><MonitoringScreen /></AssistantOverlay>}</Tab.Screen>
        <Tab.Screen name="Irrigation">{() => <AssistantOverlay onOpenAssistant={() => setAssistantOpen(true)}><IrrigationScreen /></AssistantOverlay>}</Tab.Screen>
        <Tab.Screen name="Scan">{() => <AssistantOverlay onOpenAssistant={() => setAssistantOpen(true)}><PlantScanScreen /></AssistantOverlay>}</Tab.Screen>
        <Tab.Screen
          name="More"
          listeners={({ navigation }) => ({
            tabPress: (event) => {
              event.preventDefault();
              navigation.navigate("More", { screen: "MoreMenu" });
            }
          })}
        >
          {() => <MoreNavigator user={user} onLogout={onLogout} />}
        </Tab.Screen>
      </Tab.Navigator>
      <AIAssistantModal visible={assistantOpen} onClose={() => setAssistantOpen(false)} />
    </>
  );
}

function AssistantOverlay({ children, onOpenAssistant }: { children: ReactNode; onOpenAssistant: () => void }) {
  return (
    <View style={styles.overlayContainer}>
      {children}
      <FloatingAssistantButton onPress={onOpenAssistant} />
    </View>
  );
}

const styles = StyleSheet.create({
  overlayContainer: {
    flex: 1
  }
});
