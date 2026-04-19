import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { AlertsScreen } from "../screens/AlertsScreen";
import { AIAssistantScreen } from "../screens/AIAssistantScreen";
import { AdminProfileScreen } from "../screens/AdminProfileScreen";
import { DeviceScreen } from "../screens/DeviceScreen";
import { HistoryScreen } from "../screens/HistoryScreen";
import { MaintenanceScreen } from "../screens/MaintenanceScreen";
import { MoreMenuScreen } from "../screens/MoreMenuScreen";
import { PitchModeScreen } from "../screens/PitchModeScreen";
import { ReportScreen } from "../screens/ReportScreen";
import { ScenariosScreen } from "../screens/ScenariosScreen";
import { SettingsScreen } from "../screens/SettingsScreen";
import { User } from "../types";
import { MoreStackParamList } from "./types";

const Stack = createNativeStackNavigator<MoreStackParamList>();

interface Props {
  user: User;
  onLogout: () => void;
}

export function MoreNavigator({ user, onLogout }: Props) {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="MoreMenu" component={MoreMenuScreen} />
      <Stack.Screen name="Assistant" component={AIAssistantScreen} />
      <Stack.Screen name="AdminProfile">{() => <AdminProfileScreen user={user} onLogout={onLogout} />}</Stack.Screen>
      <Stack.Screen name="Pitch" component={PitchModeScreen} />
      <Stack.Screen name="Report" component={ReportScreen} />
      <Stack.Screen name="Scenarios" component={ScenariosScreen} />
      <Stack.Screen name="Alerts" component={AlertsScreen} />
      <Stack.Screen name="History" component={HistoryScreen} />
      <Stack.Screen name="Device" component={DeviceScreen} />
      <Stack.Screen name="Maintenance" component={MaintenanceScreen} />
      <Stack.Screen name="Settings">{() => <SettingsScreen user={user} onLogout={onLogout} />}</Stack.Screen>
    </Stack.Navigator>
  );
}
