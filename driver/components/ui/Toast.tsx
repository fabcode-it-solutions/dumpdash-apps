import Toast from "react-native-toast-message";

// Toast types
export type ToastType = "success" | "error" | "info";

// Show toast anywhere
export const showToast = (
  type: ToastType,
  message: string,
  description?: string,
) => {
  Toast.show({
    type,
    text1: message,
    text2: description,
    position: "bottom",
    visibilityTime: 4000,
  });
};

// Global Toast component
export const AppToast = () => <Toast />;
