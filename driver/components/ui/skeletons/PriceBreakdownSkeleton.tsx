import ThemeView from "@/components/primitives/ThemeView";
import { moderateScale, verticalScale } from "@/src/utils/scale";
import React from "react";
import { StyleSheet } from "react-native";
import Skeleton from "../Skeleton";

const PriceBreakdownSkeleton = () => {
  return (
    <ThemeView style={styles.container}>
      {/* Title */}
      <Skeleton height={28} width="70%" marginBottom={verticalScale(25)} />

      {/* Breakdown Card */}
      <Skeleton
        height={moderateScale(180)}
        width="100%"
        borderRadius={moderateScale(10)}
        marginBottom={verticalScale(25)}
      />

      {/* Total */}
      <Skeleton height={28} width="60%" marginBottom={verticalScale(25)} />

      {/* Buttons */}
      <Skeleton
        height={verticalScale(52)}
        width="100%"
        borderRadius={moderateScale(14)}
        marginBottom={verticalScale(12)}
      />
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
    paddingTop: verticalScale(20),
    paddingHorizontal: moderateScale(16),
    flex: 1,
  },
});

export default PriceBreakdownSkeleton;
