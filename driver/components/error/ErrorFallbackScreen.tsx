import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { StyleSheet, View } from "react-native";

import { ThemeText } from "@/components/primitives/ThemeText";
import ScreenLayout from "@/components/shared/layout/screen_layout";
import Button from "@/components/ui/button";
import { Theme, useTheme } from "@/src/theme";
import {
  horizontalScale,
  moderateScale,
  verticalScale,
} from "@/src/utils/scale";

type Props = {
  onRetry: () => void;
  onReload: () => void;
  error?: Error;
};

export default function ErrorFallbackScreen({
  onRetry,
  onReload,
  error,
}: Props) {
  const theme = useTheme();
  const styles = createStyles(theme);

  return (
    <ScreenLayout showAuthHeader showFooter={false} showBackButton={false}>
      <View style={styles.container}>
        {/* Icon */}
        <View style={styles.iconWrapper}>
          <Ionicons
            name="warning-outline"
            size={moderateScale(60)}
            color={"#FF4D4F"}
          />
        </View>

        {/* Title */}
        <ThemeText style={styles.title}>Something went wrong</ThemeText>

        {/* Description */}
        <ThemeText style={styles.subtitle}>
          We encountered an unexpected error. Please try again or reload the
          app.
        </ThemeText>

        {/* Error message (dev only) */}
        {__DEV__ && error && (
          <ThemeText style={styles.errorText}>{error.message}</ThemeText>
        )}

        {/* Buttons */}
        <View style={styles.buttonWrapper}>
          <Button title="Try Again" onPress={onRetry} size="medium" />

          <Button
            title="Reload App"
            onPress={onReload}
            variant="outline"
            size="medium"
          />
        </View>
      </View>
    </ScreenLayout>
  );
}

const createStyles = (theme: Theme) =>
  StyleSheet.create({
    container: {
      flex: 1,
      justifyContent: "center",
      alignItems: "center",
      paddingHorizontal: horizontalScale(24),
    },

    iconWrapper: {
      marginBottom: verticalScale(20),
    },

    title: {
      fontSize: moderateScale(22),
      fontWeight: "700",
      color: theme.colors.text.secondary,
      textAlign: "center",
      marginBottom: verticalScale(8),
    },

    subtitle: {
      fontSize: moderateScale(15),
      color: theme.colors.text.secondary,
      textAlign: "center",
      lineHeight: moderateScale(22),
      marginBottom: verticalScale(20),
      maxWidth: 320,
    },

    errorText: {
      fontSize: moderateScale(13),
      color: theme.colors.error || "red",
      textAlign: "center",
      marginBottom: verticalScale(20),
    },

    buttonWrapper: {
      width: "100%",
      gap: verticalScale(12),
    },
  });
