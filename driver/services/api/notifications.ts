import { notificationEndpoints } from "@/constants/endpoints";
import { apiClient } from "./client";

export interface Notification {
  id: string;
  type: string;
  title: string;
  message: string;
  data?: any;
  isRead: boolean;
  createdAt: string;
  priority?: "low" | "medium" | "high" | "urgent";
}

export const fetchNotificationsApi = (params?: {
  limit?: number;
  offset?: number;
  unreadOnly?: boolean;
}) => apiClient.get(notificationEndpoints.list, { params });

export const fetchUnreadCountApi = () =>
  apiClient.get(notificationEndpoints.unreadCount);

export const markNotificationReadApi = (id: string) =>
  apiClient.post(notificationEndpoints.markRead(id));

export const markAllNotificationsReadApi = () =>
  apiClient.post(notificationEndpoints.markAllRead);

export const deleteNotificationApi = (id: string) =>
  apiClient.delete(notificationEndpoints.delete(id));

export const registerPushTokenApi = (data: {
  token: string;
  deviceType: string;
}) => apiClient.post(notificationEndpoints.registerPushToken, data);

export const deletePushTokenApi = (data: { token: string }) =>
  apiClient.delete(notificationEndpoints.deletePushToken, { data });
