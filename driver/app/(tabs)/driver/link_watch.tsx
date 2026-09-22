import { ThemeText } from "@/components/primitives/ThemeText";
import ThemeView from "@/components/primitives/ThemeView";
import ScreenLayout from "@/components/shared/layout/screen_layout";
import Button from "@/components/ui/button";
import { ROUTES } from "@/constants/routes";
import { LocalizedStrings } from "@/src/i18n/localizedStrings";
import { Theme, useTheme } from "@/src/theme";
import { moderateScale, verticalScale } from "@/src/utils/scale";
import Ionicons from "@expo/vector-icons/Ionicons";
import * as Linking from "expo-linking";
import { router } from "expo-router";
import { useMemo } from "react";
import { useTranslation } from "react-i18next";
import { StyleSheet, TouchableOpacity, View } from "react-native";

const LinksWatchScreen = () => {
  const theme = useTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);
  const { t } = useTranslation();

  const links = [
    {
      title: t(LocalizedStrings.DRIVER.LINKS_WATCH.APP_VIDEO),
      url: "https://youtube.com/....",
    },
    {
      title: t(LocalizedStrings.DRIVER.LINKS_WATCH.PAY_VIDEO),
      url: "https://youtube.com/....",
    },
    {
      title: t(LocalizedStrings.DRIVER.LINKS_WATCH.STRIPE_SIGNUP),
      url: "https://connect.stripe.com/....",
    },
  ];

  const handleOpenLink = (url: string) => {
    Linking.openURL(url);
  };

  const handleContinue = () => {
    router.push(ROUTES.APP.DRIVER_SETTINGS); // change to your actual next route
  };

  return (
    <ScreenLayout showAuthHeader showFooter={true}>
      <ThemeView padded style={styles.container}>
        {/* Title */}
        <ThemeText style={styles.title}>
          {t(LocalizedStrings.DRIVER.LINKS_WATCH.TITLE)}
        </ThemeText>

        {/* Links List */}
        <View style={styles.listWrapper}>
          {links.map((item, index) => (
            <TouchableOpacity
              key={index}
              style={styles.listItem}
              onPress={() => handleOpenLink(item.url)}
              activeOpacity={0.7}
            >
              <ThemeText style={styles.listText}>{item.title}</ThemeText>

              <Ionicons
                name="chevron-forward"
                size={moderateScale(18)}
                color={theme.colors.text.primary}
              />
            </TouchableOpacity>
          ))}
        </View>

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
      paddingBottom: verticalScale(30),
      gap: verticalScale(16),
    },

    title: {
      fontSize: moderateScale(22),
      fontWeight: "600",
      color: theme.colors.text.secondary,
      lineHeight: moderateScale(30),
    },

    listWrapper: {
      gap: verticalScale(10),
      marginTop: verticalScale(20),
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

    infoText: {
      textAlign: "center",
      fontSize: moderateScale(15),
      color: theme.colors.text.secondary,
      marginTop: verticalScale(18),
    },
  });

export default LinksWatchScreen;
