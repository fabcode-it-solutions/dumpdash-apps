import { authIcons } from "@/assets/images/auth";
import { ThemeText } from "@/components/primitives/ThemeText";
import ThemeView from "@/components/primitives/ThemeView";
import ScreenLayout from "@/components/shared/layout/screen_layout";
import Button from "@/components/ui/button";
import { showToast } from "@/components/ui/Toast";
import { ROUTES } from "@/constants/routes";
import { LocalizedStrings } from "@/src/i18n/localizedStrings";
import { Theme, useTheme } from "@/src/theme";
import { moderateScale, verticalScale } from "@/src/utils/scale";
import { useOnboardingStore } from "@/stores/onboardingStore";
import Ionicons from "@expo/vector-icons/Ionicons";
import { router } from "expo-router";
import { useMemo } from "react";
import { useTranslation } from "react-i18next";
import { Image, StyleSheet, TouchableOpacity, View } from "react-native";

const BackgroundCheckScreen = () => {
  const theme = useTheme();
  const { t } = useTranslation();
  const styles = useMemo(() => createStyles(theme), [theme]);

  const { getBackgroundCheckLink, resendBackgroundCheck } =
    useOnboardingStore();

  const handleOpenLink = async () => {
    router.push(ROUTES.AUTH.CHECK_EMAIL);

    // try {
    //   const link = await getBackgroundCheckLink();

    //   if (link) {
    //     await Linking.openURL(link);
    //   }
    // } catch (error) {
    //   showToast("error", "Unable to open link");
    // }
  };

  const handleResend = async () => {
    try {
      const message = await resendBackgroundCheck();

      showToast("success", message);
    } catch {
      showToast("error", "Failed to resend link");
    }
  };

  return (
    <ScreenLayout showAuthHeader headerTitle="" showFooter={false}>
      <ThemeView padded style={styles.container}>
        {/* Top Icon */}
        <ThemeView style={styles.iconWrapper}>
          <Image
            source={authIcons.resetPasswordKey}
            resizeMode="contain"
            style={styles.authIcon}
          />
        </ThemeView>

        {/* Title */}
        <ThemeText style={styles.title}>
          {t(LocalizedStrings.DRIVER.BACKGROUND_CHECK.TITLE)}
        </ThemeText>

        {/* Main Box */}
        <View style={styles.card}>
          <View style={styles.checkrRow}>
            <Ionicons
              name="checkmark-circle"
              size={moderateScale(24)}
              color="#FA6600"
            />

            <ThemeText style={styles.checkrTitle}>
              {t(LocalizedStrings.DRIVER.BACKGROUND_CHECK.CHECKR)}
            </ThemeText>
          </View>

          <ThemeText style={styles.description}>
            {t(LocalizedStrings.DRIVER.BACKGROUND_CHECK.DESCRIPTION)}
          </ThemeText>

          <Button
            title={t(LocalizedStrings.DRIVER.BACKGROUND_CHECK.OPEN_LINK)}
            onPress={handleOpenLink}
            size="small"
            style={{ marginTop: verticalScale(12) }}
          />

          {/* Resend */}
          <ThemeView centered>
            <ThemeText style={styles.mutedText}>
              {t(LocalizedStrings.DRIVER.BACKGROUND_CHECK.DIDNT_GET_TEXT)}
            </ThemeText>

            <TouchableOpacity onPress={handleResend}>
              <ThemeText style={styles.resendText}>
                {t(LocalizedStrings.DRIVER.BACKGROUND_CHECK.RESEND_LINK)}
              </ThemeText>
            </TouchableOpacity>
          </ThemeView>
        </View>

        {/* Outside Info */}
        <View style={styles.smsPreviewBox}>
          <ThemeText style={styles.smsTitle}>
            {t(LocalizedStrings.DRIVER.BACKGROUND_CHECK.SMS_TITLE)}
          </ThemeText>

          <TouchableOpacity onPress={handleOpenLink} activeOpacity={0.7}>
            <ThemeText style={styles.smsLink}>
              https://checkr.com/link
            </ThemeText>
          </TouchableOpacity>

          <ThemeText style={styles.smsName}>
            {t(LocalizedStrings.DRIVER.BACKGROUND_CHECK.DRIVER_NAME)}
          </ThemeText>
        </View>

        <ThemeText style={styles.footerText}>
          {t(LocalizedStrings.DRIVER.BACKGROUND_CHECK.DRIVER_PAYS)}
        </ThemeText>
      </ThemeView>
    </ScreenLayout>
  );
};

const createStyles = (theme: Theme) =>
  StyleSheet.create({
    container: {
      flex: 1,
      paddingTop: verticalScale(40),
      gap: verticalScale(20),
      alignItems: "center",
    },

    iconWrapper: {
      alignItems: "center",
      justifyContent: "center",
      marginBottom: verticalScale(4),
    },

    authIcon: {
      width: moderateScale(80),
      height: moderateScale(80),
    },

    title: {
      fontSize: moderateScale(24),
      lineHeight: moderateScale(32),
      fontWeight: "600",
      color: theme.colors.text.secondary,
    },

    card: {
      width: "100%",
      backgroundColor: "#F5F5F5",
      borderRadius: moderateScale(14),
      borderWidth: 1,
      borderColor: "#E5E5E5",
      padding: moderateScale(16),
      gap: verticalScale(12),
    },

    checkrRow: {
      flexDirection: "row",
      alignItems: "center",
      gap: moderateScale(8),
    },

    checkrTitle: {
      fontSize: moderateScale(20),
      fontWeight: "600",
      color: theme.colors.text.primary,
    },

    description: {
      fontSize: moderateScale(16),
      color: theme.colors.text.primary,
      lineHeight: moderateScale(20),
    },

    mutedText: {
      fontSize: moderateScale(16),
      color: theme.colors.text.primary,
    },

    resendText: {
      fontSize: moderateScale(16),
      marginTop: verticalScale(8),
      color: theme.colors.text.primary,
      borderBottomWidth: moderateScale(1),
      borderBottomColor: theme.colors.text.primary,
      paddingBottom: verticalScale(2),
    },

    smsPreviewBox: {
      width: "100%",
      padding: moderateScale(14),
      gap: verticalScale(6),
      alignItems: "center",
    },

    smsTitle: {
      fontSize: moderateScale(14),
      fontWeight: "600",
      color: theme.colors.text.secondary,
    },

    smsLink: {
      fontSize: moderateScale(14),
      color: "#2563EB",
    },

    smsName: {
      fontSize: moderateScale(14),
      color: theme.colors.text.secondary,
    },

    footerText: {
      fontSize: moderateScale(16),
      color: theme.colors.text.secondary,
      textAlign: "center",
    },
  });

export default BackgroundCheckScreen;
