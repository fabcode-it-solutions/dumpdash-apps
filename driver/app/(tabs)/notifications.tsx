import { ThemeText } from "@/components/primitives/ThemeText";
import ScreenLayout from "@/components/shared/layout/screen_layout";
import EmptyState from "@/components/ui/EmptyState";
import NotificationsSkeleton from "@/components/ui/skeletons/NotificationsSkeleton";
import { showToast } from "@/components/ui/Toast";
import { LocalizedStrings } from "@/src/i18n/localizedStrings";
import { Theme, useTheme } from "@/src/theme";
import { moderateScale, verticalScale } from "@/src/utils/scale";
import { useNotificationStore } from "@/stores/notificationStore";
import { Ionicons } from "@expo/vector-icons";
import { useFocusEffect } from "expo-router";
import React, { useCallback, useEffect, useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import {
  FlatList,
  Modal,
  StyleSheet,
  TouchableOpacity,
  View,
} from "react-native";

// ---------------- NOTIFICATIONS SCREEN ----------------
const NotificationsScreen = () => {
  const theme = useTheme();
  const { t } = useTranslation();
  const {
    notifications,
    unreadCount,
    isLoading,
    markAsRead,
    markAllAsRead,
    deleteNotification,
    fetchNotifications,
  } = useNotificationStore();

  useFocusEffect(
    useCallback(() => {
      return () => {
        if (unreadCount > 0) {
          markAllAsRead();
        }
      };
    }, [unreadCount]),
  );

  useEffect(() => {
    fetchNotifications();
  }, []);

  const styles = useMemo(() => createStyles(theme), [theme]);

  const [selectedNotification, setSelectedNotification] = useState<any>(null);
  const [showModal, setShowModal] = useState(false);

  const openOptions = (item: any) => {
    setSelectedNotification(item);
    setShowModal(true);
  };

  const closeOptions = () => {
    setSelectedNotification(null);
    setShowModal(false);
  };

  const handleMarkAsRead = async () => {
    try {
      await markAsRead(selectedNotification?.id);
      showToast("success", "Marked as read");
      closeOptions();
    } catch (err) {
      showToast("error", "Failed to mark as read");
    }
  };

  const handleDelete = async () => {
    try {
      await deleteNotification(selectedNotification?.id);
      showToast("success", "Notification deleted");
      closeOptions();
    } catch (err) {
      showToast("error", "Failed to delete");
    }
  };

  // ---------------- Dynamic icon based on notification type ----------------
  const getIconName = (type: string, title: string) => {
    switch (type) {
      case "payment_received":
        return "cash-outline";
      case "job_approved":
        return "checkmark-done-outline";
      case "job_rejected":
        return "close-circle-outline";
      case "job_assigned":
        return "car-outline";
      default:
        // fallback based on title keywords
        if (title.toLowerCase().includes("payment")) return "cash-outline";
        if (title.toLowerCase().includes("job")) return "briefcase-outline";
        return "notifications-outline";
    }
  };

  const renderItem = ({ item }: { item: (typeof notifications)[0] }) => {
    return (
      <View style={styles.card}>
        {/* Title Row */}
        <View style={styles.titleRow}>
          <View style={styles.leftTitle}>
            <Ionicons
              name={getIconName(item.type, item.title) as any}
              size={moderateScale(16)}
              color="#FA6600"
              style={{ marginRight: moderateScale(6) }}
            />
            <ThemeText style={styles.titleText}>{item.title}</ThemeText>
          </View>

          {/* Time + Triple Dot */}
          <View style={{ flexDirection: "row", alignItems: "center" }}>
            <ThemeText style={styles.timeText}>
              {item.readAt
                ? new Date(item.readAt).toLocaleTimeString([], {
                    hour: "2-digit",
                    minute: "2-digit",
                  })
                : new Date(item.createdAt).toLocaleTimeString([], {
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
            </ThemeText>

            <TouchableOpacity
              onPress={() => openOptions(item)}
              style={{ marginLeft: moderateScale(6) }}
            >
              <Ionicons name="ellipsis-vertical" size={16} color="#6B7280" />
            </TouchableOpacity>
          </View>
        </View>

        {/* Description */}
        <ThemeText style={styles.descText}>{item.message}</ThemeText>
      </View>
    );
  };

  // Loading
  if (isLoading) {
    return (
      <ScreenLayout
        headerTitle={t(LocalizedStrings.NOTIFICATIONS.TITLE)}
        showAuthHeader
        showFooter
        showLoader={false}
        showBackButton={false}
      >
        <NotificationsSkeleton />
      </ScreenLayout>
    );
  }

  // Empty State
  if (!notifications || notifications.length === 0) {
    return (
      <ScreenLayout
        headerTitle={t(LocalizedStrings.NOTIFICATIONS.TITLE)}
        showAuthHeader
        showFooter
        showLoader={false}
        showBackButton={false}
      >
        <EmptyState
          icon={
            <Ionicons
              name="notifications-off-outline"
              size={36}
              color="#FA6600"
            />
          }
          title="No notifications"
          description="You don’t have any notifications yet."
        />
      </ScreenLayout>
    );
  }

  return (
    <ScreenLayout
      headerTitle={t(LocalizedStrings.NOTIFICATIONS.TITLE)}
      showAuthHeader
      showLoader={false}
      showFooter
      showBackButton={false}
    >
      <FlatList
        data={notifications}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={styles.listContainer}
        showsVerticalScrollIndicator={false}
      />

      {/* BOTTOM ACTION MODAL */}
      <Modal
        visible={showModal}
        transparent
        animationType="slide"
        onRequestClose={closeOptions}
      >
        <TouchableOpacity
          activeOpacity={1}
          style={styles.modalOverlay}
          onPress={closeOptions}
        >
          <TouchableOpacity activeOpacity={1} style={styles.modalContainer}>
            {/* HEADER */}
            <View style={styles.modalHeader}>
              <ThemeText style={styles.modalTitle}>
                {selectedNotification?.title}
              </ThemeText>

              <TouchableOpacity onPress={closeOptions}>
                <Ionicons name="close" size={20} color="#1D2844" />
              </TouchableOpacity>
            </View>

            {/* ACTIONS */}
            <View style={{ marginTop: verticalScale(20) }}>
              <TouchableOpacity
                style={styles.actionButton}
                onPress={handleMarkAsRead}
              >
                <ThemeText style={styles.actionText}>Mark as Read</ThemeText>
              </TouchableOpacity>

              <View style={{ height: verticalScale(12) }} />

              <TouchableOpacity
                style={[styles.actionButton, styles.deleteButton]}
                onPress={handleDelete}
              >
                <ThemeText style={[styles.actionText, { color: "red" }]}>
                  Delete
                </ThemeText>
              </TouchableOpacity>
            </View>

            <View style={{ height: verticalScale(20) }} />
          </TouchableOpacity>
        </TouchableOpacity>
      </Modal>
    </ScreenLayout>
  );
};

// ---------------- STYLES ----------------
const createStyles = (theme: Theme) =>
  StyleSheet.create({
    listContainer: {
      padding: moderateScale(20),
      paddingTop: moderateScale(40),
      paddingBottom: verticalScale(140),
    },

    card: {
      borderRadius: moderateScale(10),
      backgroundColor: "#FFFFFF",
      paddingHorizontal: moderateScale(12),
      paddingVertical: verticalScale(12),
      marginBottom: verticalScale(12),
      shadowColor: "#000",
      shadowOpacity: 0.06,
      shadowOffset: { width: 0, height: 2 },
      shadowRadius: 10,
      elevation: 3,
    },

    titleRow: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      marginBottom: verticalScale(6),
    },

    leftTitle: {
      flexDirection: "row",
      alignItems: "center",
      flex: 1,
    },

    titleText: {
      color: "#1D2844",
      fontSize: moderateScale(12),
      fontWeight: "600",
      flexShrink: 1,
    },

    timeText: {
      color: "#6B7280",
      fontSize: moderateScale(10),
      fontWeight: "500",
      marginLeft: moderateScale(8),
    },

    descText: {
      color: "#1D2844",
      fontSize: moderateScale(12),
      fontWeight: "400",
      lineHeight: moderateScale(18),
    },

    modalOverlay: {
      flex: 1,
      backgroundColor: "rgba(0,0,0,0.4)",
      justifyContent: "flex-end",
    },

    modalContainer: {
      backgroundColor: "#fff",
      borderTopLeftRadius: moderateScale(20),
      borderTopRightRadius: moderateScale(20),
      paddingHorizontal: moderateScale(18),
      paddingTop: verticalScale(18),
      paddingBottom: verticalScale(25),
    },

    modalHeader: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
    },

    modalTitle: {
      color: "#1D2844",
      fontSize: moderateScale(15),
      fontWeight: "600",
    },

    actionButton: {
      width: "100%",
      paddingVertical: verticalScale(14),
      borderRadius: moderateScale(10),
      backgroundColor: "#F5F5F5",
      alignItems: "center",
    },

    deleteButton: {
      backgroundColor: "#FFE5E5",
    },

    actionText: {
      fontSize: moderateScale(14),
      fontWeight: "600",
      color: "#1D2844",
    },
  });

export default NotificationsScreen;
