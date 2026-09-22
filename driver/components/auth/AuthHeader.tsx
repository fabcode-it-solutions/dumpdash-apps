import {
  horizontalScale,
  moderateScale,
  verticalScale,
} from "@/src/utils/scale";
import Ionicons from "@expo/vector-icons/Ionicons";
import { router } from "expo-router";
import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

interface AuthHeaderProps {
  title: string;
  showBack?: boolean;
  fallbackRoute?: string; // ✅ add this
}

const AuthHeader = ({
  title,
  showBack = true,
  fallbackRoute = "/(auth)/sign_up", // ✅ default fallback
}: AuthHeaderProps) => {
  const canGoBack = router.canGoBack();

  const handleBack = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace(fallbackRoute);
    }
  };

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: "#E8670D",
          width: horizontalScale(430),
        },
      ]}
    >
      <View style={styles.row}>
        {showBack && canGoBack && (
          <TouchableOpacity
            style={styles.backBtn}
            onPress={handleBack}
            activeOpacity={0.8}
          >
            <Ionicons
              name="chevron-back"
              size={moderateScale(22)}
              color="#FA6600"
            />
          </TouchableOpacity>
        )}

        <View style={styles.titleContainer}>
          <Text style={styles.title} numberOfLines={1}>
            {title}
          </Text>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    height: verticalScale(150),
    borderBottomLeftRadius: moderateScale(28),
    borderBottomRightRadius: moderateScale(28),
    justifyContent: "flex-end",
    paddingBottom: verticalScale(20),
    paddingHorizontal: horizontalScale(20),
  },

  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: horizontalScale(12),
  },

  backBtn: {
    width: moderateScale(40),
    height: moderateScale(40),
    borderRadius: moderateScale(20),
    backgroundColor: "#FFFFFF",
    justifyContent: "center",
    alignItems: "center",
  },

  titleContainer: {
    flex: 1,
    justifyContent: "center",
  },

  title: {
    fontSize: moderateScale(24),
    fontWeight: "600",
    color: "#FFFFFF",
    lineHeight: verticalScale(36),
  },
});

export default AuthHeader;
