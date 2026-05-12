import useCurrentPage from "@/hooks/useCurrentPage";
import useStorage from "@/hooks/useStorage";
import useTheme from "@/hooks/useTheme";
import CreateTodo from "@/pages/CreateTodo";
import Onboarding from "@/pages/Onboarding";
import ViewTodo from "@/pages/ViewTodo";
import { StatusBar } from "expo-status-bar";
import { StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Index() {
  const { theme, themeMode, setThemeMode } = useTheme();
  const { currentPage, setCurrentPage } = useCurrentPage();
  const { storage, setStorage } = useStorage();

  const sharedProps = {
    currentPage,
    setCurrentPage,
    storage,
    setStorage,
    theme,
    themeMode,
    setThemeMode,
  };

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: theme.background }]}
    >
      <StatusBar style={themeMode === "dark" ? "light" : "dark"} />
      {currentPage === "viewTodo" && <ViewTodo {...sharedProps} />}
      {currentPage === "createTodo" && <CreateTodo {...sharedProps} />}
      {currentPage === "onboarding" && <Onboarding {...sharedProps} />}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
