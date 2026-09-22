export const endpoints = {
  auth: {
    login: "api/auth/login",
    signup: "api/auth/register",
    refreshToken: "api/auth/refresh",
    forgotPassword: "api/auth/forgot-password",
    resetPassword: "api/auth/reset-password",
    resendOtp: "api/auth/resend-otp",
    verify_otp: "api/auth/verify-reset-otp",
    csrfToken: "api/csrf-token",
    logout: "api/auth/logout",
  },
};

export const notificationEndpoints = {
  list: "/api/notifications",
  unreadCount: "/api/notifications/unread-count",
  markRead: (id: string) => `/api/notifications/${id}/read`,
  markAllRead: "/api/notifications/read-all",
  delete: (id: string) => `/api/notifications/${id}`,
  registerPushToken: "/api/notifications/push-token",
  deletePushToken: "/api/notifications/push-token",
};

export const onboardingEndpoints = {
  jobs: {
    start: "api/jobs/start",
    editJob: (jobId: string) => `api/jobs/${jobId}`,
    cancelJob: (jobId: string) => `api/jobs/${jobId}/cancel`,
    getJob: (jobId: string) => `api/jobs/${jobId}`,
    getStep: (jobId: string, step: number) => `api/jobs/${jobId}/steps/${step}`,
    getAllJobs: "api/profile/me/jobs",
    updateStep: (jobId: string, step: number) =>
      `api/jobs/${jobId}/steps/${step}`,
    jobComplete: (jobId: string) => `api/jobs/${jobId}/complete`,
  },
};

export const profileEndpoints = {
  profile: {
    me: "api/profile/me",
    update_profile: "api/profile/me",
    change_password: "api/profile/change-password",
    delete_profile: "api/profile/delete-account",
    support: "api/profile/support",
    report: "/api/profile/report",
    getAddresses: "/api/profile/address",
    addAddress: "/api/profile/address",
    updateAddress: (id: string) => `/api/profile/address/${id}`,
    deleteAddress: (id: string) => `/api/profile/address/${id}`,
    notifications: "/api/profile/notifications",
  },
};

export const driverEndpoints = {
  driver: {
    driverApplication: "api/onboarding/driver-application",
    backgroundCheck: "api/onboarding/background-check",
    resendBackgroundCheck: "api/onboarding/background-check/resend",
    documents: "api/driver/documents",
    signDocument: "api/driver/documents/sign",
    status: "api/driver/status",
    performance: "api/driver/performance",
    driverSettings: "api/driver/settings",
  },
};

export const jobEndpoints = {
  jobs: {
    marketplace: "api/driver/jobs/marketplace",
    approve: "api/driver/jobs/approve",
    deny: "api/driver/jobs/deny",
    assigned: "api/jobs/assigned",
    onMyWay: "api/jobs/on-my-way",
    checkIn: "api/jobs/check-in",
    addOnNeeded: "api/jobs/add-on-needed",
    addOnIdentified: "api/jobs/add-on-identified",
    arrivalPickup: "api/jobs/arrival-pickup",
    uploadPickupPhoto: "api/jobs/pickup-photo",
    truckLoadedPhotos: "api/jobs/truck-loaded-photos",
    itemsPicked: "api/jobs/items-picked",
    complete: "api/jobs/complete",
    review: "api/jobs/review",
  },
};
