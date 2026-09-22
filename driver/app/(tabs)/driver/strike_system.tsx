import { ThemeText } from "@/components/primitives/ThemeText";
import ThemeView from "@/components/primitives/ThemeView";
import ScreenLayout from "@/components/shared/layout/screen_layout";
import Button from "@/components/ui/button";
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
import { StyleSheet, View } from "react-native";

const StrikeSystemScreen = () => {
  const theme = useTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);

  const [isLoading, setIsLoading] = useState(false);

  const onViewRules = () => {
    // Navigate to rules list or another screen
    router.push(ROUTES.APP.ACCOUNT_ACTION_REQUIRED);
  };

  return (
    <ScreenLayout showAuthHeader headerTitle="Strike System" showFooter>
      <ThemeView padded style={styles.container}>
        {/* 1st Strike */}
        <View style={styles.strikeBox}>
          <Ionicons
            name="warning-outline"
            size={moderateScale(24)}
            color="#FA6600"
            style={styles.icon}
          />
          <View style={styles.textContainer}>
            <ThemeText style={styles.strikeTitle}>
              1st Strike - Warning
            </ThemeText>
            <ThemeText style={styles.strikeDesc}>
              You will receive a warning notification.
            </ThemeText>
          </View>
        </View>

        {/* 2nd Strike */}
        <View style={styles.strikeBox}>
          <Ionicons
            name="warning-outline"
            size={moderateScale(24)}
            color="#FA6600"
            style={styles.icon}
          />
          <View style={styles.textContainer}>
            <ThemeText style={styles.strikeTitle}>
              2nd Strike - Final Warning
            </ThemeText>
            <ThemeText style={styles.strikeDesc}>
              You will receive a final warning. A second incident will put your
              account in jeopardy.
            </ThemeText>
          </View>
        </View>

        {/* 3rd Strike */}
        <View style={styles.strikeBox}>
          <Ionicons
            name="warning-outline"
            size={moderateScale(24)}
            color="#FA6600"
            style={styles.icon}
          />
          <View style={styles.textContainer}>
            <ThemeText style={styles.strikeTitle}>
              3rd Strike - Automatic Suspension
            </ThemeText>
            <ThemeText style={styles.strikeDesc}>
              You will receive an automatic suspension notification. Your
              account will be temporarily suspended pending further review.
            </ThemeText>
          </View>
        </View>

        {/* Buttons */}
        <View style={styles.buttonRow}>
          <Button
            title="Back"
            onPress={() => router.back()}
            size="medium"
            variant="outline"
            style={{ flex: 1 }}
          />
          <Button
            title="View List of Rules"
            onPress={onViewRules}
            size="medium"
            // style={{ flex: 1 }}
          />
        </View>
      </ThemeView>
    </ScreenLayout>
  );
};

const createStyles = (theme: Theme) =>
  StyleSheet.create({
    container: {
      flex: 1,
      gap: verticalScale(20),
      paddingTop: verticalScale(40),
    },

    strikeBox: {
      flexDirection: "row",
      backgroundColor: "#F5F5F5",
      borderRadius: moderateScale(10),
      padding: moderateScale(12),
      alignItems: "flex-start",
      gap: horizontalScale(12),
    },

    icon: {
      marginTop: verticalScale(4),
    },

    textContainer: {
      flex: 1,
      gap: verticalScale(4),
    },

    strikeTitle: {
      fontSize: moderateScale(16),
      fontWeight: "500",
      color: theme.colors.text.primary,
    },

    strikeDesc: {
      fontSize: moderateScale(12),
      color: theme.colors.text.primary,
      lineHeight: moderateScale(20),
    },

    buttonRow: {
      flexDirection: "row",
      justifyContent: "center",
      gap: horizontalScale(12), // space between buttons
      marginTop: verticalScale(20),
    },
  });

export default StrikeSystemScreen;
