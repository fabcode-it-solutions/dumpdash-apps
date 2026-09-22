// @ts-nocheck

import {
  AddressPayload,
  changePasswordApi,
  createSupportTicketApi,
  deleteProfileApi,
  getNotificationsApi,
  getProfileApi,
  NotificationPayload,
  reportProfileApi,
  UpdateAddressPayload,
  updateNotificationsApi,
  updateProfileApi,
} from "@/services/api/profile";
import { create, mmkvJSONStateStorage } from "@/services/storage/mmkvStorage";
import { LocalizedStrings } from "@/src/i18n/localizedStrings";
import { t } from "i18next";
import { persist } from "zustand/middleware";

/* =========================
   Profile Interfaces
========================= */

export interface Address {
  id: string;
  userId: string;
  label: string;
  addressLine1: string;
  addressLine2: string | null;
  city: string;
  state: string | null;
  zipCode: string;
  country: string | null;
  county: string | null;
  latitude: number | null;
  longitude: number | null;
  specialInstructions: string | null;
  isDefault: boolean;
  createdAt: string;
  updatedAt: string;
}

type AddressType = {
  id: string;
  label?: string | null;
  addressLine1: string;
  addressLine2?: string | null;
  city?: string | null;
  state?: string | null;
  zipCode?: string | null;
};

