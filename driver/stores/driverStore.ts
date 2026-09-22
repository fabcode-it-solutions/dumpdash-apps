// @ts-nocheck

import {
  DriverSettingsRequest,
  getDriverSettingsApi,
  saveDriverSettingsApi,
} from "@/services/api/driver";

import { create, mmkvJSONStateStorage } from "@/services/storage/mmkvStorage";
import { persist } from "zustand/middleware";

type DriverState = {
  isLoading: boolean;
  error: string | null;

  driverSettings: DriverSettingsRequest | null;
};

type DriverActions = {
  saveDriverSettings: (payload: DriverSettingsRequest) => Promise<string>;
  getDriverSettings: () => Promise<DriverSettingsRequest | null>;

  resetDriverStore: () => void;
};

const initialState: DriverState = {
  isLoading: false,
  error: null,
  driverSettings: null,
};

export const useDriverStore = create<DriverState & DriverActions>()(
  persist(
    (set, get) => ({
      ...initialState,

      /* =========================
         SAVE DRIVER SETTINGS
      ========================= */
      saveDriverSettings: async (payload) => {
        set({ isLoading: true, error: null });

        try {
          const res = await saveDriverSettingsApi(payload);

          if (!res?.success) {
            throw new Error(res?.message || "Failed to save driver settings");
          }

          set({
            driverSettings: payload,
            isLoading: false,
          });

          return res.message;
        } catch (err: any) {
          const errorMessage =
            err?.response?.data?.message ||
            err?.message ||
            "Failed to save driver settings";

          set({
            isLoading: false,
            error: errorMessage,
          });

          throw new Error(errorMessage);
        }
      },

      /* =========================
         GET DRIVER SETTINGS
      ========================= */
      getDriverSettings: async () => {
        set({ isLoading: true, error: null });

        try {
          const res = await getDriverSettingsApi();

          if (!res?.success) {
            throw new Error(res?.message || "Failed to fetch driver settings");
          }

          set({
            driverSettings: res.data,
            isLoading: false,
          });

          return res.data;
        } catch (err: any) {
          const errorMessage =
            err?.response?.data?.message ||
            err?.message ||
            "Failed to fetch driver settings";

          set({
            isLoading: false,
            error: errorMessage,
          });

          throw new Error(errorMessage);
        }
      },

      /* =========================
         RESET STORE
      ========================= */
      resetDriverStore: () => {
        set(initialState);
      },
    }),

    {
      name: "driver-store",
      storage: mmkvJSONStateStorage,
      partialize: (state) => ({
        driverSettings: state.driverSettings,
      }),
    },
  ),
);
