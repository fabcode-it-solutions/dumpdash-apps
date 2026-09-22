import { useTheme } from "@/src/theme";
import { Stack } from "expo-router";

export default function AuthLayout() {
  const theme = useTheme();

  return (
    <Stack
      screenOptions={{
        headerShown: false,
        headerStyle: {
          backgroundColor: theme.colors.background.paper,
        },
        headerShadowVisible: false,
      }}
    >
      <Stack.Screen name="login" />
      <Stack.Screen name="forgot_password" />
      <Stack.Screen name="reset_password" />
      <Stack.Screen name="verify_otp" />
      <Stack.Screen name="driver_app_screen" />
      <Stack.Screen name="check_email" />
      <Stack.Screen name="background_check" />
      <Stack.Screen name="background_check_passed" />
      <Stack.Screen name="driver_must_signin" />
    </Stack>
  );
}
