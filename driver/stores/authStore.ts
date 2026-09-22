// @ts-nocheck

import {
  forgotPasswordApi,
  loginApi,
  logoutApi,
  resendOtpApi,
  resetPasswordApi,
  signupApi,
  SignupRequest,
  User,
  verifyOtpApi,
} from "@/services/api/auth";
import { LoginFormValues } from "@/services/schema/AuthSchema";
import { create, mmkvJSONStateStorage } from "@/services/storage/mmkvStorage";
import { LocalizedStrings } from "@/src/i18n/localizedStrings";
import { t } from "i18next";
import { persist } from "zustand/middleware";
import { useProfileStore } from "./profileStore";

type AuthState = {
  authToken: string | null;
  refreshToken: string | null;

  loggedInUser: User | null;

  isGuest: boolean;

  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
};

type AuthActions = {
  login: (request: LoginFormValues) => Promise<void>;
  signup: (request: SignupRequest) => Promise<void>;

  forgotPassword: (email: string) => Promise<string>;
  resetPassword: (otp: string, password: string) => Promise<string>;

  verifyOtp: (email: string, otp: string) => Promise<string>;

  resendOtp: (email: string) => Promise<string>;

  clearError: () => void;
  logout: () => Promise<string>;
  resetStore: () => void;
};

const initialState: AuthState = {
  authToken: null,
  refreshToken: null,
  loggedInUser: null,
  isAuthenticated: false,
  isLoading: false,
  error: null,
  isGuest: false,
};

export const useAuthStore = create<AuthState & AuthActions>()(
  persist(
    (set, get) => ({
      ...initialState,

      /* =========================
         LOGIN
      ========================= */
      login: async (request) => {
        set({ isLoading: true, error: null });

        try {
          const res = await loginApi(request);

          if (!res?.success || !res?.data?.user) {
            throw new Error(res?.message || t(LocalizedStrings.ERROR.LOGIN));
          }
          console.log("Login Response:", res.data);

          const { user, accessToken, refreshToken } = res.data;

          set({
            authToken: accessToken,
            refreshToken: refreshToken,
            loggedInUser: user,
            isAuthenticated: true,
            isLoading: false,
            error: null,
            isGuest: false,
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

      /* =========================
         SIGNUP
      ========================= */
      signup: async (request) => {
        set({ isLoading: true, error: null });

        try {
          const res = await signupApi(request);

          if (!res?.success || !res.data?.user) {
            throw new Error(res?.message || t(LocalizedStrings.ERROR.SIGNUP));
          }

          const { user, accessToken, refreshToken } = res.data;

          set({
            authToken: accessToken,
            refreshToken: refreshToken,
            loggedInUser: user,
            isAuthenticated: true,
            isLoading: false,
            error: null,
            isGuest: false,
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

      /* =========================
         FORGOT PASSWORD
      ========================= */
      forgotPassword: async (email) => {
        set({ isLoading: true, error: null });

        try {
          const res = await forgotPasswordApi(email);

          if (!res?.success) {
            throw new Error(
              res?.message || t(LocalizedStrings.ERROR.FORGOT_PASSWORD),
            );
          }

          set({ isLoading: false });
          return res.message;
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

      /* =========================
         RESET PASSWORD
      ========================= */
      resetPassword: async (email, otp, password) => {
        set({ isLoading: true, error: null });

        try {
          const res = await resetPasswordApi(email, otp, password);

          if (!res?.success) {
            throw new Error(
              res?.message || t(LocalizedStrings.ERROR.RESET_PASSWORD),
            );
          }

          set({ isLoading: false });
          return res.message;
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
      /* =========================
         VERIFY OTP
      ========================= */
      verifyOtp: async (email, otp) => {
        set({ isLoading: true, error: null });

        try {
          const res = await verifyOtpApi(email, otp);

          if (!res?.success || !res?.data?.resetToken) {
            throw new Error(
              res?.message || t(LocalizedStrings.ERROR.VERIFY_OTP),
            );
          }

          set({ isLoading: false });

          return res.data.resetToken;
        } catch (err: any) {
          const errorMessage =
            err?.response?.data?.error?.message ||
            err?.response?.data?.message ||
            err?.message ||
            t(LocalizedStrings.ERROR.VERIFY_OTP);

          set({ isLoading: false, error: errorMessage });

          throw new Error(errorMessage);
        }
      },

      /* =========================
         RESEND OTP
      ========================= */
      resendOtp: async (email) => {
        set({ isLoading: true, error: null });

        try {
          const res = await resendOtpApi(email);

          if (!res?.success) {
            throw new Error(
              res?.message || t(LocalizedStrings.ERROR.RESEND_OTP),
            );
          }

          set({ isLoading: false });
          return res.message;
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

      /* =========================
         LOGOUT
      ========================= */
      logout: async () => {
        set({ isLoading: true, error: null });

        try {
          const res = await logoutApi();

          if (!res?.success) {
            throw new Error(res?.message || t(LocalizedStrings.ERROR.LOGOUT));
          }

          set({
            authToken: null,
            refreshToken: null,
            loggedInUser: null,
            isAuthenticated: false,
            isLoading: false,
            error: null,
            isGuest: false,
          });

          // Clear other stores
          useProfileStore.getState().resetProfileStore();

          return res.message;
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

      /* =========================
         HELPERS
      ========================= */
      clearError: () => set({ error: null }),

      resetStore: () => set(initialState),
    }),
    {
      name: "auth-store",
      storage: mmkvJSONStateStorage,
      partialize: (state) => ({
        authToken: state.authToken,
        refreshToken: state.refreshToken,
        loggedInUser: state.loggedInUser,
        isAuthenticated: state.isAuthenticated,
        isGuest: state.isGuest,
      }),
    },
  ),
);
