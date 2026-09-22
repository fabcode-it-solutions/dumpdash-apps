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
import { t } from "i18next";
import { useMemo } from "react";
import { StyleSheet } from "react-native";

const AddOnApprovedScreen = () => {
  const theme = useTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);

  const onContinue = () => {
    router.push(ROUTES.APP.LOAD_STANDARD); // change route if needed
  };

  return (
    <ScreenLayout
      showAuthHeader
      headerTitle={t(LocalizedStrings.DRIVER.ADDON_APPROVED.HEADER)}
      showLoader={false}
      showFooter
    >
      <ThemeView padded style={styles.contentContainer}>
        {/* Tick Icon */}
        <ThemeView style={styles.iconWrapper}>
          <Ionicons name="checkmark" size={moderateScale(30)} color="#FFFFFF" />
        </ThemeView>

        {/* Title */}
        <ThemeText style={styles.titleText}>
          {t(LocalizedStrings.DRIVER.ADDON_APPROVED.TITLE)}
        </ThemeText>

        {/* Subtitle */}
        <ThemeText style={styles.subText}>
          {t(LocalizedStrings.DRIVER.ADDON_APPROVED.SUBTITLE).replace(
            "{{amount}}",
            t(LocalizedStrings.DRIVER.ADDON_APPROVED.AMOUNT),
          )}
        </ThemeText>

        {/* Amount */}
        <ThemeText style={styles.amountText}>
          {t(LocalizedStrings.DRIVER.ADDON_APPROVED.AMOUNT)}
        </ThemeText>

        {/* Continue Button */}
        <Button
          title={t(LocalizedStrings.DRIVER.ADDON_APPROVED.BUTTON)}
          onPress={onContinue}
          size="large"
          fullWidth
          style={{ marginTop: verticalScale(24) }}
        />
      </ThemeView>
    </ScreenLayout>
  );
};

const createStyles = (theme: Theme) =>
  StyleSheet.create({
    contentContainer: {
      flex: 1,
      paddingTop: verticalScale(60),
      alignItems: "center",
      paddingHorizontal: moderateScale(20),
    },

    iconWrapper: {
      width: moderateScale(70),
      height: moderateScale(70),
      backgroundColor: "#FA6600",
      borderRadius: moderateScale(50),
      alignItems: "center",
      justifyContent: "center",
      marginBottom: verticalScale(20),
    },

    titleText: {
      fontSize: moderateScale(26),
      lineHeight: moderateScale(34),
      fontWeight: "600",
      color: theme.colors.text.secondary,
      textAlign: "center",
    },

    subText: {
      fontSize: moderateScale(16),
      color: theme.colors.text.secondary,
      textAlign: "center",
      marginTop: verticalScale(8),
      lineHeight: moderateScale(22),
    },

    amountText: {
      fontSize: moderateScale(28),
      fontWeight: "700",
      color: "#FA6600",
      marginTop: verticalScale(24),
      lineHeight: moderateScale(32),
      textAlign: "center",
    },
  });

export default AddOnApprovedScreen;
