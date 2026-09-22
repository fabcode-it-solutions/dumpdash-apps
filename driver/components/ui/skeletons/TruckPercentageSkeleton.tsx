import ThemeView from "@/components/primitives/ThemeView";
import { moderateScale, verticalScale } from "@/src/utils/scale";
import React from "react";
import { StyleSheet } from "react-native";
import Skeleton from "../Skeleton";

const TruckPercentageSkeleton = () => {
  return (
    <ThemeView style={styles.container}>
      {/* Image Placeholder */}
      <Skeleton
        height={moderateScale(160)}
        width="100%"
        borderRadius={moderateScale(14)}
        marginBottom={verticalScale(20)}
      />

      {/* Text Lines */}
      <Skeleton height={16} width="90%" marginBottom={8} />
      <Skeleton height={16} width="80%" marginBottom={8} />
      <Skeleton height={16} width="70%" marginBottom={verticalScale(25)} />

      {/* Button Placeholder */}
      <Skeleton
        height={verticalScale(52)}
        width="100%"
        borderRadius={moderateScale(14)}
      />
    </ThemeView>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingTop: verticalScale(40),
    paddingHorizontal: moderateScale(16),
    flex: 1,
  },
});

export default TruckPercentageSkeleton;
