import { jobEndpoints } from "@/constants/endpoints";
import { apiClient } from "./client";

/* =========================
   JOB TYPES
========================= */

export type MarketplaceJob = {
  id: string;
  address: string;
  timeFrame: string;
  payout: number;
  lat: number;
  lng: number;
};

export type MarketplaceJobsResponse = {
  success: boolean;
  data: MarketplaceJob[];
};

export type ApproveJobResponse = {
  success: boolean;
  message: string;
};

export type DenyJobResponse = {
  success: boolean;
  message: string;
};

export type AssignedJob = {
  id: string;
  address: string;
  payout: number;
  timeFrame: string;
};

export type AssignedJobsResponse = {
  success: boolean;
  data: AssignedJob[];
};

export type UploadPickupPhotoPayload = {
  jobId: string;
  photo1: string;
  photo2: string;
};

export type UploadPickupPhotoResponse = {
  success: boolean;
  message: string;
};

/* =========================
   GET MARKETPLACE JOBS
========================= */

export const getMarketplaceJobsApi =
  async (): Promise<MarketplaceJobsResponse> => {
    const res = await apiClient.get(jobEndpoints.jobs.marketplace);
    return res.data;
  };

/* =========================
   APPROVE JOB
========================= */

export const approveJobApi = async (
  jobId: string,
): Promise<ApproveJobResponse> => {
  const res = await apiClient.post(jobEndpoints.jobs.approve, {
    jobId,
  });

  return res.data;
};

/* =========================
   DENY JOB
========================= */

export const denyJobApi = async (jobId: string): Promise<DenyJobResponse> => {
  const res = await apiClient.post(jobEndpoints.jobs.deny, {
    jobId,
  });

  return res.data;
};

export const getAssignedJobsApi = async (): Promise<AssignedJobsResponse> => {
  const res = await apiClient.get(jobEndpoints.jobs.assigned);
  return res.data;
};

export const startOnMyWayApi = (jobId: string) => {
  return apiClient.post(jobEndpoints.jobs.onMyWay, { jobId });
};

export const checkInJobApi = (jobId: string) => {
  return apiClient.post(jobEndpoints.jobs.checkIn, { jobId });
};

export const uploadPickupPhotoApi = async (
  data: UploadPickupPhotoPayload,
): Promise<UploadPickupPhotoResponse> => {
  const res = await apiClient.post(jobEndpoints.jobs.uploadPickupPhoto, data);

  return res.data;
};

export const addOnNeededApi = (jobId: string, addOnNeeded: boolean) => {
  return apiClient.post(jobEndpoints.jobs.addOnNeeded, {
    jobId,
    addOnNeeded,
  });
};

export const uploadTruckLoadedPhotosApi = (
  jobId: string,
  fullView: string,
  closeUp: string,
) => {
  return apiClient.post(jobEndpoints.jobs.truckLoadedPhotos, {
    jobId,
    fullView,
    closeUp,
  });
};

export const itemsPickedApi = (
  jobId: string,
  itemsPicked: "yes" | "no",
  photo: string,
) => {
  return apiClient.post(jobEndpoints.jobs.itemsPicked, {
    jobId,
    itemsPicked,
    photo,
  });
};

export const completeJobApi = (jobId: string) => {
  return apiClient.post(jobEndpoints.jobs.complete, { jobId });
};