export interface Profile {
  id: string;
  userId: string;
  profileAvatar: string | null;
  averageRating: string;
  totalSpent: string;
  totalOrders: number;
  completedOrders: number;
  cancelledOrders: number;
  totalRatingsGiven: number;
  isVip: boolean;
  defaultAddressId: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface Settings {
  id: string;
  userId: string;
  language: string;
  timezone: string;
  emailNotifications: boolean;
  pushNotifications: boolean;
  smsNotifications: boolean;
  profileVisibility: string;
  notificationPreferences: any;
  driverSettings: any;
  createdAt: string;
  updatedAt: string;
}

export interface ProfileResponseData {
  user: User;
  profile: Profile;
  addresses: Address[];
  settings: Settings;
}

/* =========================
   Auth Store Types
========================= */

type profileState = {
  // getProfile full response object
  profileData: ProfileResponseData | null;
  addresses: AddressType[];
  isLoading: boolean;
  error: string | null;
};

type profileActions = {
  getProfile: () => Promise<void>;

  updateProfile: (payload: any) => Promise<any>;

  changePassword: (
    currentPassword: string,
    newPassword: string,
  ) => Promise<string>;

  deleteAccount: () => Promise<string>;

  createSupportTicket: (message: string) => Promise<string>;

  createReport: (payload: any) => Promise<string>;

  getNotifications: () => Promise<any>;

  fetchAddresses: () => Promise<void>;
  addAddress: (payload: AddressPayload) => Promise<string>;
  updateAddress: (id: string, payload: UpdateAddressPayload) => Promise<string>;
  deleteAddress: (id: string) => Promise<string>;

  updateNotifications: (payload: NotificationPayload) => Promise<string>;

  clearError: () => void;
  resetProfileStore: () => void;
};

const initialState: profileState = {
  profileData: null,
  addresses: [],
  isLoading: false,
  error: null,
};

export const useProfileStore = create<profileState & profileActions>()(
  persist(
    (set, get) => ({
      ...initialState,

      /* =========================
         GET PROFILE
      ========================= */
      getProfile: async () => {
        set({ isLoading: true, error: null });

        try {
          const res = await getProfileApi();
          console.log("Profile Response:", res);

          if (!res?.success || !res.data) {
            throw new Error(res?.message || "Failed to fetch profile");
          }

          set({
            profileData: res.data as ProfileResponseData,
            loggedInUser: res.data?.user ?? null, // keep user updated also
            isAuthenticated: true,
            isLoading: false,
            error: null,
          });
        } catch (err: any) {
          const errorMessage =
            err?.response?.data?.error?.message ||
            err?.response?.data?.message ||
            err?.message ||
            t(LocalizedStrings.ERROR.SIGNUP);

          set({
            isLoading: false,
            error: errorMessage,
          });

          throw new Error(errorMessage);
        }
      },

      updateProfile: async (payload: any) => {
        set({ isLoading: true, error: null });

        try {
          const res = await updateProfileApi(payload);

          console.log("Update Profile Response:", res);

          if (!res?.success) {
            throw new Error(res?.message || "Failed to update profile");
          }

          // refresh profile after update
          await get().getProfile();

          set({
            isLoading: false,
            error: null,
          });

          return res;
        } catch (err: any) {
          const errorMessage =
            err?.response?.data?.error?.message ||
            err?.response?.data?.message ||
            err?.message ||
            "Failed to update profile";

          set({
            isLoading: false,
            error: errorMessage,
          });

          throw new Error(errorMessage);
        }
      },

      changePassword: async (currentPassword: string, newPassword: string) => {
        set({ isLoading: true, error: null });

        try {
          const res = await changePasswordApi(currentPassword, newPassword);

          console.log("Change Password Response:", res);

          if (!res?.success) {
            throw new Error(res?.message || "Failed to change password");
          }

          set({
            isLoading: false,
            error: null,
          });

          return res?.message || "Password changed successfully";
        } catch (err: any) {
          const errorMessage =
            err?.response?.data?.error?.message ||
            err?.response?.data?.message ||
            err?.message ||
            "Failed to change password";

          set({
            isLoading: false,
            error: errorMessage,
          });

          throw new Error(errorMessage);
        }
      },

      deleteAccount: async () => {
        set({ isLoading: true, error: null });

        try {
          const res = await deleteProfileApi();

          console.log("Delete Profile Response:", res);

          if (!res?.success) {
            throw new Error(res?.message || "Failed to delete account");
          }

          set({
            isLoading: false,
            error: null,
          });

          return res?.message || "Account deleted successfully";
        } catch (err: any) {
          const errorMessage =
            err?.response?.data?.error?.message ||
            err?.response?.data?.message ||
            err?.message ||
            "Failed to delete account";

          set({
            isLoading: false,
            error: errorMessage,
          });

          throw new Error(errorMessage);
        }
      },

      createSupportTicket: async (message: string) => {
        set({ isLoading: true, error: null });

        try {
          const res = await createSupportTicketApi(message);

          console.log("Support Ticket Response:", res);

          // backend returns ticket object directly
          if (!res?.id) {
            throw new Error("Failed to submit support ticket");
          }

          set({
            isLoading: false,
            error: null,
          });

          return "Ticket submitted successfully";
        } catch (err: any) {
          const errorMessage =
            err?.response?.data?.error?.message ||
            err?.response?.data?.message ||
            err?.message ||
            "Failed to submit support ticket";

          set({
            isLoading: false,
            error: errorMessage,
          });

          throw new Error(errorMessage);
        }
      },

      createReport: async (payload: any) => {
        set({ isLoading: true, error: null });

        try {
          const res = await reportProfileApi(payload);

          console.log("Report Profile Response:", res);

          if (!res?.id) {
            throw new Error(res?.message || "Failed to submit report");
          }

          set({
            isLoading: false,
            error: null,
          });

          return res?.message || "Report submitted successfully";
        } catch (err: any) {
          const errorMessage =
            err?.response?.data?.error?.message ||
            err?.response?.data?.message ||
            err?.message ||
            "Failed to submit report";

          set({
            isLoading: false,
            error: errorMessage,
          });

          throw new Error(errorMessage);
        }
      },

      getNotifications: async () => {
        set({ isLoading: true, error: null });

        try {
          const res = await getNotificationsApi();

          console.log("Notifications Response:", res);

          if (!res?.id) {
            throw new Error(res?.message || "Failed to fetch notifications");
          }

          set({
            isLoading: false,
            error: null,
          });

          return res?.data;
        } catch (err: any) {
          const errorMessage =
            err?.response?.data?.error?.message ||
            err?.response?.data?.message ||
            err?.message ||
            "Failed to fetch notifications";

          set({
            isLoading: false,
            error: errorMessage,
          });

          throw new Error(errorMessage);
        }
      },

      updateNotifications: async (payload: NotificationPayload) => {
        set({ isLoading: true, error: null });

        try {
          const res = await updateNotificationsApi(payload);

          console.log("Update Notifications Response:", res);

          if (!res?.id) {
            throw new Error(res?.message || "Failed to update notifications");
          }

          set({
            isLoading: false,
            error: null,
          });

          return res?.message || "Notifications updated successfully";
        } catch (err: any) {
          const errorMessage =
            err?.response?.data?.error?.message ||
            err?.response?.data?.message ||
            err?.message ||
            "Failed to update notifications";

          set({
            isLoading: false,
            error: errorMessage,
          });

          throw new Error(errorMessage);
        }
      },

      fetchAddresses: async () => {
        set({ isLoading: true, error: null });

        try {
          const res = await getAddressesApi();

          console.log("Get Addresses Response:", res);

          set({
            addresses: res?.data || res || [],
            isLoading: false,
            error: null,
          });
        } catch (err: any) {
          const errorMessage =
            err?.response?.data?.error?.message ||
            err?.response?.data?.message ||
            err?.message ||
            "Failed to fetch addresses";

          set({ isLoading: false, error: errorMessage });
          throw new Error(errorMessage);
        }
      },

      addAddress: async (payload: AddressPayload) => {
        set({ isLoading: true, error: null });

        try {
          const res = await addAddressApi(payload);

          console.log("Add Address Response:", res);

          set({ isLoading: false, error: null });

          // optional refresh list
          await get().fetchAddresses();

          return res?.message || "Address added successfully";
        } catch (err: any) {
          const errorMessage =
            err?.response?.data?.error?.message ||
            err?.response?.data?.message ||
            err?.message ||
            "Failed to add address";

          set({ isLoading: false, error: errorMessage });
          throw new Error(errorMessage);
        }
      },

      updateAddress: async (id: string, payload: UpdateAddressPayload) => {
        set({ isLoading: true, error: null });

        try {
          const res = await updateAddressApi(id, payload);

          console.log("Update Address Response:", res);

          set({ isLoading: false, error: null });

          // optional refresh list
          await get().fetchAddresses();

          return res?.message || "Address updated successfully";
        } catch (err: any) {
          const errorMessage =
            err?.response?.data?.error?.message ||
            err?.response?.data?.message ||
            err?.message ||
            "Failed to update address";

          set({ isLoading: false, error: errorMessage });
          throw new Error(errorMessage);
        }
      },

      deleteAddress: async (id: string) => {
        set({ isLoading: true, error: null });

        try {
          const res = await deleteAddressApi(id);

          console.log("Delete Address Response:", res);

          set({ isLoading: false, error: null });

          // optional refresh list
          await get().fetchAddresses();

          return res?.message || "Address deleted successfully";
        } catch (err: any) {
          const errorMessage =
            err?.response?.data?.error?.message ||
            err?.response?.data?.message ||
            err?.message ||
            "Failed to delete address";

          set({ isLoading: false, error: errorMessage });
          throw new Error(errorMessage);
        }
      },

      /* =========================
         HELPERS
      ========================= */
      clearError: () => set({ error: null }),

      resetProfileStore: () => set(initialState),
    }),
    {
      name: "profile-store",
      storage: mmkvJSONStateStorage,
      partialize: (state) => ({
        profileData: state.profileData,
      }),
    },
  ),
);
