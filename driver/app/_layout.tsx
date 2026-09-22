import ErrorBoundary from "@/components/error/ErrorBoundary";
import { AppToast, showToast } from "@/components/ui/Toast";
import { getCsrfToken } from "@/services/api/auth";
import { setCSRFToken } from "@/services/storage/mmkvStorage";
import { LanguageProvider } from "@/src/context/language";
import { ThemeProvider } from "@/src/context/theme";
import { useThemeStore } from "@/stores/themeStore";
import { ActionSheetProvider } from "@expo/react-native-action-sheet";
import {
  DarkTheme,
  DefaultTheme,
  ThemeProvider as ThemeProviderNative,
} from "@react-navigation/native";
import { Stack } from "expo-router";
import { useEffect, useMemo } from "react";
import "react-native-reanimated";

export default function RootLayout() {
  const { mode: themeMode, systemPrefersDark } = useThemeStore();

  const activeTheme =
    themeMode === "system" ? (systemPrefersDark ? "dark" : "light") : themeMode;

  useEffect(() => {
    const fetchCSRF = async () => {
      try {
        const response = await getCsrfToken();

        const token = response?.data?.csrfToken;

        if (!token) {
          showToast("error", "No internet connection");
          return;
        }
        setCSRFToken(token);
      } catch (error: any) {
        console.log("CSRF Fetch Failed:", error?.message);
        showToast("error", "No internet connection");
      }
    };

    fetchCSRF();
  }, []);

  const themeValue = useMemo(
    () => (activeTheme === "dark" ? DarkTheme : DefaultTheme),
    [activeTheme],
  );

  const stackOptions = useMemo(
    () => ({
      headerShown: false,
    }),
    [],
  );

  return (
    <ThemeProviderNative value={themeValue}>
      <LanguageProvider>
        <ActionSheetProvider>
          <ThemeProvider>
            <ErrorBoundary>
              <Stack screenOptions={stackOptions}>
                <Stack.Screen name="(auth)" />
              </Stack>
            </ErrorBoundary>
          </ThemeProvider>
        </ActionSheetProvider>
      </LanguageProvider>

      <AppToast />
    </ThemeProviderNative>
  );
}
