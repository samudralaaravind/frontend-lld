import { createContext, useContext } from "react";
import type { Notification } from "./types";

interface NotificationContextValue {
  showNotification: (notification: Notification) => void;
}

export const NotificationContext = createContext<
  NotificationContextValue | undefined
>(undefined);

export const useNotification = () => {
  const context = useContext(NotificationContext);
  if (context === undefined) {
    throw new Error(
      "useNotification must be used within a NotificationWrapper"
    );
  }
  return context.showNotification;
};
