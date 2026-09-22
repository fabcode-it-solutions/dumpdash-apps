import { ThemeText } from "@/components/primitives/ThemeText";
import ThemeView from "@/components/primitives/ThemeView";
import ScreenLayout from "@/components/shared/layout/screen_layout";
import Button from "@/components/ui/button";
import EmptyState from "@/components/ui/EmptyState";
import DriverPerformanceSkeleton from "@/components/ui/skeletons/DriverPerformanceSkeleton";
import { ROUTES } from "@/constants/routes";
import { Theme, useTheme } from "@/src/theme";
import {
  horizontalScale,
  moderateScale,
  verticalScale,
} from "@/src/utils/scale";
import { useNotificationStore } from "@/stores/notificationStore";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { useMemo } from "react";
import { StyleSheet, View } from "react-native";

const DriverPerformanceScreen = () => {
  const theme = useTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);
  const { isLoading } = useNotificationStore();

  const handleViewStrike = () => {
    router.push(ROUTES.APP.STRIKE_SYSTEM);
  };

  const handleReturnDriver = () => {
    router.back();
  };

  const handleReturnJobs = () => {
    router.push(ROUTES.APP.JOB_REVIEW);
  };

  const performancePoints = [
    { label: "Performance Tracking", value: "92%" },
    { label: "Timeliness", value: "95%" },
    { label: "Photo Compliance", value: "tick" },
    { label: "No-shows", value: "0" },
    { label: "Cancellations", value: "2" },
    { label: "Ratings", value: "115" },
  ];

  // ✅ Loading state
  if (isLoading) {
    return (
      <ScreenLayout
        showAuthHeader
        headerTitle="Performance Tracking"
        showFooter
      >
        <DriverPerformanceSkeleton />
      </ScreenLayout>
    );
  }

  if (!isLoading && performancePoints.length === 0) {
    return (
      <ScreenLayout
        headerTitle="Performance Tracking"
        showAuthHeader
        showFooter
      >
        <EmptyState
          icon={
            <Ionicons name="stats-chart-outline" size={34} color="#FA6600" />
          }
          title="No performance data"
          description="Your performance stats will appear here once you start completing jobs."
        />
      </ScreenLayout>
    );
  }

  return (
    <ScreenLayout showAuthHeader headerTitle="Performance Tracking" showFooter>
      <ThemeView padded style={styles.container}>
        {/* Performance Points */}
        {performancePoints.map((point, index) => (
          <View key={index} style={styles.pointBox}>
            <ThemeText style={styles.pointLabel}>{point.label}</ThemeText>

            {point.value === "tick" ? (
              <Ionicons
                name="checkmark-circle"
                size={moderateScale(20)}
                color="#4CAF50"
              />
            ) : (
              <ThemeText style={styles.pointValue}>{point.value}</ThemeText>
            )}
          </View>
        ))}

        {/* Buttons */}
        <Button
          title="View Strike System"
          size="large"
          fullWidth
          onPress={handleViewStrike}
          style={{ marginTop: verticalScale(20) }}
        />

        <Button
          title="Return to Driver"
          size="large"
          variant="outline"
          fullWidth
          onPress={handleReturnDriver}
          style={{ marginTop: verticalScale(12) }}
        />

        <Button
          title="Return to Jobs Review"
          size="large"
          variant="outline"
          fullWidth
          onPress={handleReturnJobs}
          style={{ marginTop: verticalScale(12) }}
        />
      </ThemeView>
    </ScreenLayout>
  );
};

const createStyles = (theme: Theme) =>
  StyleSheet.create({
    container: {
      flex: 1,
      gap: verticalScale(16),
      paddingTop: verticalScale(40),
      paddingBottom: verticalScale(120),
    },

    pointBox: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      backgroundColor: "#F5F5F5",
      paddingVertical: verticalScale(12),
      paddingHorizontal: horizontalScale(16),
      borderRadius: moderateScale(10),
      borderWidth: 1,
      borderColor: "#E0E0E0",
    },

    pointLabel: {
      fontSize: moderateScale(18),
      color: theme.colors.text.primary,
    },

    pointValue: {
      fontSize: moderateScale(20),
      fontWeight: "600",
      color: theme.colors.text.primary,
    },
  });

export default DriverPerformanceScreen;
