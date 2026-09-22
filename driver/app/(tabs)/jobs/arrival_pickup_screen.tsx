import { ThemeText } from "@/components/primitives/ThemeText";
import ScreenLayout from "@/components/shared/layout/screen_layout";
import Button from "@/components/ui/button";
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
import { router, useLocalSearchParams } from "expo-router";
import React, { useMemo } from "react";
import { useTranslation } from "react-i18next";
import { StyleSheet, View } from "react-native";

const ArrivalPickupScreen = () => {
  const theme = useTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);
  const { jobId } = useLocalSearchParams<{ jobId: string }>();
  const { checkInJob } = useJobStore();
  const { t } = useTranslation();

  const handleCheckin = () => {
    console.log("Check In");
    router.push(ROUTES.APP.PICKUP_PHOTO);
  };

  return (
    <ScreenLayout
      headerTitle={t(LocalizedStrings.DRIVER.ARRIVAL_PICKUP.HEADER)}
      showAuthHeader
      showFooter={true}
    >
      <View style={styles.container}>
        {/* Location Detected Box */}
        <View style={styles.successBox}>
          <Ionicons
            name="checkmark-circle"
            size={28}
            color="#FA6600"
            style={{ marginRight: horizontalScale(12) }}
          />

          <View style={{ flex: 1 }}>
            <ThemeText style={styles.successTitle}>
              {t(LocalizedStrings.DRIVER.ARRIVAL_PICKUP.SUCCESS_TITLE)}
            </ThemeText>

            <ThemeText style={styles.successSubtitle}>
              {t(LocalizedStrings.DRIVER.ARRIVAL_PICKUP.SUCCESS_SUB)}
            </ThemeText>
          </View>
        </View>

        {/* Instruction Text */}
        <ThemeText style={styles.instructionText}>
          {t(LocalizedStrings.DRIVER.ARRIVAL_PICKUP.INSTRUCTION)}
        </ThemeText>

        {/* Check In Button */}
        <View style={styles.buttonWrapper}>
          <Button
            title={t(LocalizedStrings.DRIVER.ARRIVAL_PICKUP.CHECK_IN)}
            onPress={handleCheckin}
            size="medium"
          />
        </View>

        {/* Info Box */}
        <View style={styles.infoBox}>
          <Ionicons
            name="alert-circle-outline"
            size={20}
            color="#FA6600"
            style={{ marginRight: horizontalScale(10) }}
          />

          <ThemeText style={styles.infoText}>
            {t(LocalizedStrings.DRIVER.ARRIVAL_PICKUP.INFO)}
          </ThemeText>
        </View>
      </View>
    </ScreenLayout>
  );
};

const createStyles = (theme: Theme) =>
  StyleSheet.create({
    container: {
      flex: 1,
      paddingHorizontal: moderateScale(10),
      paddingTop: verticalScale(40),
    },

    successBox: {
      flexDirection: "row",
      alignItems: "center",
      backgroundColor: "#F5F5F5",
      borderRadius: moderateScale(14),
      paddingVertical: verticalScale(16),
      paddingHorizontal: moderateScale(16),
      marginBottom: verticalScale(24),
    },

    successTitle: {
      fontSize: moderateScale(15),
      fontWeight: "600",
      color: theme.colors.text.primary,
      marginBottom: verticalScale(4),
    },

    successSubtitle: {
      fontSize: moderateScale(13),
      color: theme.colors.text.primary,
    },

    instructionText: {
      fontSize: moderateScale(14),
      color: theme.colors.text.secondary,
      marginBottom: verticalScale(18),
      textAlign: "center",
    },

    buttonWrapper: {
      alignItems: "center",
      marginBottom: verticalScale(24),
    },

    infoBox: {
      flexDirection: "row",
      alignItems: "flex-start",
      backgroundColor: "#F5F5F5",
      paddingVertical: verticalScale(14),
      paddingHorizontal: moderateScale(14),
      borderRadius: moderateScale(12),
    },

    infoText: {
      flex: 1,
      fontSize: moderateScale(13),
      color: theme.colors.text.primary,
      lineHeight: moderateScale(18),
    },
  });

export default ArrivalPickupScreen;
