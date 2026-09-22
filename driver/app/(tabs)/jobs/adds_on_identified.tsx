import ScreenLayout from "@/components/shared/layout/screen_layout";
import Button from "@/components/ui/button";
import { showToast } from "@/components/ui/Toast";
import { ROUTES } from "@/constants/routes";
import { LocalizedStrings } from "@/src/i18n/localizedStrings";
import { Theme, useTheme } from "@/src/theme";
import {
  horizontalScale,
  moderateScale,
  verticalScale,
} from "@/src/utils/scale";
import { useOnboardingStore } from "@/stores/onboardingStore";
import { router } from "expo-router";
import React, { useMemo, useState } from "react";
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

import { useTranslation } from "react-i18next";

const AddOnIdentifiedScreen = () => {
  const theme = useTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);
  const { t } = useTranslation();

  const isLoading = useOnboardingStore((state) => state.isLoading);

  const [stairsCount, setStairsCount] = useState(0);
  const [heavyCount, setHeavyCount] = useState(0);
  const [scatteredCount, setScatteredCount] = useState(0);

  const isValid = stairsCount > 0 || heavyCount > 0 || scatteredCount > 0;

  const CounterBox = ({
    title,
    price,
    count,
    setCount,
  }: {
    title: string;
    price: number;
    count: number;
    setCount: React.Dispatch<React.SetStateAction<number>>;
  }) => (
    <View style={styles.singleBox}>
      <View style={styles.rowContainer}>
        <Text style={styles.rowText}>
          {t(title)} ${price} Per
        </Text>

        <View style={styles.counterPill}>
          <TouchableOpacity onPress={() => count > 0 && setCount(count - 1)}>
            <Text style={styles.counterSign}>-</Text>
          </TouchableOpacity>

          <Text style={styles.counterValue}>{count}</Text>

          <TouchableOpacity onPress={() => setCount(count + 1)}>
            <Text style={styles.counterSign}>+</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );

  const onNext = async () => {
    // if (!jobId) {
    //   showToast("error", "Job not started.");
    //   return;
    // }

    const data = {
      stairsCount,
      stairsCharge: stairsCount * 20,
      heavyCount,
      heavyCharge: heavyCount * 30,
      scatteredCount,
      scatteredCharge: scatteredCount * 40,
    };

    try {
      router.push(ROUTES.APP.ADDS_ON_PHOTO);
    } catch (err: any) {
      showToast("error", err?.message || "Failed to save");
    }
  };

  return (
    <ScreenLayout
      showAuthHeader
      showFooter
      headerTitle={t(LocalizedStrings.DRIVER.ADDON_IDENTIFIED.HEADER)}
    >
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Individual Counter Boxes */}
        <CounterBox
          title={LocalizedStrings.DRIVER.ADDON_IDENTIFIED.COUNTERS.STAIRS}
          price={20}
          count={stairsCount}
          setCount={setStairsCount}
        />

        <CounterBox
          title={LocalizedStrings.DRIVER.ADDON_IDENTIFIED.COUNTERS.HEAVY}
          price={30}
          count={heavyCount}
          setCount={setHeavyCount}
        />

        <CounterBox
          title={LocalizedStrings.DRIVER.ADDON_IDENTIFIED.COUNTERS.SCATTERED}
          price={40}
          count={scatteredCount}
          setCount={setScatteredCount}
        />

        {/* Extra Items */}
        <View style={styles.singleBox}>
          <Text style={styles.extraTitle}>
            {t(LocalizedStrings.DRIVER.ADDON_IDENTIFIED.EXTRA.TITLE)}
          </Text>

          {t(LocalizedStrings.DRIVER.ADDON_IDENTIFIED.EXTRA.POINTS, {
            returnObjects: true,
          }).map((point: string, index: number) => (
            <Text key={index} style={styles.pointText}>
              • {point}
            </Text>
          ))}
        </View>

        {/* Buttons */}
        <View style={styles.buttonRow}>
          <Button
            title={t(LocalizedStrings.DRIVER.ADDON_IDENTIFIED.BUTTONS.BACK)}
            onPress={() => router.back()}
            size="small"
            variant="outline"
          />

          <Button
            title={t(LocalizedStrings.DRIVER.ADDON_IDENTIFIED.BUTTONS.NEXT)}
            onPress={onNext}
            size="small"
            loading={isLoading}
            disabled={!isValid || isLoading}
          />
        </View>
      </ScrollView>
    </ScreenLayout>
  );
};

const createStyles = (theme: Theme) =>
  StyleSheet.create({
    scrollContent: {
      paddingHorizontal: horizontalScale(16),
      paddingTop: verticalScale(30),
      paddingBottom: verticalScale(140),
    },

    singleBox: {
      backgroundColor: "#F5F5F5",
      borderRadius: moderateScale(8),
      padding: moderateScale(16),
      marginBottom: verticalScale(16),
    },

    rowContainer: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
    },

    rowText: {
      fontSize: moderateScale(16),
      fontWeight: "500",
      color: theme.colors.text.primary,
    },

    counterPill: {
      width: moderateScale(102),
      height: moderateScale(40),
      borderRadius: moderateScale(20),
      backgroundColor: "#FA6600",
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      paddingHorizontal: horizontalScale(12),
    },

    counterSign: {
      fontSize: moderateScale(18),
      color: theme.colors.text.secondary,
    },

    counterValue: {
      fontSize: moderateScale(16),
      fontWeight: "bold",
      color: theme.colors.text.secondary,
    },

    extraTitle: {
      fontSize: moderateScale(16),
      fontWeight: "600",
      marginBottom: verticalScale(12),
      color: theme.colors.text.primary,
    },

    pointText: {
      fontSize: moderateScale(12),
      color: theme.colors.text.primary,
      marginBottom: verticalScale(6),
    },

    buttonRow: {
      flexDirection: "row",
      justifyContent: "center",
      gap: horizontalScale(12),
      marginTop: verticalScale(10),
    },
  });

export default AddOnIdentifiedScreen;
