import { ThemeText } from "@/components/primitives/ThemeText";
import ScreenLayout from "@/components/shared/layout/screen_layout";
import EmptyState from "@/components/ui/EmptyState";
import JobsSkeleton from "@/components/ui/skeletons/JobsSkeleton";
import { ROUTES } from "@/constants/routes";
import { LocalizedStrings } from "@/src/i18n/localizedStrings";
import { Theme, useTheme } from "@/src/theme";
import {
  horizontalScale,
  moderateScale,
  verticalScale,
} from "@/src/utils/scale";
import Ionicons from "@expo/vector-icons/Ionicons";
import { router } from "expo-router";
import React, { useMemo } from "react";
import { useTranslation } from "react-i18next";
import { FlatList, StyleSheet, View } from "react-native";

type JobItem = {
  id: string;
  jobId?: string;
  status?: string;
  totalPrice?: string;
  createdAt?: string;
  pickupAddress?: {
    addressLine1?: string;
    city?: string;
    zipCode?: string;
  };
  loadSize?: string;
};

const LastBookingsScreen = () => {
  const theme = useTheme();
  const { t } = useTranslation();

  const styles = useMemo(() => createStyles(theme), [theme]);

  const allJobs: any = [];
  const isLoading = false;

  const formatDate = (dateString?: string) => {
    if (!dateString) return "N/A";
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      month: "short",
      day: "2-digit",
      year: "numeric",
    });
  };

  const getServiceName = (job: JobItem) => {
    // You can map based on loadSize if you want
    if (job?.loadSize === "quarter") return "Quarter Load Pickup";
    if (job?.loadSize === "half") return "Half Load Pickup";
    if (job?.loadSize === "full") return "Full Load Pickup";
    return "Junk Pickup Service";
  };

  const getLocationText = (job: JobItem) => {
    const addr = job?.pickupAddress;
    if (!addr) return "N/A";

    const addressLine = addr.addressLine1 || "";
    const city = addr.city || "";
    const zip = addr.zipCode || "";

    return `${addressLine}${city ? `, ${city}` : ""}${zip ? ` (${zip})` : ""}`;
  };

  const getPrice = (job: JobItem) => {
    const price = Number(job?.totalPrice || 0);
    return `$${price.toFixed(2)}`;
  };

  const getStatusUI = (status?: string) => {
    const normalized = status?.toLowerCase();

    if (normalized === "completed") {
      return {
        text: "Completed",
        textColor: "#0DA200",
        bgColor: "#E6F4EA",
      };
    }

    if (normalized === "cancelled") {
      return {
        text: "Cancelled",
        textColor: "#D70000",
        bgColor: "#FDEDED",
      };
    }

    if (normalized === "pending") {
      return {
        text: "Pending",
        textColor: "#E8670D",
        bgColor: "#FFF3E6",
      };
    }

    return {
      text: status || "Unknown",
      textColor: "#1D2844",
      bgColor: "#F2F2F2",
    };
  };

  const renderItem = ({ item }: { item: JobItem }) => {
    const statusUI = getStatusUI(item.status);

    return (
      <View style={styles.bookingContainer}>
        {/* Left side: service, location, date */}
        <View style={styles.leftContainer}>
          <ThemeText style={styles.serviceText}>
            {getServiceName(item)}
          </ThemeText>

          {/* Location */}
          <View style={styles.row}>
            <Ionicons
              name="location-outline"
              size={14}
              color="#FA6600"
              style={{ marginRight: horizontalScale(6) }}
            />
            <ThemeText style={styles.infoText}>
              {getLocationText(item)}
            </ThemeText>
          </View>

          {/* Date */}
          <View style={[styles.row, { marginTop: verticalScale(2) }]}>
            <Ionicons
              name="calendar-outline"
              size={14}
              color="#FA6600"
              style={{ marginRight: horizontalScale(6) }}
            />
            <ThemeText style={styles.infoText}>
              {formatDate(item.createdAt)}
            </ThemeText>
          </View>
        </View>

        {/* Right side: Price + Status */}
        <View>
          <ThemeText style={[styles.priceText, { color: statusUI.textColor }]}>
            {getPrice(item)}
          </ThemeText>

          <View
            style={[styles.statusBadge, { backgroundColor: statusUI.bgColor }]}
          >
            <ThemeText
              style={[styles.statusText, { color: statusUI.textColor }]}
            >
              {statusUI.text}
            </ThemeText>
          </View>
        </View>
      </View>
    );
  };

  if (isLoading) {
    return (
      <ScreenLayout
        headerTitle={t(LocalizedStrings.ONBOARDING.LAST_BOOKINGS.TITLE)}
        showAuthHeader
        showFooter={true}
        showLoader={false}
      >
        <JobsSkeleton />
      </ScreenLayout>
    );
  }

  if (allJobs?.length === 0) {
    return (
      <ScreenLayout
        headerTitle="No jobs available"
        showAuthHeader
        showBackButton={false}
        showFooter={true}
        showLoader={false}
      >
        <EmptyState
          icon={<Ionicons name="briefcase-outline" size={34} color="#FA6600" />}
          title="No jobs available"
          description="There are no jobs assigned to you right now. Please check back later."
          actionText="Go to Jobs"
          onAction={() => router.push(ROUTES.APP.JOB_REVIEW)}
        />
      </ScreenLayout>
    );
  }

  return (
    <ScreenLayout
      headerTitle={t(LocalizedStrings.ONBOARDING.LAST_BOOKINGS.TITLE)}
      showAuthHeader
      showLoader={isLoading}
      showFooter={false}
    >
      <FlatList
        data={allJobs || []}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={styles.listContainer}
        showsVerticalScrollIndicator={false}
      />
    </ScreenLayout>
  );
};

// ---------------- STYLES ----------------
const createStyles = (theme: Theme) =>
  StyleSheet.create({
    listContainer: {
      padding: moderateScale(20),
      paddingTop: moderateScale(40),
      paddingBottom: verticalScale(140),
    },

    bookingContainer: {
      flexDirection: "row",
      justifyContent: "space-between",
      backgroundColor: "#FFFFFF",
      paddingHorizontal: moderateScale(12),
      paddingVertical: verticalScale(12),
      marginBottom: verticalScale(12),
      borderRadius: moderateScale(10),
      shadowColor: "#000",
      shadowOpacity: 0.05,
      shadowOffset: { width: 0, height: 2 },
      shadowRadius: 6,
      elevation: 2,
      alignItems: "flex-start",
    },
    leftContainer: {
      flex: 1,
      justifyContent: "flex-start",
    },
    serviceText: {
      fontSize: moderateScale(14),
      fontWeight: "600",
      color: "#1D2844",
      marginBottom: verticalScale(6),
    },
    row: {
      flexDirection: "row",
      alignItems: "center",
    },
    infoText: {
      fontSize: moderateScale(12),
      fontWeight: "500",
      color: "#1D2844",
      flexShrink: 1,
    },
    priceText: {
      fontSize: moderateScale(16),
      fontWeight: "600",
      marginBottom: verticalScale(6),
    },
    statusBadge: {
      paddingHorizontal: moderateScale(10),
      paddingVertical: verticalScale(2),
      borderRadius: moderateScale(20),
      alignSelf: "flex-end",
    },
    statusText: {
      fontSize: moderateScale(10),
      fontWeight: "500",
    },
  });

export default LastBookingsScreen;
