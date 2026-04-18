import { User } from "../types";

export type AuthStackParamList = {
  Onboarding: undefined;
  Login: undefined;
};

export type RootTabParamList = {
  Dashboard: undefined;
  Monitoring: undefined;
  Irrigation: undefined;
  Scan: undefined;
  More: undefined;
};

export type MoreStackParamList = {
  MoreMenu: undefined;
  Assistant: undefined;
  AdminProfile: undefined;
  Pitch: undefined;
  Alerts: undefined;
  History: undefined;
  Report: undefined;
  Scenarios: undefined;
  Device: undefined;
  Maintenance: undefined;
  Settings: { user: User; onLogout: () => void };
};
