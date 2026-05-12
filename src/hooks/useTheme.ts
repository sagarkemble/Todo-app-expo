import React from "react";
import { useColorScheme } from "react-native";
import { darkTheme, lightTheme } from "../theme";

const useTheme = () => {
  const colorScheme = useColorScheme();
  const systemTheme = colorScheme === "dark" ? "dark" : "light";

  const [themeMode, setThemeMode] = React.useState<"light" | "dark">(
    systemTheme,
  );

  const theme = themeMode === "dark" ? darkTheme : lightTheme;

  return {
    theme,
    themeMode,
    setThemeMode,
  };
};

export default useTheme;
