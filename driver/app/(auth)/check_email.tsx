import { ThemeText } from "@/components/primitives/ThemeText";
import ThemeView from "@/components/primitives/ThemeView";
import ScreenLayout from "@/components/shared/layout/screen_layout";
import { ROUTES } from "@/constants/routes";
import { LocalizedStrings } from "@/src/i18n/localizedStrings";
import { Theme, useTheme } from "@/src/theme";
import { moderateScale, verticalScale } from "@/src/utils/scale";
import { useOnboardingStore } from "@/stores/onboardingStore";
import { router } from "expo-router";
import { useCallback, useEffect, useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import { ActivityIndicator, StyleSheet, View } from "react-native";

const CheckEmailScreen = () => {
  const theme = useTheme();
  const { t } = useTranslation();
  const styles = useMemo(() => createStyles(theme), [theme]);
  const { checkBackgroundStatus } = useOnboardingStore();

  const [checking, setChecking] = useState(true);

  const checkBackgroundStatusHandler = useCallback(async () => {
    try {
      // const status = await checkBackgroundStatus();
      let status = "approved";

      if (status === "approved") {
        setChecking(false);
        router.replace(ROUTES.AUTH.BACKGROUND_CHECK_PASSED);
      }

      if (status === "rejected") {
        setChecking(false);
        // router.replace(REJECTED_SCREEN)
      }
    } catch (error) {
      console.log("Error checking status:", error);
    }
  }, []);

  // 🔁 Poll every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      if (checking) {
        checkBackgroundStatusHandler();
      }
    }, 2000);

    return () => clearInterval(interval);
  }, [checking, checkBackgroundStatusHandler]);

  return (
    <ScreenLayout
      showAuthHeader
      headerTitle={t(LocalizedStrings.DRIVER.CHECK_EMAIL.TITLE)}
      showFooter={false}
    >
      <ThemeView padded style={styles.container}>
        <View style={styles.infoBox}>
          <ThemeText style={styles.text}>
            {t(LocalizedStrings.DRIVER.CHECK_EMAIL.INFO_SPAM)}
          </ThemeText>
        </View>

        <View style={styles.infoBox}>
          <ThemeText style={styles.text}>
            {t(LocalizedStrings.DRIVER.CHECK_EMAIL.INFO_SEARCH)}
          </ThemeText>
        </View>

        <View style={styles.infoBox}>
          <ThemeText style={styles.text}>
            {t(LocalizedStrings.DRIVER.CHECK_EMAIL.INFO_APPROVED)}
          </ThemeText>
        </View>

        {/* 🔄 Checking Status */}
        {checking && (
          <View style={styles.statusBox}>
            <ActivityIndicator size="small" />
            <ThemeText style={styles.checkingText}>
              {t(LocalizedStrings.DRIVER.CHECK_EMAIL.CHECKING_STATUS)}
            </ThemeText>
          </View>
        )}
      </ThemeView>
    </ScreenLayout>
  );
};

const createStyles = (theme: Theme) =>
  StyleSheet.create({
    container: {
      flex: 1,
      paddingTop: verticalScale(40),
      gap: verticalScale(16),
      alignItems: "center",
    },

    infoBox: {
      width: "100%",
      backgroundColor: "#F5F5F5",
      borderRadius: moderateScale(10),
      paddingHorizontal: moderateScale(16),
      justifyContent: "center",
      minHeight: moderateScale(80),
    },

    text: {
      color: "#1D2844",
      fontSize: moderateScale(16),
      fontWeight: "400",
      lineHeight: moderateScale(22),
    },

    statusBox: {
      marginTop: verticalScale(20),
      alignItems: "center",
      gap: moderateScale(8),
    },

    checkingText: {
      fontSize: moderateScale(14),
      color: theme.colors.text.secondary,
    },

    refreshButton: {
      marginTop: verticalScale(20),
      paddingVertical: verticalScale(12),
      paddingHorizontal: moderateScale(20),
      backgroundColor: "#1D2844",
      borderRadius: moderateScale(8),
    },

    refreshText: {
      color: "#FFFFFF",
      fontSize: moderateScale(14),
      fontWeight: "500",
    },
  });

export default CheckEmailScreen;
