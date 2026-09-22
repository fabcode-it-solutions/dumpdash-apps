import { useTheme } from "@/src/theme";
import { Stack } from "expo-router";

export default function AppLayout() {
  const theme = useTheme();

  return (
    <Stack
      screenOptions={{
        headerShown: false,
        contentStyle: {
          backgroundColor: theme.colors.background.paper,
        },
      }}
    >
      {/* Core post-onboarding screens */}
      <Stack.Screen name="notifications" />
      <Stack.Screen name="support_help" />
      <Stack.Screen name="profile" />
      <Stack.Screen name="change_password" />
      <Stack.Screen name="support_ticket" />

      {/* Other screens accessible via navigation, no tabs */}
      <Stack.Screen name="privacy_policy" />
      <Stack.Screen name="settings" />
      <Stack.Screen name="edit_profile" />
      <Stack.Screen name="last_bookings" />
      <Stack.Screen name="completed_bookings" />
      <Stack.Screen name="payment_history" />
    </Stack>
  );
}
