import { ThemeText } from "@/components/primitives/ThemeText";
import ScreenLayout from "@/components/shared/layout/screen_layout";
import Button from "@/components/ui/button";
import EmptyState from "@/components/ui/EmptyState";
import JobsSkeleton from "@/components/ui/skeletons/JobsSkeleton";
import { showToast } from "@/components/ui/Toast";
import { ROUTES } from "@/constants/routes";
import { Theme, useTheme } from "@/src/theme";
import {
  horizontalScale,
  moderateScale,
  verticalScale,
} from "@/src/utils/scale";
import { useJobStore } from "@/stores/jobStore";
import Ionicons from "@expo/vector-icons/Ionicons";
import { router } from "expo-router";
import React, { useMemo, useState } from "react";
import { FlatList, StyleSheet, TouchableOpacity, View } from "react-native";

type JobItem = {
  id: string;
  address: string;
  payout: string;
  startTime: number;
};

const mockJobs: JobItem[] = [
  { id: "1", address: "103 Main St", payout: "$139.5", startTime: 9 },
  { id: "2", address: "106 Thomas St", payout: "$85", startTime: 10 },

  { id: "3", address: "110 King St", payout: "$90", startTime: 9.5 },

  { id: "4", address: "120 Queen St", payout: "$75", startTime: 10.5 },

  { id: "5", address: "130 Park Ave", payout: "$120", startTime: 12 },
];

const JobReviewScreen = () => {
  const theme = useTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);

  const [jobs] = useState<JobItem[]>(mockJobs);
  const [selectedJobs, setSelectedJobs] = useState<string[]>([]);

  const { getAssignedJobs, assignedJobs, isLoading, startOnMyWay } =
    useJobStore();

  /**
   * ✅ 1 HOUR RULE
   */
  const canSelectJob = (newJob: JobItem) => {
    return selectedJobs.every((selectedId) => {
      const selectedJob = jobs.find((j) => j.id === selectedId);
      if (!selectedJob) return true;

      const diff = Math.abs(selectedJob.startTime - newJob.startTime);
      return diff >= 1;
    });
  };

  /**
   * ✅ TOGGLE SELECT
   */
  const toggleSelect = (job: JobItem) => {
    const isSelected = selectedJobs.includes(job.id);

    if (isSelected) {
      setSelectedJobs((prev) => prev.filter((id) => id !== job.id));
      return;
    }

    if (!canSelectJob(job)) {
      showToast("error", "Jobs must be at least 1 hour apart");
      return;
    }

    setSelectedJobs((prev) => [...prev, job.id]);
  };

  /**
   * ✅ CONTINUE (FIXED)
   */
  const handleContinue = () => {
    if (selectedJobs.length === 0) {
      showToast("error", "Please select at least one job");
      return;
    }

    router.push({
      pathname: ROUTES.APP.ARRIVAL_PICKUP,
      params: { jobId: selectedJobs[0] },
    });
  };

  const renderItem = ({ item }: { item: JobItem }) => {
    const isSelected = selectedJobs.includes(item.id);

    return (
      <View style={styles.rowWrapper}>
        {/* CARD */}
        <View style={styles.card}>
          <View style={styles.rowBetween}>
            <ThemeText style={styles.addressText}>
              {item.address} - {item.payout}
            </ThemeText>

            {/* TIME */}
            <View style={styles.timeRow}>
              <Ionicons
                name="time-outline"
                size={14}
                color="#FA6600"
                style={{ marginRight: horizontalScale(4) }}
              />
              <ThemeText style={styles.timeText}>{item.startTime}:00</ThemeText>
            </View>
          </View>
        </View>

        {/* BUTTON (UNCHANGED UI) */}
        <TouchableOpacity
          activeOpacity={0.7}
          onPress={() => toggleSelect(item)}
          style={[styles.statusButton, isSelected && styles.statusButtonActive]}
        >
          <ThemeText style={styles.statusText}>
            {isSelected ? "Selected" : "On My Way"}
          </ThemeText>
        </TouchableOpacity>
      </View>
    );
  };

  if (isLoading) {
    return (
      <ScreenLayout headerTitle="Job Review" showAuthHeader showFooter={false}>
        <JobsSkeleton />
      </ScreenLayout>
    );
  }

  if (jobs.length === 0) {
    return (
      <ScreenLayout headerTitle="Job Review" showAuthHeader showFooter={false}>
        <EmptyState
          icon={<Ionicons name="briefcase-outline" size={34} color="#FA6600" />}
          title="No jobs available"
          description="There are no jobs to review right now."
        />
      </ScreenLayout>
    );
  }

  return (
    <ScreenLayout headerTitle="Job Review" showAuthHeader showFooter={true}>
      <View style={styles.container}>
        <FlatList
          data={jobs}
          keyExtractor={(item) => item.id}
          renderItem={renderItem}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.listContent}
        />

        {/* CONTINUE BUTTON */}
        <View style={styles.footer}>
          <Button
            size="large"
            fullWidth
            title="Continue"
            onPress={handleContinue} // ✅ FIXED
          />
        </View>
      </View>
    </ScreenLayout>
  );
};

const createStyles = (theme: Theme) =>
  StyleSheet.create({
    container: {
      paddingHorizontal: moderateScale(10),
      paddingTop: verticalScale(40),
    },

    listContent: {
      paddingBottom: verticalScale(20),
    },

    rowWrapper: {
      flexDirection: "row",
      alignItems: "stretch",
      marginBottom: verticalScale(12),
    },

    card: {
      flex: 1,
      backgroundColor: "#F5F5F5",
      paddingHorizontal: moderateScale(14),
      paddingVertical: verticalScale(12),
      borderRadius: moderateScale(12),
      justifyContent: "center",
    },

    rowBetween: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
    },

    addressText: {
      fontSize: moderateScale(12),
      fontWeight: "500",
      color: theme.colors.text.primary,
      flex: 1,
      marginRight: horizontalScale(8),
    },

    timeRow: {
      flexDirection: "row",
      alignItems: "center",
    },

    timeText: {
      fontSize: moderateScale(12),
      fontWeight: "500",
      color: theme.colors.text.primary,
    },

    statusButton: {
      height: verticalScale(40),
      width: horizontalScale(120),
      borderRadius: moderateScale(30),
      borderWidth: 1,
      borderColor: theme.colors.text.secondary,
      justifyContent: "center",
      alignItems: "center",
      backgroundColor: "transparent",
      marginLeft: horizontalScale(10),
    },

    statusButtonActive: {
      backgroundColor: "#FA6600",
      borderWidth: 0,
    },

    statusText: {
      fontSize: moderateScale(14),
      color: theme.colors.text.secondary,
      fontWeight: "500",
    },

    footer: {
      paddingVertical: verticalScale(20),
    },
  });

export default JobReviewScreen;
