import { ThemeText } from "@/components/primitives/ThemeText";
import ThemeView from "@/components/primitives/ThemeView";
import ScreenLayout from "@/components/shared/layout/screen_layout";
import { ROUTES } from "@/constants/routes";
import { LocalizedStrings } from "@/src/i18n/localizedStrings";
import { Theme, useTheme } from "@/src/theme";
import {
  horizontalScale,
  moderateScale,
  verticalScale,
} from "@/src/utils/scale";
import { useJobStore } from "@/stores/jobStore";
import Ionicons from "@expo/vector-icons/Ionicons";
import { router } from "expo-router";
import React, { useCallback, useMemo, useState } from "react";
import { StyleSheet, TouchableOpacity, View } from "react-native";

import { useTranslation } from "react-i18next";

const AddOnNeededScreen = () => {
  const theme = useTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);
  const { setAddOnNeeded } = useJobStore();
  const { t } = useTranslation();

  const [selection, setSelection] = useState<"yes" | "no" | null>(null);

  // ✅ Common handler

  // const handleSelection = useCallback(async (value: "yes" | "no") => {
  //   setSelection(value);
  //
  //   const addOnNeeded = value === "yes";
  //
  //   try {
  //     await setAddOnNeeded(jobId, addOnNeeded);
  //
  //     if (addOnNeeded) {
  //       router.push(ROUTES.APP.ADDS_ON_IDENTIFIED);
  //     } else {
  //       router.push(ROUTES.APP.LOAD_STANDARD);
  //     }
  //   } catch (error) {
  //     showToast("error", "Failed to update");
  //   }
  // }, []);

  const handleSelection = useCallback((value: "yes" | "no") => {
    setSelection(value);

    if (value === "yes") {
      router.push(ROUTES.APP.ADDS_ON_IDENTIFIED);
    } else {
      router.push(ROUTES.APP.LOAD_STANDARD);
    }
  }, []);

  return (
    <ScreenLayout
      headerTitle={t(LocalizedStrings.DRIVER.ADDON_NEEDED.HEADER)}
      showAuthHeader
      showFooter
    >
      <ThemeView padded style={styles.container}>
        {/* Question */}
        <ThemeText style={styles.questionText}>
          {t(LocalizedStrings.DRIVER.ADDON_NEEDED.QUESTION)}
        </ThemeText>

        {/* Yes / No Buttons */}
        <View style={styles.optionRow}>
          <TouchableOpacity
            style={[
              styles.optionButton,
              selection === "yes" && styles.optionActive,
            ]}
            onPress={() => handleSelection("yes")}
          >
            <ThemeText
              style={[
                styles.optionText,
                selection === "yes" && styles.optionTextActive,
              ]}
            >
              {t(LocalizedStrings.DRIVER.ADDON_NEEDED.YES)}
            </ThemeText>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.optionButton,
              selection === "no" && styles.optionActive,
            ]}
            onPress={() => handleSelection("no")}
          >
            <ThemeText
              style={[
                styles.optionText,
                selection === "no" && styles.optionTextActive,
              ]}
            >
              {t(LocalizedStrings.DRIVER.ADDON_NEEDED.NO)}
            </ThemeText>
          </TouchableOpacity>
        </View>

        {/* Points */}
        <View style={styles.pointsContainer}>
          {t(LocalizedStrings.DRIVER.ADDON_NEEDED.POINTS, {
            returnObjects: true,
          }).map((point: string, index: number) => (
            <View key={index} style={styles.pointRow}>
              <Ionicons
                name="ellipse"
                size={6}
                color={theme.colors.text.secondary}
                style={{ marginTop: verticalScale(6) }}
              />
              <ThemeText style={styles.pointText}>{point}</ThemeText>
            </View>
          ))}
        </View>
      </ThemeView>
    </ScreenLayout>
  );
};

const createStyles = (theme: Theme) =>
  StyleSheet.create({
    container: {
      flex: 1,
      paddingTop: verticalScale(40),
      gap: verticalScale(24),
    },
    questionText: {
      fontSize: moderateScale(24),
      fontWeight: "600",
      color: theme.colors.text.secondary,
      lineHeight: moderateScale(32),
    },
    optionRow: {
      flexDirection: "row",
      justifyContent: "space-between",
      gap: horizontalScale(12),
    },
    optionButton: {
      flex: 1,
      height: verticalScale(44),
      borderRadius: moderateScale(30),
      borderWidth: 1,
      borderColor: theme.colors.text.secondary,
      justifyContent: "center",
      alignItems: "center",
      backgroundColor: "transparent",
    },
    optionActive: {
      backgroundColor: "#FA6600",
      borderColor: "#FA6600",
    },
    optionText: {
      fontSize: moderateScale(14),
      color: theme.colors.text.secondary,
      fontWeight: "500",
    },
    optionTextActive: {
      color: "#fff",
      fontWeight: "600",
    },
    pointsContainer: {
      marginTop: verticalScale(10),
      gap: verticalScale(10),
    },
    pointRow: {
      flexDirection: "row",
      alignItems: "flex-start",
      gap: horizontalScale(8),
    },
    pointText: {
      flex: 1,
      fontSize: moderateScale(16),
      color: theme.colors.text.secondary,
      lineHeight: moderateScale(18),
    },
  });

export default AddOnNeededScreen;
