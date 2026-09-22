import { location } from "@/assets/images/location";
import { ThemeText } from "@/components/primitives/ThemeText";
import ThemeView from "@/components/primitives/ThemeView";
import ScreenLayout from "@/components/shared/layout/screen_layout";
import { showToast } from "@/components/ui/Toast";
import { ROUTES } from "@/constants/routes";
import { LocalizedStrings } from "@/src/i18n/localizedStrings";
import { Theme, useTheme } from "@/src/theme";
import { moderateScale, verticalScale } from "@/src/utils/scale";
import { useOnboardingStore } from "@/stores/onboardingStore";
import * as Location from "expo-location";
import { router } from "expo-router";
import { useEffect, useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import { Image, StyleSheet, TouchableOpacity } from "react-native";

type LocationOption = "WHILE_USING_APP" | "ONLY_THIS_TIME" | "DONT_ALLOW";

const LocationInfoScreen = () => {
  const theme = useTheme();
  const { t } = useTranslation();
  const styles = useMemo(() => createStyles(theme), [theme]);

  const { locationInfo, isLoading, setLocationInfo } = useOnboardingStore();
  const [hasSelected, setHasSelected] = useState(false);

  // ✅ Auto redirect if already stored
  useEffect(() => {
    if (locationInfo?.option) {
      router.replace(ROUTES.AUTH.LOGIN);
    }
  }, [locationInfo]);

  const handlePermission = async (option: LocationOption) => {
    if (isLoading || hasSelected) return; // ✅ prevent double click

    if (option === "DONT_ALLOW") {
      setLocationInfo({ option });
      setHasSelected(true);
      router.replace(ROUTES.AUTH.LOGIN);
      return;
    }

    try {
      setHasSelected(true);

      const { status } = await Location.requestForegroundPermissionsAsync();

      if (status !== "granted") {
        showToast("error", "Location permission denied");
        setHasSelected(false);
        return;
      }

      const userLocation = await Location.getCurrentPositionAsync({});
      const coords = {
        latitude: userLocation.coords.latitude,
        longitude: userLocation.coords.longitude,
      };

      setLocationInfo({ option, coords });

      // ✅ Move next immediately after success
      router.replace(ROUTES.AUTH.LOGIN);
    } catch (error) {
      console.warn("Location permission error:", error);
      showToast("error", "Unable to access your location");
      setHasSelected(false);
    }
  };

  return (
    <ScreenLayout
      headerTitle={t(LocalizedStrings.LOCATION.TITLE)}
      showAuthHeader
      showFooter={false}
      showLoader={isLoading}
      showBackButton={false}
    >
      <ThemeView padded style={styles.contentContainer}>
        {/* Image */}
        <ThemeView style={styles.iconWrapper}>
          <Image
            source={location.ellipse_map}
            resizeMode="contain"
            style={styles.locationIcon}
          />
        </ThemeView>

        {/* Description */}
        <ThemeView style={styles.descriptionWrapper}>
          <ThemeText style={styles.descriptionText}>
            {t(LocalizedStrings.LOCATION.DESCRIPTION)}
          </ThemeText>
        </ThemeView>

        {/* Options */}
        <ThemeView style={styles.optionsGroup}>
          <TouchableOpacity onPress={() => handlePermission("WHILE_USING_APP")}>
            <ThemeText style={styles.optionText}>
              {t(LocalizedStrings.LOCATION.OPTIONS.WHILE_USING_APP)}
            </ThemeText>
          </TouchableOpacity>

          <TouchableOpacity onPress={() => handlePermission("ONLY_THIS_TIME")}>
            <ThemeText style={styles.optionText}>
              {t(LocalizedStrings.LOCATION.OPTIONS.ONLY_THIS_TIME)}
            </ThemeText>
          </TouchableOpacity>

          <TouchableOpacity onPress={() => handlePermission("DONT_ALLOW")}>
            <ThemeText style={styles.optionText}>
              {t(LocalizedStrings.LOCATION.OPTIONS.DONT_ALLOW)}
            </ThemeText>
          </TouchableOpacity>
        </ThemeView>
      </ThemeView>
    </ScreenLayout>
  );
};

const createStyles = (theme: Theme) =>
  StyleSheet.create({
    contentContainer: {
      flex: 1,
      paddingTop: verticalScale(40),
    },

    iconWrapper: {
      alignItems: "center",
      marginBottom: verticalScale(12),
    },

    locationIcon: {
      width: moderateScale(280),
      height: moderateScale(280),
    },

    descriptionWrapper: {
      alignItems: "center",
      paddingHorizontal: moderateScale(32),
      marginBottom: verticalScale(32),
    },

    descriptionText: {
      fontSize: moderateScale(16),
      fontWeight: "400",
      textAlign: "center",
      color: theme.colors.text.secondary,
      lineHeight: moderateScale(22),
    },

    optionsGroup: {
      paddingTop: verticalScale(10),
      gap: verticalScale(18),
    },

    optionText: {
      fontSize: moderateScale(20),
      fontWeight: "500",
      textAlign: "center",
      color: theme.colors.text.secondary,
    },
  });

export default LocationInfoScreen;
