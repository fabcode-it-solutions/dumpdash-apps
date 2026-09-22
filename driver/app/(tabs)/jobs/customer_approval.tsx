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
import { Image, StyleSheet, View } from "react-native";

const CustomerApprovalScreen = () => {
  const theme = useTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);

  const [timeLeft, setTimeLeft] = useState(900); // 15 min
  const [status, setStatus] = useState<"pending" | "approved" | "declined">(
    "pending",
  );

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
   * 🔄 POLLING (Dummy API)
   */
  useEffect(() => {
    const interval = setInterval(async () => {
      try {
        // const res = await getApprovalStatus(jobId);
        const res = await fakeCheckStatus();

        if (res === "approved") {
          clearInterval(interval);
          setStatus("approved");

          showToast("success", "Customer approved the request");

          router.replace(ROUTES.APP.TRUCK_LOADED_PHOTOS2);
        }

        if (res === "declined") {
          clearInterval(interval);
          setStatus("declined");

          showToast("error", "Customer declined the request");

          router.back();
        }
      } catch (error) {
        console.log("Polling error:", error);
      }
    }, 5000); // every 5 sec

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
   * 🧪 DUMMY API FUNCTION
   * Replace this with real API later
   */
  const fakeCheckStatus = async (): Promise<
    "pending" | "approved" | "declined"
  > => {
    return new Promise((resolve) => {
      setTimeout(() => {
        // RANDOM SIMULATION
        const rand = Math.random();

        if (rand < 0.7) resolve("pending");
        else if (rand < 0.85) resolve("approved");
        else resolve("declined");
      }, 500);
    });
  };

  return (
    <ScreenLayout showAuthHeader showFooter headerTitle="Customer Approval">
      <View style={styles.container}>
        {/* Timer Box */}
        <View style={styles.timerBox}>
          <ThemeText style={styles.timerLabel}>
            Awaiting customer’s response...
          </ThemeText>
          <ThemeText style={styles.timerText}>{formatTime(timeLeft)}</ThemeText>
        </View>

        <ThemeText style={styles.subtitle}>
          Admin receives a notification of the new add-on request identified by
          the driver.
        </ThemeText>

        {/* Main SMS Box */}
        <View style={styles.mainBox}>
          <ThemeText style={styles.boxTitle}>SMS Sent to Customer</ThemeText>

          <ThemeText style={styles.boxText}>
            Driver identified a problem with load size and was unable to get all
            items.
          </ThemeText>

          {/* Images & Price Box */}
          <View style={styles.imagesBox}>
            <View style={styles.imageRow}>
              <Image
                source={{ uri: "https://picsum.photos/300/300?1" }}
                style={styles.image}
              />
              <Image
                source={{ uri: "https://picsum.photos/300/300?2" }}
                style={styles.image}
              />
            </View>

            <ThemeText style={styles.priceText}>1/4 load $64.5</ThemeText>
          </View>
        </View>

        {/* Footer Info */}
        <ThemeText style={styles.footerText}>
          If declined, the driver will complete the original job only.
        </ThemeText>

        <ThemeText style={styles.footerText}>
          If approved, driver has to come back to get load.
        </ThemeText>
      </View>
    </ScreenLayout>
  );
};

const createStyles = (theme: Theme) =>
  StyleSheet.create({
    container: {
      flex: 1,
      paddingHorizontal: horizontalScale(16),
      paddingTop: verticalScale(40),
      paddingBottom: verticalScale(120),
      gap: verticalScale(20),
    },

    timerBox: {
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

    subtitle: {
      fontSize: moderateScale(16),
    },

    mainBox: {
      backgroundColor: "#F5F5F5",
      borderRadius: moderateScale(10),
      padding: moderateScale(16),
      gap: verticalScale(16),
    },

    boxTitle: {
      fontSize: moderateScale(16),
      fontWeight: "600",
      color: theme.colors.text.primary,
    },

    boxText: {
      fontSize: moderateScale(14),
      color: theme.colors.text.primary,
      lineHeight: moderateScale(20),
    },

    imagesBox: {
      borderRadius: moderateScale(10),
      padding: moderateScale(12),
      alignItems: "center",
      gap: verticalScale(10),
    },

    imageRow: {
      flexDirection: "row",
      gap: horizontalScale(10),
      width: "100%",
    },

    image: {
      flex: 1,
      height: moderateScale(120),
      borderRadius: moderateScale(8),
    },

    priceText: {
      marginTop: verticalScale(10),
      fontSize: moderateScale(16),
      fontWeight: "600",
      color: theme.colors.text.primary,
      textAlign: "center",
    },

    footerText: {
      fontSize: moderateScale(16),
      color: theme.colors.text.secondary,
      textAlign: "center",
      paddingHorizontal: horizontalScale(20),
    },
  });

export default CustomerApprovalScreen;
