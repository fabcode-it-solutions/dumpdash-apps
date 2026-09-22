import { profileEndpoints } from "@/constants/endpoints";
import { apiClient } from "./client";

export interface User {
  id: string;
  userId: string;
  phoneNumber: string;
  email: string;
  firstName: string;
  lastName: string;
  username: string;
  fullName: string;
  image: string | null;
  roles: string[];
}

export type NotificationPayload = {
  emailNotifications: boolean;
  smsNotifications: boolean;
  pushNotifications: boolean;
  notificationPreferences: {
    jobUpdates: boolean;
    paymentConfirmations: boolean;
    promotions: boolean;
  };
};

export type ReportProfilePayload = {
  entityType: "user";
  entityId: string;
  reason: string;
  description: string;
  scope: "CUSTOMER";
  evidenceUrls: string[];
};

export type AddressPayload = {
  label: string;
  addressLine1: string;
  addressLine2?: string | null;
  city: string;
  state: string;
  zipCode: string;
};

export type UpdateAddressPayload = AddressPayload;

export const getProfileApi = async (): Promise<{
  success: boolean;
  data: User;
}> => {
  return apiClient.get(profileEndpoints.profile.me);
};

export const changePasswordApi = (
  currentPassword: string,
  newPassword: string,
) => {
  return apiClient.post(profileEndpoints.profile.change_password, {
    currentPassword,
    newPassword,
  });
};

export const deleteProfileApi = async () => {
  const res = await apiClient.post(profileEndpoints.profile.delete_profile, {
    reason: "privacy_concern",
    description: "Please permanently remove my account and associated data",
  });
  return res.data;
};

export const updateProfileApi = (payload: any) => {
  return apiClient.patch(profileEndpoints.profile.update_profile, payload);
};

export const createSupportTicketApi = async (message: string) => {
  const res = await apiClient.post(profileEndpoints.profile.support, {
    subject: "Need Help",
    message,
  });

  return res.data;
};

export const reportProfileApi = async (payload: ReportProfilePayload) => {
  const res = await apiClient.post(profileEndpoints.profile.report, payload);
  return res.data;
};

export const getNotificationsApi = async () => {
  console.log("Fetching notifications 22. ...");
  const res = await apiClient.get(profileEndpoints.profile.notifications);
  return res.data;
};

export const updateNotificationsApi = async (payload: NotificationPayload) => {
  const res = await apiClient.patch(
    profileEndpoints.profile.notifications,
    payload,
  );

  return res.data;
};

export const getAddressesApi = async () => {
  const res = await apiClient.get(profileEndpoints.profile.getAddresses);
  return res.data;
};

export const addAddressApi = async (payload: AddressPayload) => {
  const res = await apiClient.post(
    profileEndpoints.profile.addAddress,
    payload,
  );
  return res.data;
};

export const updateAddressApi = async (
  id: string,
  payload: UpdateAddressPayload,
) => {
  const res = await apiClient.put(
    profileEndpoints.profile.updateAddress(id),
    payload,
  );
  return res.data;
};

export const deleteAddressApi = async (id: string) => {
  const res = await apiClient.delete(
    profileEndpoints.profile.deleteAddress(id),
  );
  return res.data;
};
