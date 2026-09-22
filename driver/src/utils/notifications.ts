import { useNotificationStore } from "@/stores/notificationStore"; // 👈 add
import * as Device from "expo-device";
import * as Notifications from "expo-notifications";
import { Platform } from "react-native";

// Top-level notification handler
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: true,
    shouldShowBanner: true,
    shouldShowList: true,
  }),
});

export async function registerForPushNotificationsAsync() {
  let token;

  if (!Device.isDevice) {
    alert("Must use a physical device for push notifications");
    return;
  }

  const { status: existingStatus } = await Notifications.getPermissionsAsync();
  let finalStatus = existingStatus;

  if (existingStatus !== "granted") {
    const { status } = await Notifications.requestPermissionsAsync();
    finalStatus = status;
  }

  if (finalStatus !== "granted") {
    alert("Failed to get push token for push notifications!");
    return;
  }

  token = (await Notifications.getExpoPushTokenAsync()).data;
  console.log("Push Notification Token:", token);

  if (Platform.OS === "android") {
    await Notifications.setNotificationChannelAsync("default", {
      name: "default",
      importance: Notifications.AndroidImportance.MAX,
      vibrationPattern: [0, 250, 250, 250],
      lightColor: "#FF231F7C",
    });
  }

  // FOREGROUND notification
  Notifications.addNotificationReceivedListener((notification) => {
    const type = notification.request.content.data?.type;

    if (type === "ADD_ON") {
      useNotificationStore
        .getState()
        .showAddOn(notification.request.content.data);
    }
  });

  // BACKGROUND / tapped notification
  Notifications.addNotificationResponseReceivedListener((response) => {
    const type = response.notification.request.content.data?.type;

    console.log("Type::", response.notification.request.content.data?.type);

    if (type === "ADD_ON") {
      useNotificationStore
        .getState()
        .showAddOn(response.notification.request.content.data);
    }
  });

  return token;
}
