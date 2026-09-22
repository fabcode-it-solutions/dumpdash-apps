import { ThemeText } from "@/components/primitives/ThemeText";
import ThemeView from "@/components/primitives/ThemeView";
import ScreenLayout from "@/components/shared/layout/screen_layout";
import Button from "@/components/ui/button";
import ConfirmationModal from "@/components/ui/ConfirmationModal";
import { showToast } from "@/components/ui/Toast";
import { ROUTES } from "@/constants/routes";
import { Theme, useTheme } from "@/src/theme";
import { moderateScale, verticalScale } from "@/src/utils/scale";
import { useAuthStore } from "@/stores/authStore";
import { useProfileStore } from "@/stores/profileStore";
import Ionicons from "@expo/vector-icons/Ionicons";
import { router, useLocalSearchParams } from "expo-router";
import { useMemo, useState } from "react";
import { FlatList, StyleSheet, TouchableOpacity, View } from "react-native";

const SettingsScreen = () => {
  const theme = useTheme();
  const { from } = useLocalSearchParams();
  const isFromFooter = from === "footer";
  const { logout, isLoading, resetStore } = useAuthStore();
  const { resetProfileStore, deleteAccount, updateNotifications } =
    useProfileStore();
  const profileLoading = useProfileStore((state) => state.isLoading);
  const styles = useMemo(() => createStyles(theme), [theme]);
  const [notificationsEnabled, setNotificationsEnabled] = useState(false);
  const [logoutModalVisible, setLogoutModalVisible] = useState(false);
  const [deleteModalVisible, setDeleteModalVisible] = useState(false);

  const handleNotificationToggle = async (value: boolean) => {
    setNotificationsEnabled(value);
    try {
      const msg = await updateNotifications({
        emailNotifications: value,
        smsNotifications: value,
        pushNotifications: value,
        notificationPreferences: {
          jobUpdates: value,
          paymentConfirmations: value,
          promotions: false,
        },
      });
      showToast("success", msg);
    } catch (error: any) {
      showToast("error", error?.message || "Failed to update notifications");
    }
  };

  const settingsItems = [
    {
      id: "1",
      label: "Account",
      icon: "person-outline",
      type: "navigation",
      route: ROUTES.APP.PROFILE,
    },
    {
      id: "2",
      label: "App Preferences",
      icon: "options-outline",
      type: "switch",
      onToggle: handleNotificationToggle,
    },
    {
      id: "3",
      label: "Job & Availability",
      icon: "briefcase-outline",
      type: "navigation",
      route: ROUTES.APP.STATUS,
    },
    {
      id: "4",
      label: "Payments Methods",
      icon: "card-outline",
      type: "navigation",
      route: ROUTES.APP.PAYMENT_METHODS,
    },
    {
      id: "5",
      label: "Privacy & Security",
      icon: "lock-closed-outline",
      type: "navigation",
      route: ROUTES.APP.CHANGE_PASSWORD,
    },
    {
      id: "6",
      label: "Support & Help",
      icon: "help-circle-outline",
      type: "navigation",
      route: ROUTES.APP.SUPPORT_HELP,
    },
  ];

  const handleLogout = async () => {
    try {
      const responseMsg = await logout();
      showToast("success", responseMsg);
      setLogoutModalVisible(false);
      router.replace(ROUTES.AUTH.LOGIN);
    } catch (error: any) {
      showToast("error", error?.message || "Logout failed");
    }
  };

  const handleDeleteAccount = async () => {
    try {
      const responseMsg = await deleteAccount();
      showToast("success", responseMsg);
      resetProfileStore();
      resetStore();
      setDeleteModalVisible(false);

      router.replace(ROUTES.AUTH.LOGIN);
    } catch (error: any) {
      showToast("error", error?.message || "Delete account failed");
    }
  };

  const handleItemPress = (item: (typeof settingsItems)[0]) => {
    if (item.type !== "navigation") return;
    if (!item.route) {
      showToast("error", "This screen is not available yet");
      return;
    }
    router.push(item.route);
  };

  const renderItem = ({ item }: { item: (typeof settingsItems)[0] }) => (
    <TouchableOpacity
      activeOpacity={item.type === "switch" ? 1 : 0.6}
      onPress={() => item.type !== "switch" && handleItemPress(item)}
    >
      <ThemeView style={styles.itemRow}>
        <Ionicons
          name={item.icon as any}
          size={20}
          color="#FA6600"
          style={{ marginRight: moderateScale(12) }}
        />

        <>
          <ThemeText style={styles.itemText}>{item.label}</ThemeText>
          <Ionicons name="chevron-forward" size={18} color="#1D2844" />
        </>
      </ThemeView>
    </TouchableOpacity>
  );

  return (
    <ScreenLayout
      showAuthHeader
      headerTitle="Settings"
      showLoader={profileLoading}
      showFooter={isFromFooter}
    >
      <FlatList
        data={settingsItems}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={styles.listContainer}
        showsVerticalScrollIndicator={false}
        scrollEnabled={false}
      />

      <View style={styles.buttonGroup}>
        <Button
          title="Logout"
          onPress={() => setLogoutModalVisible(true)}
          size="large"
          fullWidth
          fontSize={moderateScale(16)}
          style={{ marginBottom: verticalScale(12) }}
        />

        <Button
          title="Delete Account"
          onPress={() => setDeleteModalVisible(true)}
          size="large"
          fullWidth
          fontSize={moderateScale(16)}
          variant="outline"
        />
      </View>

      <ConfirmationModal
        visible={logoutModalVisible}
        title="Logout"
        description="Are you sure you want to logout?"
        onConfirm={handleLogout}
        onCancel={() => setLogoutModalVisible(false)}
        isLoading={isLoading}
      />

      <ConfirmationModal
        visible={deleteModalVisible}
        title="Delete Account"
        description="Are you sure you want to permanently delete your account?"
        onConfirm={handleDeleteAccount}
        onCancel={() => setDeleteModalVisible(false)}
        isLoading={profileLoading}
      />
    </ScreenLayout>
  );
};

const createStyles = (theme: Theme) =>
  StyleSheet.create({
    listContainer: {
      paddingHorizontal: moderateScale(16),
      flex: 1,
      paddingTop: moderateScale(40),
      // paddingBottom: verticalScale(120),
    },
    itemRow: {
      flexDirection: "row",
      alignItems: "center",
      paddingVertical: verticalScale(20),
      paddingHorizontal: moderateScale(12),
      backgroundColor: "#F5F5F5",
      borderRadius: moderateScale(10),
      marginBottom: verticalScale(12),
    },
    itemText: {
      fontSize: moderateScale(12),
      fontWeight: "500",
      color: "#1D2844",
      flex: 1,
    },
    buttonGroup: {
      paddingHorizontal: moderateScale(16),
      paddingTop: verticalScale(20),
      paddingBottom: verticalScale(120),
    },
  });

export default SettingsScreen;
