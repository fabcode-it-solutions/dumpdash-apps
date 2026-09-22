import { mmkvJSONStateStorage } from "@/services/storage/mmkvStorage";
import { create } from "zustand";
import { persist } from "zustand/middleware";

import {
  deleteNotificationApi,
  deletePushTokenApi,
  fetchNotificationsApi,
  fetchUnreadCountApi,
  markAllNotificationsReadApi,
  markNotificationReadApi,
  Notification,
  registerPushTokenApi,
} from "@/services/api/notifications";
import { notificationSocket } from "@/services/api/realtime/notificationSocket";

type NotificationState = {
  notifications: Notification[];
  unreadCount: number;
  isConnected: boolean;
  pushToken: string | null;
  showAddOnAlert: boolean;
  addOnPayload: any | null;
  isLoading: boolean;
  error: string | null;
};

type NotificationActions = {
  initRealtime: () => void;
  disconnectRealtime: () => void;
  fetchNotifications: () => Promise<void>;
  fetchUnreadCount: () => Promise<void>;
  markAsRead: (id: string) => Promise<void>;
  markAllAsRead: () => Promise<void>;
  deleteNotification: (id: string) => Promise<void>;
  addRealtimeNotification: (payload: any) => void;
  registerPushToken: (token: string, deviceType: string) => Promise<void>;
  deletePushToken: () => Promise<void>;
  showAddOn: (payload?: any) => void;
  hideAddOn: () => void;
  reset: () => void;
};

const initialState: NotificationState = {
  notifications: [],
  unreadCount: 0,
  isConnected: false,
  pushToken: null,
  showAddOnAlert: false,
  addOnPayload: null,
  isLoading: false,
  error: null,
};

export const useNotificationStore = create<
  NotificationState & NotificationActions
>()(
  persist(
    (set, get) => ({
      ...initialState,

      /* ======================
         INIT REALTIME
      ====================== */
      initRealtime: () => {
        if (get().isConnected) return;

        notificationSocket.connect((message) => {
          if (message.type === "notification") {
            get().addRealtimeNotification(message.data);
          }
        });

        set({ isConnected: true });
      },

      disconnectRealtime: () => {
        notificationSocket.disconnect();
        set({ isConnected: false });
      },
      /* ======================
         FETCH LIST
      ====================== */
      fetchNotifications: async () => {
        set({ isLoading: true });

        try {
          const res = await fetchNotificationsApi();
          set({
            notifications: res.data.notifications,
            isLoading: false,
          });
        } catch (err: any) {
          set({ isLoading: false, error: err.message });
        }
      },

      fetchUnreadCount: async () => {
        try {
          const res = await fetchUnreadCountApi();
          set({ unreadCount: res.data.count });
        } catch {}
      },

      /* ======================
         MARK READ
      ====================== */
      markAsRead: async (id: string) => {
        await markNotificationReadApi(id);

        set((state) => ({
          notifications: state.notifications.map((n) =>
            n.id === id ? { ...n, isRead: true } : n,
          ),
          unreadCount: Math.max(0, state.unreadCount - 1),
        }));
      },

      markAllAsRead: async () => {
        await markAllNotificationsReadApi();

        set((state) => ({
          notifications: state.notifications.map((n) => ({
            ...n,
            isRead: true,
          })),
          unreadCount: 0,
        }));
      },

      deleteNotification: async (id: string) => {
        await deleteNotificationApi(id);

        set((state) => ({
          notifications: state.notifications.filter((n) => n.id !== id),
        }));
      },

      /* ======================
         REALTIME ADD
      ====================== */
      addRealtimeNotification: (payload) => {
        const newNotification: Notification = {
          id: Date.now().toString(),
          title: payload.title,
          message: payload.message,
          type: payload.event,
          createdAt: payload.timestamp,
          isRead: false,
          priority: payload.priority,
          data: payload,
        };

        if (payload.event === "ADD_ON") {
          get().showAddOn(payload);
        }

        set((state) => ({
          notifications: [newNotification, ...state.notifications],
          unreadCount: state.unreadCount + 1,
        }));
      },

      /* ======================
   PUSH TOKEN 
====================== */

      registerPushToken: async (token: string, deviceType: string) => {
        try {
          await registerPushTokenApi({
            token,
            deviceType,
          });
          set({ pushToken: token });
        } catch (err) {
          console.error("Push token register failed:", err);
        }
      },

      deletePushToken: async () => {
        const token = get().pushToken;

        if (!token) return;

        try {
          await deletePushTokenApi({
            token,
          });

          set({ pushToken: null });
        } catch (err) {
          console.log("Push token delete failed:", err);
        }
      },

      showAddOn: (payload) => {
        const { showAddOnAlert } = get();

        if (showAddOnAlert) return;

        set({
          showAddOnAlert: true,
          addOnPayload: payload || null,
        });
      },

      hideAddOn: () => {
        set({
          showAddOnAlert: false,
          addOnPayload: null,
        });
      },

      reset: () => set(initialState),
    }),
    {
      name: "notification-store",
      storage: mmkvJSONStateStorage,
      partialize: (state) => ({
        unreadCount: state.unreadCount,
        pushToken: state.pushToken,
      }),
    },
  ),
);
