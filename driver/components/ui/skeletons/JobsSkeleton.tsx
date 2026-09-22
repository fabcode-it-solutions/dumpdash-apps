import ThemeView from "@/components/primitives/ThemeView";
import { moderateScale, verticalScale } from "@/src/utils/scale";
import React from "react";
import { StyleSheet, View } from "react-native";
import Skeleton from "../Skeleton";

const JobsSkeleton = () => {
  return (
    <ThemeView style={styles.container}>
      {[1, 2, 3, 4, 5].map((_, index) => (
        <View key={index} style={styles.bookingContainer}>
          {/* LEFT SIDE */}
          <View style={styles.leftContainer}>
            {/* Service Name */}
            <Skeleton
              height={18}
              width="70%"
              borderRadius={8}
              marginBottom={10}
            />

            {/* Location Row */}
            <View style={styles.row}>
              <Skeleton height={14} width={14} borderRadius={7} />
              <Skeleton height={14} width="75%" borderRadius={8} />
            </View>

            {/* Date Row */}
            <View style={[styles.row, { marginTop: verticalScale(8) }]}>
              <Skeleton height={14} width={14} borderRadius={7} />
              <Skeleton height={14} width="55%" borderRadius={8} />
            </View>
          </View>

          {/* RIGHT SIDE */}
          <View style={styles.rightContainer}>
            {/* Price */}
            <Skeleton
              height={18}
              width={60}
              borderRadius={8}
              marginBottom={10}
            />

            {/* Status Badge */}
            <Skeleton height={20} width={70} borderRadius={20} />
          </View>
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

  bookingContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    backgroundColor: "#FFFFFF",
    paddingHorizontal: moderateScale(12),
    paddingVertical: verticalScale(12),
    marginBottom: verticalScale(12),
    borderRadius: moderateScale(10),

    shadowColor: "#000",
    shadowOpacity: 0.06,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 6,
    elevation: 2,

    alignItems: "flex-start",
  },

  leftContainer: {
    flex: 1,
  },

  rightContainer: {
    alignItems: "flex-end",
    justifyContent: "flex-start",
    marginLeft: moderateScale(10),
  },

  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: moderateScale(8),
  },
});

export default JobsSkeleton;
