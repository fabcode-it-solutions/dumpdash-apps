import { ThemeText } from "@/components/primitives/ThemeText";
import ThemeView from "@/components/primitives/ThemeView";
import ScreenLayout from "@/components/shared/layout/screen_layout";
import Button from "@/components/ui/button";
import { ROUTES } from "@/constants/routes";
import { Theme, useTheme } from "@/src/theme";
import { moderateScale, verticalScale } from "@/src/utils/scale";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { useMemo } from "react";
import { StyleSheet, View } from "react-native";

const AccountActionRequiredScreen = () => {
  const theme = useTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);

  const handleTemporarySuspension = () => {
    // router.push("/temporary-suspension");
  };

  const handlePermanentRemoval = () => {
    // router.push("/permanent-removal");
  };

  const handleViewViolations = () => {
    router.push(ROUTES.APP.AUTOMATIC_SUSPENSION);
  };

  const globalRules = [
    "Driver cannot add fees on site",
    "Driver cannot do side work",
    "Driver cannot bypass the app",
    "All approvals must go through the app or website",
  ];

  return (
    <ScreenLayout
      showAuthHeader
      headerTitle="Account Action Required"
      showFooter
    >
      <ThemeView padded style={styles.contentContainer}>
        {/* Warning Icon */}
        <ThemeView style={styles.iconWrapper}>
          <Ionicons name="warning" size={moderateScale(36)} color="#FA6600" />
        </ThemeView>

        {/* Title */}
        <ThemeText style={styles.titleText}>
          Warning: Repeat Violations!
        </ThemeText>

        {/* Description */}
        <ThemeText style={styles.subText}>
          Your account has been suspended due to repeated performance
          violations. You are at risk of permanent removal.
        </ThemeText>

        {/* Consequences Text */}
        <ThemeText style={styles.consequencesText}>Consequences</ThemeText>

        {/* Buttons */}
        <Button
          title="Temporary Suspension"
          size="large"
          fullWidth
          onPress={handleTemporarySuspension}
        />

        <Button
          title="Permanent Removal"
          size="large"
          variant="outline"
          fullWidth
          onPress={handlePermanentRemoval}
        />

        <Button
          title="View Violations"
          size="large"
          variant="outline"
          fullWidth
          onPress={handleViewViolations}
        />

        {/* Global Rules */}
        <ThemeView style={styles.rulesBox}>
          <ThemeText style={styles.rulesTitle}>Global Rules</ThemeText>
          {globalRules.map((rule, index) => (
            <View key={index} style={styles.ruleRow}>
              <Ionicons
                name="ellipse"
                size={6}
                color={theme.colors.text.secondary}
                style={{ marginTop: 6 }}
              />
              <ThemeText style={styles.ruleText}>{rule}</ThemeText>
            </View>
          ))}
        </ThemeView>
      </ThemeView>
    </ScreenLayout>
  );
};

const createStyles = (theme: Theme) =>
  StyleSheet.create({
    contentContainer: {
      flex: 1,
      paddingTop: verticalScale(40),
      paddingHorizontal: moderateScale(20),
      alignItems: "center",
      gap: verticalScale(16),
    },

    iconWrapper: {
      width: moderateScale(80),
      height: moderateScale(80),
      borderWidth: 2,
      borderColor: "#FA6600",
      borderRadius: moderateScale(10),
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

    subText: {
      fontSize: moderateScale(16),
      color: theme.colors.text.secondary,
      textAlign: "center",
      lineHeight: moderateScale(20),
    },

    consequencesText: {
      fontSize: moderateScale(16),
      color: theme.colors.text.secondary,
      lineHeight: moderateScale(20),
      textAlign: "left",
      width: "100%",
      marginTop: verticalScale(20),
    },

    rulesBox: {
      width: "100%",
      borderRadius: moderateScale(10),
      padding: moderateScale(16),
      gap: verticalScale(8),
    },

    rulesTitle: {
      fontSize: moderateScale(16),
      fontWeight: "600",
      color: theme.colors.text.secondary,
      marginBottom: verticalScale(8),
    },

    ruleRow: {
      flexDirection: "row",
      alignItems: "flex-start",
      gap: 8,
    },

    ruleText: {
      flex: 1,
      fontSize: moderateScale(12),
      color: theme.colors.text.secondary,
      lineHeight: moderateScale(18),
    },
  });

export default AccountActionRequiredScreen;
