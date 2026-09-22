import ThemeView from "@/components/primitives/ThemeView";
import { moderateScale, verticalScale } from "@/src/utils/scale";
import React from "react";
import { StyleSheet, View } from "react-native";
import Skeleton from "../Skeleton";

const HomeSkeleton = () => {
  return (
    <ThemeView style={styles.container}>
      {/* Switch */}
      <View style={styles.switchWrapper}>
        <Skeleton height={20} width="40%" borderRadius={8} />
      </View>

      {/* Title */}
      <Skeleton height={18} width="50%" borderRadius={8} />

      {/* Cards */}
      <View style={styles.cardsRow}>
        {[1, 2, 3].map((_, index) => (
          <View key={index} style={styles.card}>
            <Skeleton height={12} width="70%" borderRadius={8} />
            <View style={{ marginTop: verticalScale(10) }}>
              <Skeleton height={18} width={40} borderRadius={8} />
            </View>
          </View>
        ))}
      </View>

      {/* Info text */}
      <Skeleton height={14} width="90%" borderRadius={8} />

      {/* Button */}
      <View style={{ marginTop: verticalScale(24) }}>
        <Skeleton height={50} width="100%" borderRadius={12} />
      </View>
    </ThemeView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: moderateScale(16),
    paddingTop: verticalScale(40),
    gap: verticalScale(20),
  },

  switchWrapper: {
    backgroundColor: "#F5F5F5",
    borderRadius: moderateScale(12),
    padding: moderateScale(14),
  },

  cardsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
  },

  card: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    borderRadius: moderateScale(14),
    paddingVertical: verticalScale(20),
    alignItems: "center",
    marginHorizontal: moderateScale(6),
  },
});

export default HomeSkeleton;
