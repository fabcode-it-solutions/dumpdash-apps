import ThemeView from "@/components/primitives/ThemeView";
import { moderateScale, verticalScale } from "@/src/utils/scale";
import React from "react";
import { StyleSheet, View } from "react-native";
import Skeleton from "../Skeleton";

const AddressSkeleton = () => {
  return (
    <ThemeView style={styles.container}>
      {[1, 2, 3].map((_, i) => (
        <View key={i} style={styles.card}>
          {/* Left Icon */}
          <Skeleton
            height={moderateScale(42)}
            width={moderateScale(42)}
            borderRadius={moderateScale(12)}
          />

          {/* Text */}
          <View style={{ flex: 1 }}>
            <Skeleton height={14} width="40%" marginBottom={8} />
            <Skeleton height={12} width="90%" marginBottom={6} />
            <Skeleton height={12} width="70%" />
          </View>

          {/* Menu Icon */}
          <Skeleton
            height={moderateScale(18)}
            width={moderateScale(18)}
            borderRadius={moderateScale(6)}
          />
        </View>
      ))}
    </ThemeView>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: moderateScale(16),
    paddingTop: moderateScale(40),
  },

  card: {
    flexDirection: "row",
    alignItems: "center",
    gap: moderateScale(12),

    backgroundColor: "#FFFFFF",
    borderRadius: moderateScale(12),

    paddingHorizontal: moderateScale(14),
    paddingVertical: verticalScale(14),
    marginBottom: verticalScale(12),

    shadowColor: "#000",
    shadowOpacity: 0.06,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 10,
    elevation: 3,
  },
});

export default AddressSkeleton;
