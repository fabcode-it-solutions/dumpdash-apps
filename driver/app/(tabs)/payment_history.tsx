import { ThemeText } from "@/components/primitives/ThemeText";
import ThemeView from "@/components/primitives/ThemeView";
import ScreenLayout from "@/components/shared/layout/screen_layout";
import { LocalizedStrings } from "@/src/i18n/localizedStrings";
import { Theme, useTheme } from "@/src/theme";
import { moderateScale, verticalScale } from "@/src/utils/scale";
import Ionicons from "@expo/vector-icons/Ionicons";
import { useMemo } from "react";
import { useTranslation } from "react-i18next";
import { FlatList, StyleSheet, View } from "react-native";

// Dummy payment data
const paymentHistory = [
  {
    id: "1",
    date: "January 23, 2026",
    type: "Car Transport",
    amount: 150.0,
    from: "123 Oak Street",
    to: "456 Maple",
    status: "Payment Completed",
    distance: "12 miles",
    time: "2:50 PM",
  },
  {
    id: "2",
    date: "January 20, 2026",
    type: "Bike Transport",
    amount: 75.0,
    from: "789 Pine Road",
    to: "321 Birch Ave",
    status: "Payment Completed",
    distance: "5 miles",
    time: "11:15 AM",
  },
];

const PaymentHistoryScreen = () => {
  const theme = useTheme();
  const { t } = useTranslation();
  const styles = useMemo(() => createStyles(theme), [theme]);

  const renderItem = ({ item }: { item: (typeof paymentHistory)[0] }) => (
    <ThemeView style={styles.notificationContainer}>
      {/* Tick Icon */}
      <View style={styles.tickCircle}>
        <Ionicons name="checkmark" size={14} color="#fff" />
      </View>

      <ThemeView style={styles.textContainer}>
        {/* Date + Type */}
        <ThemeText style={styles.titleText}>
          {item.date} ({item.type})
        </ThemeText>

        {/* From → To */}
        <ThemeText style={styles.addressText}>
          {item.from} to {item.to}
        </ThemeText>

        {/* Distance + Time */}
        <ThemeText style={styles.distanceText}>
          {item.distance} ({item.time})
        </ThemeText>
      </ThemeView>

      {/* Right section: Amount + Status Badge */}
      <View style={styles.rightSection}>
        <ThemeText style={styles.amountText}>
          ${item.amount.toFixed(2)}
        </ThemeText>
        <ThemeView style={styles.statusBadge}>
          <ThemeText style={styles.statusText}>{item.status}</ThemeText>
        </ThemeView>
      </View>
    </ThemeView>
  );

  return (
    <ScreenLayout
      headerTitle={t(LocalizedStrings.ONBOARDING.PAYMENT_HISTORY.TITLE)}
      showAuthHeader
      showLoader={false}
      showFooter={false}
    >
      <FlatList
        data={paymentHistory}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={styles.listContainer}
      />
    </ScreenLayout>
  );
};

const createStyles = (theme: Theme) =>
  StyleSheet.create({
    listContainer: {
      paddingTop: verticalScale(40),
      padding: moderateScale(20),
      // backgroundColor: "#FFFFFF",
    },
    notificationContainer: {
      flexDirection: "row",
      backgroundColor: "#FFFFFF",
      paddingHorizontal: moderateScale(12),
      paddingVertical: verticalScale(10),
      marginBottom: verticalScale(12),
      borderRadius: moderateScale(10),
      shadowColor: "#000",
      shadowOpacity: 0.1,
      shadowOffset: { width: 0, height: 2 },
      shadowRadius: 12,
      elevation: 2,
      alignItems: "flex-start",
    },
    tickCircle: {
      width: moderateScale(24),
      height: moderateScale(24),
      borderRadius: moderateScale(50),
      backgroundColor: "#0DA200",
      justifyContent: "center",
      alignItems: "center",
      marginRight: moderateScale(12),
      marginTop: verticalScale(2),
    },
    textContainer: {
      flex: 1,
    },
    titleText: {
      fontSize: moderateScale(12),
      fontWeight: "500",
      color: "#1D2844",
      marginBottom: verticalScale(2),
    },
    addressText: {
      fontSize: moderateScale(12),
      fontWeight: "500",
      color: "#1D2844",
      marginBottom: verticalScale(2),
    },
    distanceText: {
      fontSize: moderateScale(10),
      fontWeight: "400",
      color: "#1D2844",
    },
    rightSection: {
      alignItems: "center",
      marginTop: verticalScale(6),
    },
    amountText: {
      fontSize: moderateScale(16),
      fontWeight: "600",
      color: "#0DA200",
      textAlign: "right",
      marginBottom: verticalScale(4),
    },
    statusBadge: {
      backgroundColor: "#E6F4EA",
      paddingHorizontal: moderateScale(8),
      paddingVertical: verticalScale(2),
      borderRadius: moderateScale(20),
    },
    statusText: {
      fontSize: moderateScale(10),
      fontWeight: "400",
      color: "#0DA200",
    },
  });

export default PaymentHistoryScreen;
