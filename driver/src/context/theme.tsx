import React, { createContext, useEffect, useMemo } from "react";
import { useColorScheme } from "react-native";
import { ThemeMode, useThemeStore } from "../../stores/themeStore";
import { createTheme, Theme } from "../theme";

interface ThemeContextType {
  theme: Theme;
  toggleTheme: () => void;
  setThemeMode: (mode: ThemeMode) => void;
}

export const ThemeContext = createContext<ThemeContextType>({
  theme: createTheme("light"),
  toggleTheme: () => {},
  setThemeMode: () => {},
});

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const deviceColorScheme = useColorScheme();

  const {
    mode: themeMode,
    systemPrefersDark,
    setSystemPrefersDark,
    setThemeMode,
    toggleTheme,
  } = useThemeStore();

  // ✅ update store only if changed (prevents infinite rerender loop)
  useEffect(() => {
    if (!deviceColorScheme) return;

    const isDark = deviceColorScheme === "dark";

    if (systemPrefersDark !== isDark) {
      setSystemPrefersDark(isDark);
    }
  }, [deviceColorScheme, systemPrefersDark, setSystemPrefersDark]);

  const resolvedMode = useMemo(() => {
    if (themeMode === "system") {
      return systemPrefersDark ? "dark" : "light";
    }
    return themeMode;
  }, [themeMode, systemPrefersDark]);

  const theme = useMemo(() => createTheme(resolvedMode), [resolvedMode]);

  const contextValue = useMemo(
    () => ({
      theme,
      toggleTheme,
      setThemeMode,
    }),
    [theme, toggleTheme, setThemeMode],
  );

  return (
    <ThemeContext.Provider value={contextValue}>
      {children}
    </ThemeContext.Provider>
  );
};
