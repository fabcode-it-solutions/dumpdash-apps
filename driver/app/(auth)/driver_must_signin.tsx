import { ThemeText } from "@/components/primitives/ThemeText";
import ThemeView from "@/components/primitives/ThemeView";
import ScreenLayout from "@/components/shared/layout/screen_layout";
import Button from "@/components/ui/button";
import { ROUTES } from "@/constants/routes";
import { LocalizedStrings } from "@/src/i18n/localizedStrings";
import { Theme, useTheme } from "@/src/theme";
import { moderateScale, verticalScale } from "@/src/utils/scale";
import { useOnboardingStore } from "@/stores/onboardingStore";
import Ionicons from "@expo/vector-icons/Ionicons";
import { router } from "expo-router";
import { useMemo } from "react";
import { useTranslation } from "react-i18next";
import { StyleSheet, TouchableOpacity, View } from "react-native";

const DriversMustSignScreen = () => {
  const theme = useTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);
  const { getDriverDocuments, signDriverDocument } = useOnboardingStore();
  const { t } = useTranslation();

  const documents = [
    t(LocalizedStrings.DRIVER.DRIVERS_MUST_SIGN.DOCUMENTS.CONTRACTOR_AGREEMENT),
    t(LocalizedStrings.DRIVER.DRIVERS_MUST_SIGN.DOCUMENTS.W9),
    t(LocalizedStrings.DRIVER.DRIVERS_MUST_SIGN.DOCUMENTS.PLATFORM_RULES),
    t(LocalizedStrings.DRIVER.DRIVERS_MUST_SIGN.DOCUMENTS.BRANDING_RULES),
    t(LocalizedStrings.DRIVER.DRIVERS_MUST_SIGN.DOCUMENTS.DASH_GUIDE),
    t(LocalizedStrings.DRIVER.DRIVERS_MUST_SIGN.DOCUMENTS.HEAVY_ITEMS),
    t(LocalizedStrings.DRIVER.DRIVERS_MUST_SIGN.DOCUMENTS.CONTRACT_ITEMS),
    t(LocalizedStrings.DRIVER.DRIVERS_MUST_SIGN.DOCUMENTS.DUMP_SITES),
    t(LocalizedStrings.DRIVER.DRIVERS_MUST_SIGN.DOCUMENTS.TOOLS_NEEDED),
  ];

  const handleOpenDoc = (doc: string) => {
    console.log("Open document:", doc);
  };

  const handleContinue = () => {
    router.push(ROUTES.APP.LINK_WATCH);
  };

  return (
    <ScreenLayout showAuthHeader showFooter={true}>
      <ThemeView padded style={styles.container}>
        {/* Title */}
        <ThemeText style={styles.title}>
          {t(LocalizedStrings.DRIVER.DRIVERS_MUST_SIGN.TITLE)}
        </ThemeText>

        {/* Subtitle */}
        <ThemeText style={styles.subtitle}>
          {t(LocalizedStrings.DRIVER.DRIVERS_MUST_SIGN.SUBTITLE)}
        </ThemeText>

        {/* Document List */}
        <View style={styles.listWrapper}>
          {documents.map((doc, index) => (
            <TouchableOpacity
              key={index}
              style={styles.listItem}
              onPress={() => handleOpenDoc(doc)}
              activeOpacity={0.7}
            >
              <ThemeText style={styles.listText}>{doc}</ThemeText>

              <View style={styles.iconContainer}>
                <Ionicons
                  name="chevron-forward"
                  size={moderateScale(18)}
                  color={theme.colors.text.primary}
                />
              </View>
            </TouchableOpacity>
          ))}
        </View>

        {/* Info Text */}
        <ThemeText style={styles.infoText}>
          {t(LocalizedStrings.DRIVER.DRIVERS_MUST_SIGN.INFO)}
        </ThemeText>

        {/* Continue Button */}
        <Button
          title={t(LocalizedStrings.EXTRAS.CONTINUE)}
          onPress={handleContinue}
          size="large"
          fullWidth
          style={{ marginTop: verticalScale(20) }}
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
      paddingBottom: verticalScale(120),
      gap: verticalScale(14),
    },

    title: {
      fontSize: moderateScale(24),
      fontWeight: "600",
      color: theme.colors.text.secondary,
      lineHeight: moderateScale(32),
      textAlign: "center",
    },

    subtitle: {
      fontSize: moderateScale(16),
      color: theme.colors.text.secondary,
      textAlign: "center",
      marginBottom: verticalScale(8),
    },

    listWrapper: {
      gap: verticalScale(10),
      marginTop: verticalScale(10),
    },

    listItem: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      backgroundColor: "#F5F5F5",
      borderRadius: moderateScale(10),
      paddingVertical: verticalScale(14),
      paddingHorizontal: moderateScale(14),
    },

    listText: {
      fontSize: moderateScale(16),
      color: "#1D2844",
      flex: 1,
      marginRight: moderateScale(8),
    },

    iconContainer: {
      justifyContent: "center",
      alignItems: "center",
    },

    infoText: {
      textAlign: "center",
      fontSize: moderateScale(16),
      color: theme.colors.text.secondary,
      marginTop: verticalScale(16),
    },
  });

export default DriversMustSignScreen;
