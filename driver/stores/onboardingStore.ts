// @ts-nocheck

import {
  driverApplicationApi,
  DriverApplicationRequest,
  getBackgroundCheckApi,
  getDriverDocumentsApi,
  getDriverStatusApi,
  resendBackgroundCheckApi,
  signDriverDocumentApi,
  uploadMediaApi,
} from "@/services/api/driver";

import { create, mmkvJSONStateStorage } from "@/services/storage/mmkvStorage";
import { persist } from "zustand/middleware";

type OnboardingState = {
  isLoading: boolean;
  error: string | null;

  driverApplicationData: DriverApplicationRequest | null;
  backgroundCheckLink: string | null;
  documents: any[];
};

type OnboardingActions = {
  submitDriverApplication: (
    request: DriverApplicationRequest,
  ) => Promise<string>;

  resetOnboardingStore: () => void;

  uploadMedia: (file: FormData) => Promise<{
    imageUrl: string;
    mediaIds: string[];
    mediaId: string;
  }>;

  getBackgroundCheckLink: () => Promise<string>;

  resendBackgroundCheck: () => Promise<string>;

  checkBackgroundStatus: () => Promise<string>;
  getDriverDocuments: () => Promise<any[]>;

  signDriverDocument: (documentId: string) => Promise<string>;
};

const initialState: OnboardingState = {
  isLoading: false,
  error: null,
  driverApplicationData: null,
  backgroundCheckLink: null,
  documents: [],
};

export const useOnboardingStore = create<OnboardingState & OnboardingActions>()(
  persist(
    (set, get) => ({
      ...initialState,

      uploadMedia: async (file) => {
        set({ isLoading: true, error: null });

        try {
          const res = await uploadMediaApi(file);

          if (!res.success) {
            throw new Error(res.message || "Media upload failed");
          }
          console.log("Upload media response:", res);
          const data = {
            imageUrl: res.data[0]?.cdnUrl,
            mediaIds: [res.data[0]?.id],
            mediaId: res.data[0]?.mediaId,
          };

          set({ isLoading: false });
          return data;
        } catch (err: any) {
          set({
            isLoading: false,
            error: err.message || "Media upload failed",
          });
          throw err;
        }
      },

      /* =========================
         DRIVER APPLICATION
      ========================= */
      submitDriverApplication: async (request) => {
        set({ isLoading: true, error: null });

        try {
          const res = await driverApplicationApi(request);

          if (!res?.success) {
            throw new Error(res?.message || "Driver application failed");
          }

          set({
            driverApplicationData: request,
            isLoading: false,
            error: null,
          });

          return res.message;
        } catch (err: any) {
          const errorMessage =
            err?.response?.data?.error?.message ||
            err?.response?.data?.message ||
            err?.message ||
            "Driver application failed";

          set({
            isLoading: false,
            error: errorMessage,
          });

          throw new Error(errorMessage);
        }
      },

      getBackgroundCheckLink: async () => {
        set({ isLoading: true, error: null });

        try {
          const res = await getBackgroundCheckApi();

          if (!res.success) {
            throw new Error("Failed to get background check link");
          }

          set({
            backgroundCheckLink: res.data.link,
            isLoading: false,
          });

          return res.data.link;
        } catch (err: any) {
          set({
            isLoading: false,
            error: err.message,
          });

          throw err;
        }
      },

      resendBackgroundCheck: async () => {
        set({ isLoading: true, error: null });

        try {
          const res = await resendBackgroundCheckApi();

          set({ isLoading: false });

          return res.message;
        } catch (err: any) {
          set({
            isLoading: false,
            error: err.message,
          });

          throw err;
        }
      },

      checkBackgroundStatus: async () => {
        try {
          const res = await getDriverStatusApi();

          if (!res?.success) {
            throw new Error(res?.message || "Failed to fetch driver status");
          }

          const status = res.data?.backgroundCheckStatus;

          return status;
        } catch (err: any) {
          const errorMessage =
            err?.response?.data?.message ||
            err?.message ||
            "Failed to fetch driver status";

          throw new Error(errorMessage);
        }
      },

      /* =========================
   GET DRIVER DOCUMENTS
========================= */
      getDriverDocuments: async () => {
        set({ isLoading: true, error: null });

        try {
          const res = await getDriverDocumentsApi();

          if (!res?.success) {
            throw new Error(res?.message || "Failed to fetch documents");
          }

          set({
            documents: res.data,
            isLoading: false,
          });

          return res.data;
        } catch (err: any) {
          const errorMessage =
            err?.response?.data?.message ||
            err?.message ||
            "Failed to fetch documents";

          set({
            isLoading: false,
            error: errorMessage,
          });

          throw new Error(errorMessage);
        }
      },

      /* =========================
   SIGN DOCUMENT
========================= */
      signDriverDocument: async (documentId) => {
        set({ isLoading: true, error: null });

        try {
          const res = await signDriverDocumentApi(documentId);

          if (!res?.success) {
            throw new Error(res?.message || "Failed to sign document");
          }

          set({ isLoading: false });

          return res.message;
        } catch (err: any) {
          const errorMessage =
            err?.response?.data?.message ||
            err?.message ||
            "Failed to sign document";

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
      resetOnboardingStore: () => {
        set(initialState);
      },
    }),

    {
      name: "onboarding-store",
      storage: mmkvJSONStateStorage,
      partialize: (state) => ({
        driverApplicationData: state.driverApplicationData,
      }),
    },
  ),
);
