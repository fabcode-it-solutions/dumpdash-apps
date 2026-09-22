import { ThemeText } from "@/components/primitives/ThemeText";
import ThemeView from "@/components/primitives/ThemeView";
import ScreenLayout from "@/components/shared/layout/screen_layout";
import Button from "@/components/ui/button";
import EmptyState from "@/components/ui/EmptyState";
import HomeSkeleton from "@/components/ui/skeletons/HomeSkeleton";
import SwitchControl from "@/components/ui/switch";
import { ROUTES } from "@/constants/routes";
import { LocalizedStrings } from "@/src/i18n/localizedStrings";
import { Theme, useTheme } from "@/src/theme";
import { moderateScale, verticalScale } from "@/src/utils/scale";
import { useOnboardingStore } from "@/stores/onboardingStore";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import { StyleSheet, View } from "react-native";

const HomeScreen = () => {
  const theme = useTheme();
  const { t } = useTranslation();
  const styles = useMemo(() => createStyles(theme), [theme]);

  const { isLoading } = useOnboardingStore((state) => state);
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);

  const handleViewJobs = () => {
    router.push(ROUTES.APP.DRIVER_MARKET_PLACE);
  };

  if (isLoading) {
    return (
      <ScreenLayout
        headerTitle={t(LocalizedStrings.HOME.TITLE)}
        showAuthHeader
        showBackButton={false}
        showFooter
      >
        <HomeSkeleton />
      </ScreenLayout>
    );
  }

  const hasData = true;
  if (!hasData) {
    return (
      <ScreenLayout
        headerTitle={t(LocalizedStrings.HOME.TITLE)}
        showAuthHeader
        showBackButton={false}
        showFooter
      >
        <EmptyState
          icon={<Ionicons name="home-outline" size={34} color="#FA6600" />}
          title="No data available"
          description="Your daily stats will appear here once you start working."
        />
      </ScreenLayout>
    );
  }

  return (
    <ScreenLayout
      headerTitle={t(LocalizedStrings.HOME.TITLE)}
      showAuthHeader
      showBackButton={false}
      showLoader={isLoading}
      showFooter
    >
      <ThemeView padded style={styles.container}>
        {/* STATUS SWITCH */}
        <View style={styles.switchWrapper}>
          <SwitchControl
            value={notificationsEnabled}
            onValueChange={setNotificationsEnabled}
            label="Status"
            switchPosition="right"
            activeColor="#FA6600"
            thumbColor="#FFFFFF"
            fullPressable
            containerStyle={{ flex: 1 }}
            labelStyle={styles.switchLabel}
          />
        </View>

        {/* TITLE */}
        <ThemeText style={styles.title}>Today's Overview</ThemeText>

        {/* CARDS */}
        <View style={styles.cardsRow}>
          <View style={styles.card}>
            <ThemeText style={styles.cardLabel}>Jobs Completed</ThemeText>
            <ThemeText style={styles.cardValue}>15</ThemeText>
          </View>

          <View style={styles.card}>
            <ThemeText style={styles.cardLabel}>Earnings Today</ThemeText>
            <ThemeText style={styles.cardValue}>$200.00</ThemeText>
          </View>

          <View style={styles.card}>
            <ThemeText style={styles.cardLabel}>Rating</ThemeText>

            <View style={styles.ratingRow}>
              <Ionicons name="star" size={14} color="#FA6600" />
              <ThemeText style={styles.cardValue}>4.8</ThemeText>
            </View>
          </View>
        </View>

        {/* INFO TEXT */}
        <ThemeText style={styles.infoText}>
          Stay online to receive nearby job requests faster.
        </ThemeText>

        {/* VIEW JOBS BUTTON */}
        <Button
          title="View Jobs"
          onPress={handleViewJobs}
          size="large"
          fullWidth
          fontSize={moderateScale(16)}
          style={{ marginTop: verticalScale(24) }}
        />
      </ThemeView>
    </ScreenLayout>
  );
};

const createStyles = (theme: Theme) =>
  StyleSheet.create({
    container: {
      flex: 1,
      paddingTop: verticalScale(40),
    },

    /* -------- STATUS SWITCH -------- */

    switchWrapper: {
      marginBottom: verticalScale(24),
      paddingVertical: verticalScale(14),
      paddingHorizontal: moderateScale(14),
      backgroundColor: "#F5F5F5",
      borderRadius: moderateScale(12),
    },

    switchLabel: {
      fontSize: moderateScale(16),
      fontWeight: "600",
    },

    /* -------- TITLE -------- */

    title: {
      fontSize: moderateScale(18),
      fontWeight: "700",
      color: theme.colors.text.secondary,
      marginBottom: verticalScale(18),
    },

    /* -------- CARDS -------- */

    cardsRow: {
      flexDirection: "row",
      justifyContent: "space-between",
      marginBottom: verticalScale(24),
    },

    card: {
      flex: 1,
      backgroundColor: "#F5F5F5",
      borderRadius: moderateScale(14),
      paddingVertical: verticalScale(20),
      alignItems: "center",
      marginHorizontal: moderateScale(6),

      // subtle shadow
      elevation: 2,
    },

    cardLabel: {
      fontSize: moderateScale(12),
      color: theme.colors.text.primary,
      marginBottom: verticalScale(8),
      textAlign: "center",
      fontWeight: "500",
    },

    cardValue: {
      fontSize: moderateScale(18),
      fontWeight: "700",
      color: "#FA6600",
    },

    ratingRow: {
      flexDirection: "row",
      alignItems: "center",
      gap: moderateScale(6),
    },

    /* -------- INFO TEXT -------- */

    infoText: {
      fontSize: moderateScale(14),
      color: theme.colors.text.secondary,
      textAlign: "center",
      lineHeight: moderateScale(20),
    },
  });

export default HomeScreen;
