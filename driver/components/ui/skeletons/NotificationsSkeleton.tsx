import ThemeView from "@/components/primitives/ThemeView";
import { moderateScale, verticalScale } from "@/src/utils/scale";
import React from "react";
import { StyleSheet, View } from "react-native";
import Skeleton from "../Skeleton";

const NotificationsSkeleton = () => {
  return (
    <ThemeView style={styles.container}>
      {[1, 2, 3, 4, 5].map((_, index) => (
        <View key={index} style={styles.card}>
          {/* Title Row */}
          <View style={styles.titleRow}>
            <View style={styles.leftTitle}>
              <Skeleton height={16} width={16} borderRadius={8} />
              <Skeleton height={14} width="55%" borderRadius={8} />
            </View>

            <Skeleton height={12} width={60} borderRadius={8} />
          </View>

          {/* Description */}
          <Skeleton height={12} width="90%" borderRadius={8} marginBottom={6} />
          <Skeleton height={12} width="75%" borderRadius={8} />
        </View>
      ))}
    </ThemeView>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: moderateScale(20),
    paddingTop: moderateScale(40),
    paddingBottom: verticalScale(140),
  },

  card: {
    borderRadius: moderateScale(10),
    backgroundColor: "#FFFFFF",
    paddingHorizontal: moderateScale(12),
    paddingVertical: verticalScale(12),
    marginBottom: verticalScale(12),

    shadowColor: "#000",
    shadowOpacity: 0.06,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 10,
    elevation: 3,
  },

  titleRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: verticalScale(10),
  },

  leftTitle: {
    flexDirection: "row",
    alignItems: "center",
    gap: moderateScale(8),
    flex: 1,
  },
});

export default NotificationsSkeleton;
