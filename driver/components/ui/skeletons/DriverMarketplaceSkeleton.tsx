import ThemeView from "@/components/primitives/ThemeView";
import {
  horizontalScale,
  moderateScale,
  verticalScale,
} from "@/src/utils/scale";
import React from "react";
import { StyleSheet, View } from "react-native";
import Skeleton from "../Skeleton";

const DriverMarketplaceSkeleton = () => {
  return (
    <ThemeView style={styles.container}>
      {/* Title */}
      <Skeleton height={20} width="70%" borderRadius={8} />

      {/* Map */}
      <View style={styles.mapContainer}>
        <Skeleton height="100%" width="100%" borderRadius={12} />
      </View>

      {/* Info text */}
      <Skeleton height={14} width="60%" borderRadius={8} />

      {/* Job cards */}
      {[1, 2, 3].map((_, index) => (
        <View key={index} style={styles.jobCard}>
          <View style={{ flex: 1 }}>
            <Skeleton height={12} width="80%" borderRadius={8} />
            <Skeleton height={12} width="60%" borderRadius={8} />
            <Skeleton height={12} width="50%" borderRadius={8} />
          </View>

          <View style={styles.actionContainer}>
            <Skeleton height={30} width={60} borderRadius={20} />
            <Skeleton height={30} width={60} borderRadius={20} />
          </View>
        </View>
      ))}

      {/* Button */}
      <View style={{ marginTop: verticalScale(30) }}>
        <Skeleton height={50} width="100%" borderRadius={12} />
      </View>
    </ThemeView>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: horizontalScale(16),
    paddingTop: verticalScale(30),
    paddingBottom: verticalScale(120),
    gap: verticalScale(16),
  },

  mapContainer: {
    height: moderateScale(200),
    borderRadius: moderateScale(12),
    overflow: "hidden",
  },

  jobCard: {
    flexDirection: "row",
    justifyContent: "space-between",
    backgroundColor: "#FFFFFF",
    padding: moderateScale(14),
    borderRadius: moderateScale(12),
  },

  actionContainer: {
    justifyContent: "space-between",
    marginLeft: horizontalScale(10),
  },
});

export default DriverMarketplaceSkeleton;
