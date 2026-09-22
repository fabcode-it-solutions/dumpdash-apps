import { ThemeText } from "@/components/primitives/ThemeText";
import ThemeView from "@/components/primitives/ThemeView";
import ScreenLayout from "@/components/shared/layout/screen_layout";
import { ROUTES } from "@/constants/routes";
import { Theme, useTheme } from "@/src/theme";
import {
  horizontalScale,
  moderateScale,
  verticalScale,
} from "@/src/utils/scale";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { useMemo, useState } from "react";
import { Dimensions, StyleSheet, TouchableOpacity, View } from "react-native";

const { width } = Dimensions.get("window");

const JobAssignedScreen = () => {
  const theme = useTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);

  const [selected, setSelected] = useState<string | null>(null);
  const timeLeft = 30;

  return (
    <ScreenLayout headerTitle="Job Assigned" showAuthHeader showFooter>
      <ThemeView padded style={styles.container}>
        {/* LOCATION CARD */}
        <View style={styles.locationCard}>
          <View style={styles.locationRow}>
            <View style={styles.redDot} />
            <View style={{ flex: 1 }}>
              <ThemeText style={styles.locationTitle}>Pickup</ThemeText>
              <ThemeText style={styles.locationAddress}>
                123 Main Street, Los Angeles
              </ThemeText>
            </View>
          </View>

          <View style={styles.dottedLine} />

          <View style={styles.locationRow}>
            <View style={styles.greenDot} />
            <View style={{ flex: 1 }}>
              <ThemeText style={styles.locationTitle}>Drop-off</ThemeText>
              <ThemeText style={styles.locationAddress}>
                890 Sunset Blvd, Los Angeles
              </ThemeText>
            </View>

            <View style={styles.badge}>
              <Ionicons
                name="time-outline"
                size={moderateScale(14)}
                color="#FA6600"
                style={{ marginRight: 4 }}
              />
              <ThemeText style={styles.badgeText}>10 min ago</ThemeText>
            </View>
          </View>
        </View>

        {/* JOB DETAILS TITLE */}
        <ThemeText style={styles.sectionTitle}>Job Details</ThemeText>

        {/* DETAILS CARDS */}
        <View style={styles.cardsRow}>
          <View style={styles.card}>
            <ThemeText style={styles.cardLabel}>
              Furniture Moving Service
            </ThemeText>
            <ThemeText style={styles.cardValueText} numberOfLines={2}>
              {/* Furniture Moving */}
            </ThemeText>
          </View>

          <View style={styles.card}>
            <ThemeText style={styles.cardLabel}>Pay</ThemeText>
            <ThemeText style={styles.cardValue}>$200.00</ThemeText>
          </View>

          <View style={styles.card}>
            <ThemeText style={styles.cardLabel}>Distance</ThemeText>
            <ThemeText style={styles.cardValue}>5.4 Km</ThemeText>
          </View>
        </View>

        {/* BUTTONS (UNCHANGED) */}
        <View style={styles.optionRow}>
          {/* DECLINE */}
          <TouchableOpacity
            style={[
              styles.optionButton,
              selected === "decline" && styles.optionActive,
            ]}
            onPress={() => {
              setSelected("decline");
              router.back();
            }}
            disabled={timeLeft <= 0}
          >
            <ThemeText
              style={[
                styles.optionText,
                selected === "decline" && styles.optionTextActive,
              ]}
            >
              Decline
            </ThemeText>
          </TouchableOpacity>

          {/* ACCEPT */}
          <TouchableOpacity
            style={[
              styles.optionButton,
              selected === "accept" && styles.optionActive,
            ]}
            onPress={() => {
              setSelected("accept");
              router.push(ROUTES.APP.ON_MY_WAY);
            }}
            disabled={timeLeft <= 0}
          >
            <ThemeText
              style={[
                styles.optionText,
                selected === "accept" && styles.optionTextActive,
              ]}
            >
              Accept
            </ThemeText>
          </TouchableOpacity>
        </View>

        <ThemeText style={styles.timerText}>
          You have 30 seconds to accept this job.
        </ThemeText>
      </ThemeView>
    </ScreenLayout>
  );
};

