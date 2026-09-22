import { ThemeText } from "@/components/primitives/ThemeText";
import ScreenLayout from "@/components/shared/layout/screen_layout";
import { showToast } from "@/components/ui/Toast";
import { ROUTES } from "@/constants/routes";
import { Theme, useTheme } from "@/src/theme";
import {
  horizontalScale,
  moderateScale,
  verticalScale,
} from "@/src/utils/scale";
import { router } from "expo-router";
import React, { useEffect, useMemo, useState } from "react";
import { StyleSheet, View } from "react-native";

const AddOnAlertSentScreen = () => {
  const theme = useTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);

  const [timeLeft, setTimeLeft] = useState(900);

  /**
   * ⏱ TIMER
   */
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          showToast("error", "Customer did not respond.");
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  /**
   * 🔄 POLLING (Dummy)
   */
  useEffect(() => {
    const interval = setInterval(async () => {
      try {
        const res = await fakeCheckStatus();

        if (res === "approved") {
          clearInterval(interval);
          showToast("success", "Customer approved the add-on");

          router.replace(ROUTES.APP.ADDS_ON_APPROVED);
        }

        if (res === "declined") {
          clearInterval(interval);
          showToast("error", "Customer declined the add-on");

          router.back();
        }
      } catch (error) {
        console.log("Polling error:", error);
      }
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  /**
   * ⏱ FORMAT TIME
   */
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs < 10 ? `0${secs}` : secs}`;
  };

  /**
   * 🧪 DUMMY API
   */
  const fakeCheckStatus = async (): Promise<
    "pending" | "approved" | "declined"
  > => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const rand = Math.random();

        if (rand < 0.7) resolve("pending");
        else if (rand < 0.85) resolve("approved");
        else resolve("declined");
      }, 500);
    });
  };

  return (
    <ScreenLayout showAuthHeader showFooter>
      <View style={styles.container}>
        {/* Title */}
        <ThemeText style={styles.title}>
          System Generated Add{"\n"}On Price
        </ThemeText>

        {/* Subtitle */}
        <ThemeText style={styles.subtitle}>
          Admin receives a notification of the new{"\n"}
          add-On request identified by the driver.
        </ThemeText>

        {/* Main Box */}
        <View style={styles.mainBox}>
          <ThemeText style={styles.boxTitle}>SMS Sent to Customer</ThemeText>

          <ThemeText style={styles.boxText}>
            Your driver has arrived and identified an item or condition not
            visible in the original photos or details submitted.
          </ThemeText>

          {/* ✅ Waiting Message (replaces buttons) */}
          {/* <ThemeText style={styles.waitingText}>
            Waiting for customer to respond via SMS...
          </ThemeText> */}

          {/* Charge */}
          <View style={styles.chargeContainer}>
            <ThemeText style={styles.chargeAmount}>
              Extra Charge: $50.00
            </ThemeText>

            <ThemeText style={styles.chargeReason}>
              Heavy Items + Flights of Stairs
            </ThemeText>
          </View>
        </View>

        {/* Info */}
        <ThemeText style={styles.infoText}>
          If declined, the driver will complete the original job only.
        </ThemeText>

        {/* Timer */}
        <View style={styles.timerBox}>
          <ThemeText style={styles.timerLabel}>
            Awaiting customer’s response...
          </ThemeText>

          <ThemeText style={styles.timerText}>{formatTime(timeLeft)}</ThemeText>
        </View>
      </View>
    </ScreenLayout>
  );
};

const createStyles = (theme: Theme) =>
  StyleSheet.create({
    container: {
      flex: 1,
      paddingHorizontal: horizontalScale(16),
      paddingTop: verticalScale(30),
    },

    title: {
      fontSize: moderateScale(24),
      fontWeight: "600",
      color: theme.colors.text.secondary,
      lineHeight: moderateScale(32),
    },

    subtitle: {
      marginTop: verticalScale(12),
      fontSize: moderateScale(14),
      color: theme.colors.text.secondary,
      lineHeight: moderateScale(20),
    },

    mainBox: {
      backgroundColor: "#F5F5F5",
      borderRadius: moderateScale(8),
      padding: moderateScale(16),
      marginTop: verticalScale(24),
    },

    boxTitle: {
      fontSize: moderateScale(16),
      fontWeight: "600",
      marginBottom: verticalScale(10),
      color: theme.colors.text.primary,
    },

    boxText: {
      fontSize: moderateScale(14),
      lineHeight: moderateScale(20),
      color: theme.colors.text.primary,
    },

    waitingText: {
      marginTop: verticalScale(18),
      fontSize: moderateScale(14),
      textAlign: "center",
      color: theme.colors.text.primary,
      fontWeight: "500",
    },

    chargeContainer: {
      marginTop: verticalScale(20),
      paddingTop: verticalScale(16),
      borderTopWidth: 1,
      borderTopColor: "#E0E0E0",
      alignItems: "center",
    },

    chargeAmount: {
      fontSize: moderateScale(16),
      fontWeight: "600",
      color: theme.colors.text.primary,
      textAlign: "center",
    },

    chargeReason: {
      marginTop: verticalScale(6),
      fontSize: moderateScale(13),
      color: theme.colors.text.primary,
      textAlign: "center",
    },

    infoText: {
      marginTop: verticalScale(20),
      fontSize: moderateScale(14),
      color: theme.colors.text.secondary,
      lineHeight: moderateScale(20),
    },

    timerBox: {
      marginTop: verticalScale(30),
      borderRadius: moderateScale(10),
      backgroundColor: "#1D2844",
      height: verticalScale(60),
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      paddingHorizontal: horizontalScale(16),
    },

    timerLabel: {
      fontSize: moderateScale(14),
      color: "#fff",
      flex: 1,
    },

    timerText: {
      fontSize: moderateScale(20),
      fontWeight: "600",
      color: "#fff",
    },
  });

export default AddOnAlertSentScreen;
