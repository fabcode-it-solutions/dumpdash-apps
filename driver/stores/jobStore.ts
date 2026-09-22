// @ts-nocheck

import {
  addOnNeededApi,
  approveJobApi,
  AssignedJob,
  checkInJobApi,
  denyJobApi,
  getAssignedJobsApi,
  getMarketplaceJobsApi,
  itemsPickedApi,
  MarketplaceJob,
  startOnMyWayApi,
  uploadPickupPhotoApi,
} from "@/services/api/jobs";

import { create, mmkvJSONStateStorage } from "@/services/storage/mmkvStorage";
import { persist } from "zustand/middleware";

type JobState = {
  isLoading: boolean;
  error: string | null;
  marketplaceJobs: MarketplaceJob[];
  assignedJobs: AssignedJob[];
  addOnRequests: Record<string, boolean>;
};

type JobActions = {
  getMarketplaceJobs: () => Promise<MarketplaceJob[]>;
  approveJob: (jobId: string) => Promise<string>;
  denyJob: (jobId: string) => Promise<string>;
  getAssignedJobs: () => Promise<any[]>;
  checkInJob: (jobId: string) => Promise<string>; // ✅ add this
  itemsPicked: (
    jobId: string,
    itemsPicked: "yes" | "no",
    photo: string,
  ) => Promise<string>;
  startOnMyWay: (jobId: string) => Promise<string>;
  uploadPickupPhoto: (data: UploadPickupPhotoPayload) => Promise<string>;
  setAddOnNeeded: (jobId: string, addOnNeeded: boolean) => Promise<string>;
  setHasAddOnRequest: (jobId: string, value: boolean) => void;
  uploadTruckLoadedPhotos: (
    jobId: string,
    fullView: string,
    closeUp: string,
  ) => Promise<string>;
  resetJobStore: () => void;
};

const initialState: JobState = {
  isLoading: false,
  error: null,
  marketplaceJobs: [],
  assignedJobs: [],
  addOnRequests: {},
};

export const useJobStore = create<JobState & JobActions>()(
  persist(
    (set, get) => ({
      ...initialState,

      setHasAddOnRequest: (jobId: string, value: boolean) => {
        set((state) => ({
          addOnRequests: {
            ...state.addOnRequests,
            [jobId]: value,
          },
        }));
      },

      /* =========================
         GET MARKETPLACE JOBS
      ========================= */

      getMarketplaceJobs: async () => {
        set({ isLoading: true, error: null });

        try {
          const res = await getMarketplaceJobsApi();

          if (!res?.success) {
            throw new Error("Failed to fetch marketplace jobs");
          }

          set({
            marketplaceJobs: res.data,
            isLoading: false,
          });

          return res.data;
        } catch (err: any) {
          const errorMessage =
            err?.response?.data?.message ||
            err?.message ||
            "Failed to fetch marketplace jobs";

          set({
            isLoading: false,
            error: errorMessage,
          });

          throw new Error(errorMessage);
        }
      },

      /* =========================
         APPROVE JOB
      ========================= */

      approveJob: async (jobId) => {
        set({ isLoading: true, error: null });

        try {
          const res = await approveJobApi(jobId);

          if (!res?.success) {
            throw new Error(res?.message || "Failed to approve job");
          }

          set({ isLoading: false });

          return res.message;
        } catch (err: any) {
          const errorMessage =
            err?.response?.data?.message ||
            err?.message ||
            "Failed to approve job";

          set({
            isLoading: false,
            error: errorMessage,
          });

          throw new Error(errorMessage);
        }
      },

      /* =========================
         DENY JOB
      ========================= */

      denyJob: async (jobId) => {
        set({ isLoading: true, error: null });

        try {
          const res = await denyJobApi(jobId);

          if (!res?.success) {
            throw new Error(res?.message || "Failed to deny job");
          }

          set({ isLoading: false });

          return res.message;
        } catch (err: any) {
          const errorMessage =
            err?.response?.data?.message ||
            err?.message ||
            "Failed to deny job";

          set({
            isLoading: false,
            error: errorMessage,
          });

          throw new Error(errorMessage);
        }
      },

      getAssignedJobs: async () => {
        set({ isLoading: true, error: null });

        try {
          const res = await getAssignedJobsApi();

          if (!res?.success) {
            throw new Error("Failed to fetch assigned jobs");
          }

          set({
            assignedJobs: res.data,
            isLoading: false,
          });

          return res.data;
        } catch (err: any) {
          const errorMessage =
            err?.response?.data?.message ||
            err?.message ||
            "Failed to fetch assigned jobs";

          set({
            isLoading: false,
            error: errorMessage,
          });

          throw new Error(errorMessage);
        }
      },

      startOnMyWay: async (jobId: string) => {
        try {
          const res = await startOnMyWayApi(jobId);

          if (!res?.data?.success) {
            throw new Error(res?.data?.message || "Failed to start job");
          }

          return res.data.message;
        } catch (error: any) {
          console.log("Start On My Way error:", error);
          throw new Error(
            error?.response?.data?.message || "Something went wrong",
          );
        }
      },

      checkInJob: async (jobId: string) => {
        try {
          const res = await checkInJobApi(jobId);

          if (!res?.data?.success) {
            throw new Error(res?.data?.message || "Failed to check in");
          }

          return res.data.message;
        } catch (error: any) {
          throw new Error(
            error?.response?.data?.message || "Something went wrong",
          );
        }
      },

      uploadPickupPhoto: async (data) => {
        try {
          const res = await uploadPickupPhotoApi(data);

          if (!res?.success) {
            throw new Error(res?.message || "Failed to upload pickup photos");
          }

          return res.message;
        } catch (error: any) {
          console.log("Upload Pickup Photo error:", error);

          throw new Error(
            error?.response?.data?.message || "Something went wrong",
          );
        }
      },

      setAddOnNeeded: async (jobId: string, addOnNeeded: boolean) => {
        try {
          const res = await addOnNeededApi(jobId, addOnNeeded);

          if (!res?.data?.success) {
            throw new Error(res?.data?.message || "Failed to update add on");
          }

          return res.data.message;
        } catch (error: any) {
          throw new Error(
            error?.response?.data?.message || "Something went wrong",
          );
        }
      },

      itemsPicked: async (
        jobId: string,
        itemsPicked: "yes" | "no",
        photo: string,
      ) => {
        try {
          const res = await itemsPickedApi(jobId, itemsPicked, photo);

          if (!res?.data?.success) {
            throw new Error(
              res?.data?.message || "Failed to submit items picked",
            );
          }

          return res.data.message;
        } catch (error: any) {
          throw new Error(
            error?.response?.data?.message || "Something went wrong",
          );
        }
      },

      uploadTruckLoadedPhotos: async (
        jobId: string,
        fullView: string,
        closeUp: string,
      ) => {
        try {
          const res = await uploadTruckLoadedPhotosApi(
            jobId,
            fullView,
            closeUp,
          );

          if (!res?.data?.success) {
            throw new Error(res?.data?.message || "Failed to upload photos");
          }

          return res.data.message;
        } catch (error: any) {
          throw new Error(
            error?.response?.data?.message || "Something went wrong",
          );
        }
      },
      /* =========================
         RESET STORE
      ========================= */

      resetJobStore: () => {
        set(initialState);
      },
    }),

    {
      name: "job-store",
      storage: mmkvJSONStateStorage,
      partialize: (state) => ({
        marketplaceJobs: state.marketplaceJobs,
      }),
    },
  ),
);
