import { ThemeText } from "@/components/primitives/ThemeText";
import ThemeView from "@/components/primitives/ThemeView";
import ScreenLayout from "@/components/shared/layout/screen_layout";
import { Theme, useTheme } from "@/src/theme";
import { moderateScale, verticalScale } from "@/src/utils/scale";
import { Ionicons } from "@expo/vector-icons";
import { useMemo } from "react";
import { StyleSheet, View } from "react-native";

const JobCompletedScreen = () => {
  const theme = useTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);

  return (
    <ScreenLayout
      showAuthHeader
      showFooter
      showLoader={false}
      headerTitle="Job Completed"
    >
      <ThemeView padded style={styles.contentContainer}>
        {/* Tick Icon */}
        <ThemeView style={styles.iconWrapper}>
          <Ionicons name="checkmark" size={moderateScale(30)} color="#FFFFFF" />
        </ThemeView>

        {/* Title */}
        <ThemeText style={styles.titleText}>
          You have Marked the Job{"\n"}Complete. Your Payout of $235.00 is on
          the Way!
        </ThemeText>

        {/* Earnings Box */}
        <View style={styles.earningsBox}>
          <View style={styles.row}>
            <ThemeText style={styles.boxLabel}>Base Earnings</ThemeText>
            <ThemeText style={styles.boxValue}>$185.00</ThemeText>
          </View>

          <View style={styles.row}>
            <ThemeText style={styles.boxLabel}>Gas Reimbursement</ThemeText>
            <ThemeText style={styles.boxValue}>$50.00</ThemeText>
          </View>

          <View style={styles.underline} />

          <View style={styles.row}>
            <ThemeText style={[styles.boxLabel, styles.totalLabel]}>
              Total
            </ThemeText>
            <ThemeText style={[styles.boxValue, styles.totalValue]}>
              $235.00
            </ThemeText>
          </View>
        </View>

        {/* Footer Info */}
        <ThemeText style={styles.footerText}>
          Funds will be sent to your account via Stripe, and logged for 1099
          reporting.
        </ThemeText>
      </ThemeView>
    </ScreenLayout>
  );
};

const createStyles = (theme: Theme) =>
  StyleSheet.create({
    contentContainer: {
      flex: 1,
      paddingTop: verticalScale(40),
      alignItems: "center",
      paddingHorizontal: moderateScale(20),
      gap: verticalScale(20),
    },

    iconWrapper: {
      width: moderateScale(70),
      height: moderateScale(70),
      backgroundColor: "#FA6600",
      borderRadius: moderateScale(50),
      alignItems: "center",
      justifyContent: "center",
    },

    titleText: {
      fontSize: moderateScale(24),
      lineHeight: moderateScale(32),
      fontWeight: "600",
      color: theme.colors.text.secondary,
      textAlign: "center",
    },

    earningsBox: {
      width: "100%",
      backgroundColor: "#F5F5F5",
      borderRadius: moderateScale(10),
      padding: moderateScale(16),
      gap: verticalScale(12),
    },

    row: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
    },

    boxLabel: {
      fontSize: moderateScale(16),
      color: theme.colors.text.primary,
    },

    boxValue: {
      fontSize: moderateScale(16),
      color: theme.colors.text.primary,
      fontWeight: "600",
    },

    underline: {
      borderBottomWidth: 1,
      borderBottomColor: "#E0E0E0",
      marginVertical: verticalScale(6),
    },

    totalLabel: {
      fontWeight: "600",
    },

    totalValue: {
      fontWeight: "700",
    },

    footerText: {
      fontSize: moderateScale(16),
      color: theme.colors.text.secondary,
      textAlign: "center",
      lineHeight: moderateScale(20),
      marginTop: verticalScale(16),
      paddingHorizontal: moderateScale(10),
    },
  });

export default JobCompletedScreen;
