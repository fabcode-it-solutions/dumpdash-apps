import { socialIcons } from "@/assets/images/socialIcons";
import ThemeView from "@/components/primitives/ThemeView";
import { showToast } from "@/components/ui/Toast";
import { useTheme } from "@/src/theme";
import {
  horizontalScale,
  moderateScale,
  verticalScale,
} from "@/src/utils/scale";
import { useAuthStore } from "@/stores/authStore";
import { GoogleSignin } from "@react-native-google-signin/google-signin";
import * as AppleAuthentication from "expo-apple-authentication";
import { router } from "expo-router";
import { useEffect } from "react";
import { Image, Platform, TouchableOpacity } from "react-native";
import { AccessToken, LoginManager } from "react-native-fbsdk-next";

const SOCIALS = [
  { key: "apple", source: socialIcons.apple },
  { key: "google", source: socialIcons.google },
  { key: "facebook", source: socialIcons.facebook },
];

const SocialLoginButtons = () => {
  const theme = useTheme();
  const { googleLogin, facebookLogin, appleLogin } = useAuthStore();

  useEffect(() => {
    GoogleSignin.configure({
      webClientId: process.env.EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID,
      iosClientId: process.env.EXPO_PUBLIC_GOOGLE_IOS_CLIENT_ID,
      offlineAccess: true,
    });
  }, []);

  const handleGooglePress = async () => {
    try {
      await GoogleSignin.hasPlayServices({
        showPlayServicesUpdateDialog: true,
      });

      const userInfo = await GoogleSignin.signIn();
      console.log("Google Login Successful:", userInfo?.data);

      const idToken = userInfo?.data?.idToken;

      if (!idToken) {
        showToast("error", "Google Login Failed: idToken missing");
        return;
      }

      await googleLogin(idToken);
      showToast("success", "Google Login Successful");
      router.replace("/");
    } catch (error: any) {
      console.error("Google Signin Error:", error);
      showToast("error", error?.message || "Google login failed");
    }
  };

  const handleFacebookPress = async () => {
    try {
      const result = await LoginManager.logInWithPermissions([
        "public_profile",
        "email",
      ]);

      if (result.isCancelled) {
        showToast("error", "Facebook Login Cancelled");
        return;
      }

      const data = await AccessToken.getCurrentAccessToken();

      if (!data?.accessToken) {
        showToast("error", "Facebook Login Failed: accessToken missing");
        return;
      }

      console.log("Facebook AccessToken:", data.accessToken.toString());

      await facebookLogin(data.accessToken.toString());
      showToast("success", "Facebook Login Successful");
      router.replace("/");
    } catch (error: any) {
      console.error("Facebook Signin Error:", error);
      showToast("error", error?.message || "Facebook login failed");
    }
  };

  const handleApplePress = async () => {
    try {
      if (Platform.OS !== "ios") {
        showToast("error", "Apple Login is only available on iOS");
        return;
      }

      const isAvailable = await AppleAuthentication.isAvailableAsync();

      if (!isAvailable) {
        showToast("error", "Apple Sign-In is not available on this device");
        return;
      }

      const credential = await AppleAuthentication.signInAsync({
        requestedScopes: [
          AppleAuthentication.AppleAuthenticationScope.FULL_NAME,
          AppleAuthentication.AppleAuthenticationScope.EMAIL,
        ],
      });

      console.log("Apple Login Credential:", credential);

      const identityToken = credential.identityToken;

      if (!identityToken) {
        showToast("error", "Apple Login Failed: identityToken missing");
        return;
      }

      await appleLogin(identityToken);
      showToast("success", "Apple Login Successful");
      router.replace("/");
    } catch (error: any) {
      console.error("Apple Signin Error:", error);

      if (error?.code === "ERR_REQUEST_CANCELED") {
        showToast("error", "Apple Login Cancelled");
        return;
      }

      showToast("error", error?.message || "Apple login failed");
    }
  };

  const handleSocialPress = (key: string) => {
    if (key === "google") return handleGooglePress();
    if (key === "facebook") return handleFacebookPress();
    if (key === "apple") return handleApplePress();

    showToast("error", `${key} login not implemented yet`);
  };

  return (
    <ThemeView row centered style={{ gap: horizontalScale(16) }}>
      {SOCIALS.map(({ key, source }) => (
        <TouchableOpacity
          key={key}
          activeOpacity={0.8}
          onPress={() => handleSocialPress(key)}
          style={{
            width: horizontalScale(60),
            height: verticalScale(40),
            borderRadius: moderateScale(14),
            borderWidth: 1,
            borderColor: theme.colors.border,
            backgroundColor: theme.colors.white,
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <Image
            source={source}
            resizeMode="contain"
            style={{
              width: horizontalScale(22),
              height: verticalScale(22),
            }}
          />
        </TouchableOpacity>
      ))}
    </ThemeView>
  );
};

export default SocialLoginButtons;
