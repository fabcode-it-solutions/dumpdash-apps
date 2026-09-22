import { ConfigContext, ExpoConfig } from "expo/config";

export default ({ config }: ConfigContext): ExpoConfig => ({
  ...config,
  name: "DumpDash Driver",
  slug: "dumpdash-driver",
  version: "1.0.0",
  orientation: "default",
  icon: "./assets/images/icon.png",
  scheme: "dumpdashdriver",
  userInterfaceStyle: "automatic",
  newArchEnabled: true,

  extra: {
    eas: {
      projectId: "75097db0-1b17-49e0-a630-8a52f2def903",
    },
  },

  ios: {
    supportsTablet: true,
    bundleIdentifier: "com.expoapp.dumpdash.driver",
    googleServicesFile: "./GoogleService-Info.plist",
    entitlements: {
      "aps-environment": "production",
    },
    config: {
      googleMapsApiKey: process.env.EXPO_PUBLIC_GOOGLE_MAPS_IOS_KEY,
    },
    infoPlist: {
      // Camera & Photos
      NSCameraUsageDescription:
        "This app needs access to camera to take job-related photos.",
      NSPhotoLibraryUsageDescription:
        "This app needs access to photo library to upload job-related photos.",
      NSPhotoLibraryAddUsageDescription:
        "This app needs access to save photos to your library.",

      // Location
      NSLocationWhenInUseUsageDescription:
        "This app needs access to your location to manage pickups accurately.",
      NSLocationAlwaysAndWhenInUseUsageDescription:
        "This app needs background location access to provide accurate pickup tracking.",
      UIBackgroundModes: ["remote-notification", "fetch"], // allows background push
    },
  },

  android: {
    package: "com.expoapp.dumpdash.driver",
    googleServicesFile: "./google-services.json",
    icon: "./assets/images/icon.png",
    config: {
      googleMaps: {
        apiKey: process.env.EXPO_PUBLIC_GOOGLE_MAPS_ANDROID_KEY,
      },
    },
    adaptiveIcon: {
      backgroundColor: "#E6F4FE",
      foregroundImage: "./assets/images/icon.png",
      backgroundImage: "./assets/images/android-icon-background.png",
      monochromeImage: "./assets/images/android-icon-monochrome.png",
    },

    permissions: [
      "ACCESS_FINE_LOCATION",
      "ACCESS_COARSE_LOCATION",
      "ACCESS_BACKGROUND_LOCATION",
      "CAMERA",
      "READ_EXTERNAL_STORAGE",
      "WRITE_EXTERNAL_STORAGE",
      "POST_NOTIFICATIONS",
    ],
  },

  web: {
    output: "static",
    favicon: "./assets/images/favicon.png",
  },

  plugins: [
    "expo-localization",
    "expo-router",
    "@react-native-community/datetimepicker",
    "expo-font",
    "expo-apple-authentication",
    "expo-notifications",

    [
      "expo-splash-screen",
      {
        image: "./assets/images/splash/splash.png",
        resizeMode: "contain",
        backgroundColor: "#ffffff",
        dark: { backgroundColor: "#ffffff" },
      },
    ],

    [
      "expo-location",
      {
        locationAlwaysAndWhenInUsePermission:
          "Allow location access to manage pickups accurately even in background.",
      },
    ],
  ],

  experiments: {
    typedRoutes: true,
    reactCompiler: true,
  },
});
