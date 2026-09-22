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

const AutomaticSuspensionScreen = () => {
  const theme = useTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);

  const onContactSupport = () => {
    router.push(ROUTES.APP.SUPPORT_TICKET); // replace with actual route
  };

  const violationPoints = [
    "No-shows",
    "Cancellations",
    "Photo compliance",
    "Bad Customer Rating",
  ];

  return (
    <ScreenLayout showAuthHeader headerTitle="Automatic Suspension" showFooter>
      <ThemeView padded style={styles.contentContainer}>
        {/* Warning Icon */}
        <ThemeView style={styles.iconWrapper}>
          <Ionicons name="warning" size={moderateScale(36)} color="#FA6600" />
        </ThemeView>

        {/* Title */}
        <ThemeText style={styles.titleText}>Automatic Suspension</ThemeText>

        {/* Description */}
        <ThemeText style={styles.subText}>
          Your account has been temporarily suspended for review due to repeated
          performance issues.
        </ThemeText>

        {/* Box with the two lines of text */}
        <ThemeView style={styles.box}>
          <ThemeText style={styles.subText2}>
            Please check your email for details and next steps.
          </ThemeText>

          <ThemeText style={[styles.subText2, { marginTop: verticalScale(8) }]}>
            Address the violations listed and contact customer support to review
            your account as soon as possible.
          </ThemeText>
        </ThemeView>

        {/* Points Box */}
        <ThemeView style={styles.pointsBox}>
          {violationPoints.map((point, index) => (
            <View key={index} style={styles.pointRow}>
              <Ionicons
                name="ellipse"
                size={6}
                color={theme.colors.text.secondary}
                style={{ marginTop: 6 }}
              />
              <ThemeText style={styles.pointText}>{point}</ThemeText>
            </View>
          ))}
        </ThemeView>

        {/* Contact Support Button */}
        <Button
          title="Contact Support"
          onPress={onContactSupport}
          size="large"
          fullWidth
          style={{ marginTop: verticalScale(10) }}
        />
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

    box: {
      width: "100%",
      borderRadius: moderateScale(10),
      padding: moderateScale(16),
      backgroundColor: "#F5F5F5",
      marginTop: verticalScale(16),
    },

    subText2: {
      fontSize: moderateScale(16),
      color: theme.colors.text.primary,
      lineHeight: moderateScale(20),
    },

    pointsBox: {
      width: "100%",
      borderRadius: moderateScale(10),
      padding: moderateScale(16),
      gap: verticalScale(8),
    },

    pointRow: {
      flexDirection: "row",
      alignItems: "flex-start",
      gap: 8,
    },

    pointText: {
      flex: 1,
      fontSize: moderateScale(16),
      color: theme.colors.text.secondary,
      lineHeight: moderateScale(20),
    },
  });

export default AutomaticSuspensionScreen;
