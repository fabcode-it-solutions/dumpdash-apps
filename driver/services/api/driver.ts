import { driverEndpoints } from "@/constants/endpoints";
import { apiClient } from "./client";

export type UploadMediaResponse = {
  success: boolean;
  message: string;
  data: {
    url: string;
  };
};

export type DriverApplicationRequest = {
  fullName: string;
  phone: string;
  city: string;
  vehicleType: string;
  truckPhoto: string;
  drivingLicense: string;
  insuranceProof: string;
};

export type DriverApplicationResponse = {
  success: boolean;
  message: string;
};

export type BackgroundCheckResponse = {
  success: boolean;
  data: {
    link: string;
    status: "pending" | "completed" | "failed";
  };
};

export type ResendBackgroundCheckResponse = {
  success: boolean;
  message: string;
};

export type DriverDocument = {
  id: string;
  title: string;
  url: string;
  isSigned: boolean;
};

export type DriverSettingsRequest = {
  mileRadius: string;
  stepsCapable: boolean;
  truckSize: "Mid" | "Full";
  heavyItemCapable: boolean;
};

export const uploadMediaApi = async (formData: FormData) => {
  const res = await apiClient.post("/api/media/upload", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });

  return res; // ✅ not res.data
};

export const driverApplicationApi = (
  request: DriverApplicationRequest,
): Promise<DriverApplicationResponse> => {
  return apiClient.post(driverEndpoints.driver.driverApplication, request);
};

export const getBackgroundCheckApi =
  async (): Promise<BackgroundCheckResponse> => {
    const res = await apiClient.get(driverEndpoints.driver.backgroundCheck);
    return res.data;
  };

export const resendBackgroundCheckApi =
  async (): Promise<ResendBackgroundCheckResponse> => {
    const res = await apiClient.post(
      driverEndpoints.driver.resendBackgroundCheck,
    );
    return res.data;
  };

export const getDriverStatusApi = () => {
  return apiClient.get(driverEndpoints.driver.status);
};

export const getDriverPerformanceApi = () => {
  return apiClient.get(driverEndpoints.driver.performance);
};

export const uploadDriverDocumentsApi = (data: any) => {
  return apiClient.post(driverEndpoints.driver.documents, data);
};

export const getDriverDocumentsApi = async () => {
  return apiClient.get(driverEndpoints.driver.documents);
};

export const signDriverDocumentApi = async (documentId: string) => {
  return apiClient.post(driverEndpoints.driver.signDocument, {
    documentId,
  });
};

export const saveDriverSettingsApi = async (payload: DriverSettingsRequest) => {
  const response = await apiClient.post(
    driverEndpoints.driver.driverSettings,
    payload,
  );

  return response.data;
};

export const getDriverSettingsApi = async () => {
  const res = await apiClient.get(driverEndpoints.driver.driverSettings);
  return res.data;
};