const CARD_SPACING = horizontalScale(12);
const TOTAL_HORIZONTAL_PADDING = moderateScale(32); // ThemeView padded approx
const CARD_WIDTH = (width - TOTAL_HORIZONTAL_PADDING - CARD_SPACING * 2) / 3;

const createStyles = (theme: Theme) =>
  StyleSheet.create({
    container: {
      flex: 1,
      paddingTop: verticalScale(40),
    },

    locationCard: {
      backgroundColor: "#F5F5F5",
      borderRadius: moderateScale(16),
      padding: moderateScale(16),
      marginBottom: verticalScale(20),
    },

    locationRow: {
      flexDirection: "row",
      alignItems: "center",
    },

    redDot: {
      width: moderateScale(14),
      height: moderateScale(14),
      borderRadius: 100,
      backgroundColor: "#E53935",
      marginRight: moderateScale(12),
    },

    greenDot: {
      width: moderateScale(14),
      height: moderateScale(14),
      borderRadius: 100,
      backgroundColor: "#4CAF50",
      marginRight: moderateScale(12),
    },

    dottedLine: {
      borderLeftWidth: 2,
      borderStyle: "dashed",
      borderColor: "#D1D5DB",
      height: verticalScale(30),
      marginLeft: moderateScale(6),
    },

    locationTitle: {
      fontSize: moderateScale(14),
      fontWeight: "600",
      color: theme.colors.text.primary,
    },

    locationAddress: {
      fontSize: moderateScale(13),
      color: theme.colors.text.primary,
      marginTop: verticalScale(2),
    },

    badge: {
      flexDirection: "row",
      alignItems: "center",
      backgroundColor: "#FA660026",
      paddingHorizontal: moderateScale(10),
      paddingVertical: verticalScale(6),
      borderRadius: moderateScale(20),
    },

    badgeText: {
      fontSize: moderateScale(11),
      color: "#1D2844",
      fontWeight: "500",
    },

    sectionTitle: {
      fontSize: moderateScale(16),
      fontWeight: "700",
      marginBottom: verticalScale(12),
      color: theme.colors.text.secondary,
    },

    cardsRow: {
      flexDirection: "row",
      justifyContent: "space-between",
      marginBottom: verticalScale(25),
    },

    card: {
      width: CARD_WIDTH,
      backgroundColor: "#F5F5F5",
      borderRadius: moderateScale(12),
      paddingVertical: verticalScale(18),
      paddingHorizontal: moderateScale(8),
      alignItems: "center",
      justifyContent: "center",
    },

    cardLabel: {
      fontSize: moderateScale(12),
      fontWeight: "500",
      color: theme.colors.text.primary,
      marginBottom: verticalScale(6),
      textAlign: "center",
    },

    cardValue: {
      fontSize: moderateScale(16),
      fontWeight: "600",
      color: "#FA6600",
    },

    cardValueText: {
      fontSize: moderateScale(14),
      fontWeight: "600",
      color: theme.colors.text.secondary,
      textAlign: "center",
    },

    optionRow: {
      flexDirection: "row",
      justifyContent: "space-between",
      gap: horizontalScale(12),
    },

    optionButton: {
      flex: 1,
      height: verticalScale(44),
      borderRadius: moderateScale(30),
      borderWidth: 1,
      borderColor: theme.colors.text.secondary,
      justifyContent: "center",
      alignItems: "center",
      backgroundColor: "transparent",
    },

    optionActive: {
      backgroundColor: "#FA6600",
      borderColor: "#FA6600",
    },

    optionText: {
      fontSize: moderateScale(14),
      color: theme.colors.text.secondary,
      fontWeight: "500",
    },

    optionTextActive: {
      color: "#FFFFFF",
      fontWeight: "600",
    },

    timerText: {
      textAlign: "center",
      marginTop: verticalScale(15),
      fontSize: moderateScale(13),
      color: theme.colors.text.secondary,
    },
  });

export default JobAssignedScreen;
