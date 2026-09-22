import ThemeView from "@/components/primitives/ThemeView";
import {
  horizontalScale,
  moderateScale,
  verticalScale,
} from "@/src/utils/scale";
import React from "react";
import { StyleSheet, View } from "react-native";
import Skeleton from "../Skeleton";

const DriverPerformanceSkeleton = () => {
  return (
    <ThemeView style={styles.container}>
      {[1, 2, 3, 4, 5, 6].map((_, index) => (
        <View key={index} style={styles.pointBox}>
          <Skeleton height={18} width="50%" borderRadius={8} />
          <Skeleton height={20} width={40} borderRadius={10} />
        </View>
      ))}

      {/* Buttons Skeleton */}
      <View style={{ marginTop: verticalScale(20) }}>
        <Skeleton height={50} width="100%" borderRadius={12} />
      </View>

      <View style={{ marginTop: verticalScale(12) }}>
        <Skeleton height={50} width="100%" borderRadius={12} />
      </View>

      <View style={{ marginTop: verticalScale(12) }}>
        <Skeleton height={50} width="100%" borderRadius={12} />
      </View>
    </ThemeView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: horizontalScale(16),
    paddingTop: verticalScale(40),
    paddingBottom: verticalScale(120),
    gap: verticalScale(16),
  },

  pointBox: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    paddingVertical: verticalScale(12),
    paddingHorizontal: horizontalScale(16),
    borderRadius: moderateScale(10),
  },
});

export default DriverPerformanceSkeleton;
