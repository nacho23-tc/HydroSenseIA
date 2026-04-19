import { MaterialCommunityIcons } from "@expo/vector-icons";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Platform } from "react-native";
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

  return (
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
      <Tab.Screen name="Dashboard">{() => <DashboardScreen user={user} />}</Tab.Screen>
      <Tab.Screen name="Monitoring" component={MonitoringScreen} />
      <Tab.Screen name="Irrigation" component={IrrigationScreen} />
      <Tab.Screen name="Scan" component={PlantScanScreen} />
      <Tab.Screen name="More">{() => <MoreNavigator user={user} onLogout={onLogout} />}</Tab.Screen>
    </Tab.Navigator>
  );
}
