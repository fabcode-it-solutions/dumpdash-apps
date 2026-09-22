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
import { useDriverStore } from "@/stores/driverStore";
import { router } from "expo-router";
import React, { useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import { ScrollView, StyleSheet, TouchableOpacity, View } from "react-native";

const DriverSettingsScreen = () => {
  const theme = useTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);
  const { t } = useTranslation();
  const { saveDriverSettings, getDriverSettings } = useDriverStore();

  const [mileRadius, setMileRadius] = useState<string | null>(null);
  const [stepsCapable, setStepsCapable] = useState<string | null>(null);
  const [truckSize, setTruckSize] = useState<string | null>(null);
  const [heavyItem, setHeavyItem] = useState<string | null>(null);

  const renderOptions = (
    options: string[],
    selected: string | null,
    setSelected: (val: string) => void,
  ) => (
    <View style={styles.optionContainer}>
      {options.map((option) => {
        const active = selected === option;
        return (
          <TouchableOpacity
            key={option}
            style={[styles.optionBox, active && styles.optionBoxActive]}
            onPress={() => setSelected(option)}
            activeOpacity={0.85}
          >
            <ThemeText
              style={[styles.optionText, active && styles.optionTextActive]}
            >
              {t(option)}
            </ThemeText>
          </TouchableOpacity>
        );
      })}
    </View>
  );

  const isDisabled = !mileRadius || !stepsCapable || !truckSize || !heavyItem;

  const handleContinue = async () => {
    router.push(ROUTES.APP.DRIVER_MARKET_PLACE);
    // try {
    //   await saveDriverSettings({
    //     mileRadius: mileRadius!,
    //     stepsCapable: stepsCapable === t(LocalizedStrings.DRIVER.DRIVER_SETTINGS.OPTIONS.YES),
    //     truckSize: truckSize as "Mid" | "Full",
    //     heavyItemCapable: heavyItem === t(LocalizedStrings.DRIVER.DRIVER_SETTINGS.OPTIONS.YES),
    //   });
    //   router.push(ROUTES.APP.DRIVER_MARKET_PLACE);
    // } catch (error) {
    //   console.log("Save driver settings failed:", error);
    // }
  };

  return (
    <ScreenLayout
      showAuthHeader
      showFooter
      headerTitle={t(LocalizedStrings.DRIVER.DRIVER_SETTINGS.TITLE)}
    >
      <ScrollView contentContainerStyle={styles.container}>
        {/* Mile Radius */}
        <View style={styles.section}>
          <ThemeText style={styles.sectionTitle}>
            {t(LocalizedStrings.DRIVER.DRIVER_SETTINGS.MILE_RADIUS)}
          </ThemeText>
          {renderOptions(
            [
              LocalizedStrings.DRIVER.DRIVER_SETTINGS.OPTIONS["20_MI"],
              LocalizedStrings.DRIVER.DRIVER_SETTINGS.OPTIONS["30_MI"],
              LocalizedStrings.DRIVER.DRIVER_SETTINGS.OPTIONS["40_MI"],
            ],
            mileRadius,
            setMileRadius,
          )}
        </View>

        {/* Steps Capable */}
        <View style={styles.section}>
          <ThemeText style={styles.sectionTitle}>
            {t(LocalizedStrings.DRIVER.DRIVER_SETTINGS.STEPS_CAPABLE)}
          </ThemeText>
          <ThemeText style={styles.subText}>
            {t(LocalizedStrings.DRIVER.DRIVER_SETTINGS.STEPS_CAPABLE_SUB)}
          </ThemeText>
          {renderOptions(
            [
              LocalizedStrings.DRIVER.DRIVER_SETTINGS.OPTIONS.YES,
              LocalizedStrings.DRIVER.DRIVER_SETTINGS.OPTIONS.NO,
            ],
            stepsCapable,
            setStepsCapable,
          )}
        </View>

        {/* Truck Size */}
        <View style={styles.section}>
          <ThemeText style={styles.sectionTitle}>
            {t(LocalizedStrings.DRIVER.DRIVER_SETTINGS.TRUCK_SIZE)}
          </ThemeText>
          {renderOptions(
            [
              LocalizedStrings.DRIVER.DRIVER_SETTINGS.OPTIONS.MID,
              LocalizedStrings.DRIVER.DRIVER_SETTINGS.OPTIONS.FULL,
            ],
            truckSize,
            setTruckSize,
          )}
        </View>

        {/* Heavy Item */}
        <View style={styles.section}>
          <ThemeText style={styles.sectionTitle}>
            {t(LocalizedStrings.DRIVER.DRIVER_SETTINGS.HEAVY_ITEM_CAPABLE)}
          </ThemeText>
          <ThemeText style={styles.subText}>
            {t(LocalizedStrings.DRIVER.DRIVER_SETTINGS.HEAVY_ITEM_SUB)}
          </ThemeText>
          {renderOptions(
            [
              LocalizedStrings.DRIVER.DRIVER_SETTINGS.OPTIONS.YES,
              LocalizedStrings.DRIVER.DRIVER_SETTINGS.OPTIONS.NO,
            ],
            heavyItem,
            setHeavyItem,
          )}
        </View>

        {/* Continue */}
        <Button
          title={t(LocalizedStrings.EXTRAS.CONTINUE)}
          onPress={handleContinue}
          size="large"
          fullWidth
          disabled={isDisabled}
          style={{ marginTop: verticalScale(30) }}
        />
      </ScrollView>
    </ScreenLayout>
  );
};

const createStyles = (theme: Theme) =>
  StyleSheet.create({
    container: {
      paddingHorizontal: horizontalScale(16),
      paddingTop: verticalScale(40),
      paddingBottom: verticalScale(120),
    },

    section: {
      marginBottom: verticalScale(24),
    },

    sectionTitle: {
      fontSize: moderateScale(18),
      fontWeight: "500",
      color: theme.colors.text.secondary,
      marginBottom: verticalScale(8),
    },

    subText: {
      fontSize: moderateScale(14),
      color: theme.colors.text.secondary,
      marginBottom: verticalScale(10),
    },

    optionContainer: {
      flexDirection: "row",
      flexWrap: "wrap",
      gap: horizontalScale(15),
      rowGap: verticalScale(12),
    },

    optionBox: {
      width: "25%",
      height: verticalScale(35),
      borderRadius: moderateScale(30),
      borderWidth: 1,
      borderColor: theme.colors.text.secondary,
      justifyContent: "center",
      alignItems: "center",
      backgroundColor: "transparent",
    },

    optionBoxActive: {
      backgroundColor: "#FA6600",
      borderWidth: 0,
    },

    optionText: {
      fontSize: moderateScale(14),
      color: theme.colors.text.secondary,
      fontWeight: "500",
    },

    optionTextActive: {
      color: "#FFFFFF",
    },
  });

export default DriverSettingsScreen;
