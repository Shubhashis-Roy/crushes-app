import Toast from "react-native-toast-message";

type ToastType = "success" | "error" | "info" | "warning" | "danger";

export const showToast = (message: string, type: ToastType = "info") => {
  const map: Record<ToastType, "success" | "error" | "info"> = {
    success: "success",
    error: "error",
    info: "info",
    warning: "info",
    danger: "error",
  };

  Toast.show({
    type: map[type],
    text1: message,
  });
};
