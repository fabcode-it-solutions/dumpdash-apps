import ScreenLayout from "@/components/shared/layout/screen_layout";
import { showToast } from "@/components/ui/Toast";
import { ROUTES } from "@/constants/routes";
import { usePushNotifications } from "@/src/hooks/usePushNotifications";
import { useRealtimeInitializer } from "@/src/hooks/useRealtimeInitializer";
import { useAuthStore } from "@/stores/authStore";
import { useProfileStore } from "@/stores/profileStore";
import { Redirect } from "expo-router";
import { useEffect } from "react";

export default function Index() {
  const { isAuthenticated, isLoading, authToken } = useAuthStore();
  const { getProfile } = useProfileStore();

  const getErrorMessage = (err: unknown): string => {
    if (err instanceof Error) {
      return err.message;
    }

    if (typeof err === "object" && err !== null && "response" in err) {
      const res = err as {
        response?: { data?: { message?: string } };
      };

      return res.response?.data?.message || "Something went wrong";
    }

    return "Something went wrong";
  };

  useEffect(() => {
    if (!authToken) return;

    const init = async () => {
      try {
        await getProfile();
      } catch (err: unknown) {
        const message = getErrorMessage(err);

        console.log("Failed to fetch profile:", err);

        if (message.toLowerCase().includes("session")) {
          showToast("error", "Session expired. Please login again.");
          return;
        }

        showToast("error", message);
      }
    };

    init();
  }, [authToken]);

  useRealtimeInitializer();
  usePushNotifications();

  // Show loader while checking auth
  if (isLoading) {
    return <ScreenLayout showLoader showBackButton={false} />;
  }

  // If not authenticated → go to Login
  if (!isAuthenticated) {
    return <Redirect href={ROUTES.AUTH.LOGIN} />;
  }

  // If authenticated → go to Home
  return <Redirect href={ROUTES.APP.HOME} />;
}
