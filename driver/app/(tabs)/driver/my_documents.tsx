import { ThemeText } from "@/components/primitives/ThemeText";
import ScreenLayout from "@/components/shared/layout/screen_layout";
import { Theme, useTheme } from "@/src/theme";
import {
  horizontalScale,
  moderateScale,
  verticalScale,
} from "@/src/utils/scale";
import Ionicons from "@expo/vector-icons/Ionicons";
import { useLocalSearchParams } from "expo-router";
import React, { useMemo } from "react";
import { StyleSheet, View } from "react-native";

const documents = [
  {
    title: "Driver’s License",
    expiry: "12/10/2028",
  },
  {
    title: "Vehicle Registration",
    expiry: "12/10/2028",
  },
  {
    title: "Vehicle Insurance",
    expiry: "12/10/2028",
  },
];

const MyDocumentsScreen = () => {
  const theme = useTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);
  const { from } = useLocalSearchParams();
  const isFromFooter = from === "footer";

  return (
    <ScreenLayout
      headerTitle="My Documents"
      showAuthHeader
      showFooter={isFromFooter}
    >
      <View style={styles.container}>
        {documents.map((item, index) => (
          <View key={index} style={styles.card}>
            {/* Left Section */}
            <View style={styles.leftSection}>
              <Ionicons
                name="checkmark-circle"
                size={24}
                color="#FA6600"
                style={{ marginRight: horizontalScale(12) }}
              />

              <View style={{ flex: 1 }}>
                <ThemeText style={styles.title}>{item.title}</ThemeText>
                <ThemeText style={styles.expiry}>
                  Expires: {item.expiry}
                </ThemeText>
              </View>
            </View>

            {/* Right Badge */}
            <View style={styles.badge}>
              <ThemeText style={styles.badgeText}>Verified</ThemeText>
            </View>
          </View>
        ))}
      </View>
    </ScreenLayout>
  );
};

const createStyles = (theme: Theme) =>
  StyleSheet.create({
    container: {
      flex: 1,
      paddingHorizontal: moderateScale(20),
      paddingTop: verticalScale(40),
    },

    card: {
      width: "100%", // ✅ ensures equal width on all devices
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      backgroundColor: "#F5F5F5",
      borderRadius: moderateScale(14),
      paddingVertical: verticalScale(16),
      paddingHorizontal: moderateScale(16),
      marginBottom: verticalScale(18),
    },

    leftSection: {
      flexDirection: "row",
      alignItems: "center",
      flex: 1,
      marginRight: horizontalScale(10),
    },

    title: {
      fontSize: moderateScale(16),
      fontWeight: "500",
      color: theme.colors.text.primary,
      marginBottom: verticalScale(4),
    },

    expiry: {
      fontSize: moderateScale(12),
      color: theme.colors.text.primary,
    },

    badge: {
      backgroundColor: "#0DA200",
      paddingHorizontal: moderateScale(12),
      paddingVertical: verticalScale(6),
      borderRadius: moderateScale(20),
    },

    badgeText: {
      fontSize: moderateScale(10),
      color: theme.colors.text.secondary,
      fontWeight: "500",
    },
  });

export default MyDocumentsScreen;
