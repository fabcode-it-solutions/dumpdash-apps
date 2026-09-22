import { useAuthStore } from "@/stores/authStore";
import { useNotificationStore } from "@/stores/notificationStore";
import { useEffect } from "react";
import { Platform } from "react-native";
import { registerForPushNotificationsAsync } from "../utils/notifications";

export const usePushNotifications = () => {
  const { isAuthenticated } = useAuthStore();
  const { registerPushToken } = useNotificationStore();

  useEffect(() => {
    if (!isAuthenticated) return;

    const register = async () => {
      const token = await registerForPushNotificationsAsync();
      console.log("pushNotifcication Token:", token);

      if (!token) return;

      await registerPushToken(token, Platform.OS);
    };

    register();
  }, [isAuthenticated]);
};
