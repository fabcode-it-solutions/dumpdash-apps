import { useAuthStore } from "@/stores/authStore";
import { useNotificationStore } from "@/stores/notificationStore";
import { useEffect } from "react";

export const useRealtimeInitializer = () => {
  const { authToken, isAuthenticated } = useAuthStore();

  useEffect(() => {
    if (isAuthenticated && authToken) {
      useNotificationStore.getState().initRealtime();
    } else {
      useNotificationStore.getState().disconnectRealtime?.();
    }
  }, [authToken, isAuthenticated]);
};
