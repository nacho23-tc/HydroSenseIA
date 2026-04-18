import { TextStyle, ViewStyle } from "react-native";

export const theme = {
  colors: {
    background: "#F7FBFF",
    surface: "#FFFFFF",
    surfaceAlt: "#ECF8F3",
    primary: "#0877C9",
    primaryDark: "#065D9D",
    secondary: "#20A67A",
    accent: "#57C7FF",
    text: "#17324D",
    muted: "#6A7F91",
    border: "#D7E7F2",
    warning: "#F5A524",
    critical: "#D64545",
    success: "#1B9E66"
  },
  spacing: { xs: 6, sm: 10, md: 16, lg: 22, xl: 30 },
  radius: { sm: 8, md: 8, lg: 8 }
};

export const shadow: ViewStyle = {
  shadowColor: "#08324F",
  shadowOffset: { width: 0, height: 8 },
  shadowOpacity: 0.08,
  shadowRadius: 14,
  elevation: 3
};

export const heading: TextStyle = {
  color: theme.colors.text,
  fontSize: 24,
  fontWeight: "800"
};
