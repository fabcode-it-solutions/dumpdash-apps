import { ThemeText } from "@/components/primitives/ThemeText";
import ThemeView from "@/components/primitives/ThemeView";
import ScreenLayout from "@/components/shared/layout/screen_layout";
import Button from "@/components/ui/button";
import { ROUTES } from "@/constants/routes";
import { LocalizedStrings } from "@/src/i18n/localizedStrings";
import { Theme, useTheme } from "@/src/theme";
import { moderateScale, verticalScale } from "@/src/utils/scale";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { useMemo } from "react";
import { useTranslation } from "react-i18next";
import { StyleSheet } from "react-native";

const BackgroundCheckPassedScreen = () => {
  const theme = useTheme();
  const { t } = useTranslation();
  const styles = useMemo(() => createStyles(theme), [theme]);

  const onContinue = () => {
    router.replace(ROUTES.AUTH.DRIVER_MUST_SIGN_IN);
  };

  return (
    <ScreenLayout showAuthHeader showLoader={false} showFooter={true}>
      <ThemeView padded style={styles.contentContainer}>
        {/* Icon */}
        <ThemeView style={styles.iconWrapper}>
          <Ionicons name="checkmark" size={moderateScale(30)} color="#FFFFFF" />
        </ThemeView>

        {/* Title */}
        <ThemeText style={styles.titleText}>
          {t(LocalizedStrings.DRIVER.BACKGROUND_CHECK_PASSED.TITLE)}
        </ThemeText>

        {/* Subtitle */}
        <ThemeText style={styles.subText}>
          {t(LocalizedStrings.DRIVER.BACKGROUND_CHECK_PASSED.SUBTITLE)}
        </ThemeText>

        {/* Small Button */}
        <Button
          title={t(LocalizedStrings.DRIVER.BACKGROUND_CHECK_PASSED.CONTINUE)}
          onPress={onContinue}
          size="small"
          style={{ marginTop: verticalScale(20) }}
        />

        {/* Info Text 1 */}
        <ThemeText style={styles.infoText}>
          {t(LocalizedStrings.DRIVER.BACKGROUND_CHECK_PASSED.INFO_EMAIL)}
        </ThemeText>

        {/* Info Text 2 */}
        <ThemeText style={styles.infoText}>
          {t(LocalizedStrings.DRIVER.BACKGROUND_CHECK_PASSED.INFO_NEXT_STEP)}
        </ThemeText>
      </ThemeView>
    </ScreenLayout>
  );
};

const createStyles = (theme: Theme) =>
  StyleSheet.create({
    contentContainer: {
      flex: 1,
      // marginTop: verticalScale(20),
      // marginBottom: verticalScale(90),
      paddingTop: verticalScale(40),
      alignItems: "center",
      // justifyContent: "center",
      paddingHorizontal: moderateScale(20),
      gap: verticalScale(5),
    },

    iconWrapper: {
      width: moderateScale(70),
      height: moderateScale(70),
      backgroundColor: "#FA6600",
      borderRadius: moderateScale(50),
      alignItems: "center",
      justifyContent: "center",
      marginBottom: verticalScale(16),
    },

    titleText: {
      fontSize: moderateScale(24),
      lineHeight: moderateScale(32),
      fontWeight: "600",
      color: theme.colors.text.secondary,
      textAlign: "center",
    },

    subText: {
      fontSize: moderateScale(16),
      color: theme.colors.text.secondary,
      textAlign: "center",
      marginTop: verticalScale(4),
    },

    infoText: {
      fontSize: moderateScale(16),
      color: theme.colors.text.secondary,
      textAlign: "center",
      marginTop: verticalScale(10),
      lineHeight: moderateScale(22),
    },
  });

export default BackgroundCheckPassedScreen;
