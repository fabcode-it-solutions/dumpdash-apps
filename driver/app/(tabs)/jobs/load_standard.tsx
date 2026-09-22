import { ThemeText } from "@/components/primitives/ThemeText";
import ThemeView from "@/components/primitives/ThemeView";
import ScreenLayout from "@/components/shared/layout/screen_layout";
import Button from "@/components/ui/button";
import { ROUTES } from "@/constants/routes";
import { Theme, useTheme } from "@/src/theme";
import { moderateScale, verticalScale } from "@/src/utils/scale";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { useMemo } from "react";
import { StyleSheet, View } from "react-native";

const LoadStandardsScreen = () => {
  const theme = useTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);

  const standards = [
    {
      title: "Load reasonably",
      description: "Distribute and secure items properly.",
    },
    {
      title: "Compress trash",
      description: "Condense bags and loose debris.",
    },
    {
      title: "Break down and empty boxes",
      description: "Flatten and dispose of packaging.",
    },
  ];

  const tools = ["Dolly", "Broom"];

  const onContinue = () => {
    router.push(ROUTES.APP.TRUCK_LOADED_PHOTOS); // change route if needed
  };

  return (
    <ScreenLayout showAuthHeader headerTitle="Loading Standards" showFooter>
      <ThemeView padded style={styles.container}>
        {/* Main Title */}
        <ThemeText style={styles.mainTitle}>Follow These Standards:</ThemeText>

        {/* Standards List (Using Map + Bullet Icon) */}
        <View style={styles.standardsContainer}>
          {standards.map((item, index) => (
            <View key={index} style={styles.standardRow}>
              <Ionicons
                name="ellipse"
                size={6}
                color={theme.colors.text.secondary}
                style={{ marginTop: 8 }}
              />
              <View style={styles.standardContent}>
                <ThemeText style={styles.standardTitle}>{item.title}</ThemeText>
                <ThemeText style={styles.standardDescription}>
                  {item.description}
                </ThemeText>
              </View>
            </View>
          ))}
        </View>

        {/* Tools Required Box */}
        <View style={styles.toolsBox}>
          <ThemeText style={styles.toolsTitle}>Tools Required</ThemeText>

          {tools.map((tool, index) => (
            <View key={index} style={styles.toolRow}>
              <Ionicons
                name="ellipse"
                size={6}
                color={theme.colors.text.primary}
                style={{ marginTop: 6 }}
              />
              <ThemeText style={styles.toolText}>{tool}</ThemeText>
            </View>
          ))}
        </View>

        {/* Continue Button */}
        <Button
          title="Continue"
          onPress={onContinue}
          size="large"
          fullWidth
          style={{ marginTop: verticalScale(30) }}
        />
      </ThemeView>
    </ScreenLayout>
  );
};

const createStyles = (theme: Theme) =>
  StyleSheet.create({
    container: {
      flex: 1,
      paddingTop: verticalScale(40),
    },

    mainTitle: {
      fontSize: moderateScale(24),
      fontWeight: "600",
      color: theme.colors.text.secondary,
      marginBottom: verticalScale(20),
      lineHeight: moderateScale(32),
    },

    standardsContainer: {
      gap: verticalScale(18),
    },

    standardRow: {
      flexDirection: "row",
      alignItems: "flex-start",
      gap: 8,
    },

    standardContent: {
      flex: 1,
    },

    standardTitle: {
      fontSize: moderateScale(16),
      fontWeight: "600",
      color: theme.colors.text.secondary,
    },

    standardDescription: {
      fontSize: moderateScale(12),
      color: theme.colors.text.secondary,
      lineHeight: moderateScale(18),
      marginTop: verticalScale(4),
    },

    toolsBox: {
      marginTop: verticalScale(30),
      backgroundColor: "#F5F5F5",
      borderRadius: moderateScale(10),
      padding: moderateScale(16),
    },

    toolsTitle: {
      fontSize: moderateScale(16),
      fontWeight: "600",
      marginBottom: verticalScale(12),
      color: theme.colors.text.primary,
    },

    toolRow: {
      flexDirection: "row",
      alignItems: "flex-start",
      gap: 8,
      marginBottom: verticalScale(8),
    },

    toolText: {
      fontSize: moderateScale(14),
      color: theme.colors.text.primary,
    },
  });

export default LoadStandardsScreen;
