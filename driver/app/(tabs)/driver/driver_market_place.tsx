import { ThemeText } from "@/components/primitives/ThemeText";
import ThemeView from "@/components/primitives/ThemeView";
import ScreenLayout from "@/components/shared/layout/screen_layout";
import Button from "@/components/ui/button";
import EmptyState from "@/components/ui/EmptyState";
import DriverMarketplaceSkeleton from "@/components/ui/skeletons/DriverMarketplaceSkeleton";
import { showToast } from "@/components/ui/Toast";
import { ROUTES } from "@/constants/routes";
import { LocalizedStrings } from "@/src/i18n/localizedStrings";
import { Theme, useTheme } from "@/src/theme";
import {
  horizontalScale,
  moderateScale,
  verticalScale,
} from "@/src/utils/scale";
import { useJobStore } from "@/stores/jobStore";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import React, { useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import {
  Platform,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  View,
} from "react-native";
import MapView, { Marker } from "react-native-maps";

type Job = {
  id: string;
  address: string;
  time: string;
  payout: string;
};

const mockJobs: Job[] = [
  { id: "1", address: "103 Main St", time: "9-11", payout: "$139.5" },
  { id: "2", address: "106 Thomas St", time: "10-12", payout: "$85" },
  { id: "3", address: "22 Lake View", time: "12-2", payout: "$200" },
  // { id: "4", address: "78 Sunset Blvd", time: "2-4", payout: "$95" },
  // { id: "5", address: "11 Ocean Ave", time: "3-5", payout: "$120" },
];

const mockLocation = {
  latitude: 37.7749,
  longitude: -122.4194,
};

const DriverMarketPlaceScreen = () => {
  const theme = useTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);
  const { t } = useTranslation();

  const { isLoading, approveJob, denyJob } = useJobStore();

  const [decisions, setDecisions] = useState<
    Record<string, "APPROVE" | "DENY" | null>
  >({});

  const handleDecision = (jobId: string, value: "APPROVE" | "DENY") => {
    setDecisions((prev) => ({
      ...prev,
      [jobId]: value,
    }));
  };

  const handleContinue = () => {
    const hasApproved = Object.values(decisions).some((d) => d === "APPROVE");

    if (!hasApproved) {
      showToast("error", "Please approve at least one job");
      return;
    }

    try {
      mockJobs.forEach((job) => {
        const decision = decisions[job.id];

        if (decision === "APPROVE") {
          approveJob(job);
        } else if (decision === "DENY") {
          denyJob(job.id);
        }
      });

      router.push(ROUTES.APP.JOB_REVIEW);
    } catch (error) {
      console.log("Decision error:", error);
    }
  };

  if (isLoading) {
    return (
      <ScreenLayout
        showAuthHeader
        showFooter
        headerTitle={t(LocalizedStrings.DRIVER.MARKET_PLACE.TITLE)}
      >
        <DriverMarketplaceSkeleton />
      </ScreenLayout>
    );
  }

  if (mockJobs.length === 0) {
    return (
      <ScreenLayout
        showAuthHeader
        showFooter
        headerTitle={t(LocalizedStrings.DRIVER.MARKET_PLACE.TITLE)}
      >
        <EmptyState
          icon={<Ionicons name="briefcase-outline" size={34} color="#FA6600" />}
          title="No jobs available"
          description="There are no jobs available right now. Please check back later."
        />
      </ScreenLayout>
    );
  }

  return (
    <ScreenLayout
      showAuthHeader
      showFooter
      headerTitle={t(LocalizedStrings.DRIVER.MARKET_PLACE.TITLE)}
    >
      <ScrollView contentContainerStyle={styles.container}>
        <ThemeText style={styles.title}>
          {t(LocalizedStrings.DRIVER.MARKET_PLACE.INFO)}
        </ThemeText>

        {Platform.OS !== "web" && (
          <View style={styles.mapContainer}>
            <MapView
              style={StyleSheet.absoluteFillObject}
              initialRegion={{
                latitude: mockLocation.latitude,
                longitude: mockLocation.longitude,
                latitudeDelta: 0.01,
                longitudeDelta: 0.01,
              }}
            >
              <Marker coordinate={mockLocation} />
            </MapView>
          </View>
        )}

        <ThemeText style={styles.clickText}>
          {t(LocalizedStrings.DRIVER.MARKET_PLACE.CLICK_JOB)}
        </ThemeText>

        {mockJobs.map((job) => {
          const decision = decisions[job.id];

          return (
            <ThemeView key={job.id} style={styles.jobCard}>
              <View style={styles.topRow}>
                <View style={{ flex: 1 }}>
                  <ThemeText style={styles.jobText}>
                    {t(LocalizedStrings.DRIVER.MARKET_PLACE.ADDRESS)}:{" "}
                    {job.address}
                  </ThemeText>

                  <ThemeText style={styles.jobText}>
                    {t(LocalizedStrings.DRIVER.MARKET_PLACE.TIME_FRAME)}:{" "}
                    {job.time}
                  </ThemeText>

                  <ThemeText style={styles.jobText}>
                    {t(LocalizedStrings.DRIVER.MARKET_PLACE.PAYOUT_EST)}:{" "}
                    {job.payout}
                  </ThemeText>
                </View>

                <View style={styles.actionContainer}>
                  <TouchableOpacity
                    style={[
                      styles.actionBtn,
                      decision === "APPROVE" && styles.optionApproveActive,
                    ]}
                    onPress={() => handleDecision(job.id, "APPROVE")}
                  >
                    <ThemeText
                      style={[
                        styles.actionText,
                        decision === "APPROVE" && styles.optionTextActive,
                      ]}
                    >
                      {t(LocalizedStrings.DRIVER.MARKET_PLACE.APPROVE)}
                    </ThemeText>
                  </TouchableOpacity>

                  <TouchableOpacity
                    style={[
                      styles.actionBtn,
                      decision === "DENY" && styles.optionDenyActive,
                    ]}
                    onPress={() => handleDecision(job.id, "DENY")}
                  >
                    <ThemeText
                      style={[
                        styles.actionText,
                        decision === "DENY" && styles.optionTextActive,
                      ]}
                    >
                      {t(LocalizedStrings.DRIVER.MARKET_PLACE.DENY)}
                    </ThemeText>
                  </TouchableOpacity>
                </View>
              </View>
            </ThemeView>
          );
        })}

        {/* ✅ DISABLED UNTIL ALL SELECTED */}
        <Button
          title={t(LocalizedStrings.EXTRAS.CONTINUE)}
          onPress={handleContinue}
          size="large"
          fullWidth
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
      paddingTop: verticalScale(30),
      paddingBottom: verticalScale(120),
    },

    mapContainer: {
      width: "100%",
      height: moderateScale(200),
      borderRadius: moderateScale(12),
      overflow: "hidden",
      marginBottom: verticalScale(14),
    },

    title: {
      fontSize: moderateScale(24),
      fontWeight: "500",
      color: theme.colors.text.secondary,
      marginBottom: verticalScale(16),
      lineHeight: moderateScale(32),
    },

    clickText: {
      textAlign: "center",
      fontSize: moderateScale(14),
      color: "#FA6600",
      marginBottom: verticalScale(14),
      fontWeight: "500",
    },

    jobCard: {
      backgroundColor: "#F5F5F5",
      borderRadius: moderateScale(12),
      padding: moderateScale(14),
      marginBottom: verticalScale(14),
    },

    topRow: {
      flexDirection: "row",
      alignItems: "center",
    },

    jobText: {
      fontSize: moderateScale(14),
      color: theme.colors.text.primary,
      marginBottom: verticalScale(6),
    },

    actionContainer: {
      marginLeft: horizontalScale(10),
      justifyContent: "space-between",
      height: verticalScale(80),
    },

    actionBtn: {
      width: horizontalScale(75),
      height: verticalScale(36),
      borderRadius: moderateScale(20),
      borderWidth: 1,
      borderColor: theme.colors.text.primary,
      justifyContent: "center",
      alignItems: "center",
    },

    actionText: {
      fontSize: moderateScale(11),
      fontWeight: "600",
      color: theme.colors.text.primary,
    },

    optionApproveActive: {
      backgroundColor: "#FA6600",
      borderWidth: 0,
    },

    optionDenyActive: {
      backgroundColor: "#E53935",
      borderWidth: 0,
    },

    optionTextActive: {
      color: "#FFFFFF",
    },
  });

export default DriverMarketPlaceScreen;
