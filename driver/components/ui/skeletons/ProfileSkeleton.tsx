import ThemeView from "@/components/primitives/ThemeView";
import {
  horizontalScale,
  moderateScale,
  verticalScale,
} from "@/src/utils/scale";
import React from "react";
import { StyleSheet, View } from "react-native";
import Skeleton from "../Skeleton";

const ProfileSkeleton = () => {
  return (
    <ThemeView style={styles.container}>
      {/* Avatar */}
      <View style={styles.center}>
        <Skeleton
          height={moderateScale(100)}
          width={moderateScale(100)}
          borderRadius={moderateScale(50)}
        />
      </View>

      {/* Name */}
      <View style={styles.center}>
        <Skeleton height={18} width="50%" marginBottom={8} />
        <Skeleton height={14} width="40%" marginBottom={6} />

        {/* Rating */}
        <Skeleton height={14} width={60} />
      </View>

      {/* Button */}
      <View style={{ marginTop: verticalScale(16) }}>
        <Skeleton height={45} width="100%" borderRadius={10} />
      </View>

      {/* List Items */}
      <View style={styles.listWrapper}>
        {[1, 2, 3].map((_, index) => (
          <View key={index} style={styles.listItem}>
            <View style={styles.leftRow}>
              <Skeleton height={20} width={20} borderRadius={10} />
              <Skeleton height={14} width={120} borderRadius={8} />
            </View>

            <Skeleton height={14} width={14} borderRadius={7} />
          </View>
        ))}
      </View>
    </ThemeView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: horizontalScale(16),
    paddingTop: verticalScale(40),
    paddingBottom: verticalScale(100),
  },

  center: {
    alignItems: "center",
    marginBottom: verticalScale(12),
  },

  listWrapper: {
    marginTop: verticalScale(10),
    gap: verticalScale(12),
  },

  listItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#F5F5F5",
    borderRadius: moderateScale(10),
    paddingVertical: verticalScale(16),
    paddingHorizontal: moderateScale(14),
  },

  leftRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: moderateScale(10),
  },
});

export default ProfileSkeleton;
