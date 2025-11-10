import { useCallback, useState } from "react";
import {
  type NotificationType,
  type Notification,
  type Position,
} from "./types";
import { NotificationContext } from "./context";
import "./notification.scss";

const iconMap = new Map<NotificationType, string>([
  ["success", "check_small"],
  ["info", "info"],
  ["error", "error"],
  ["warning", "warning"],
]);

const NotificationsQueue: React.FC<{
  notifications: Notification[];
  position: Position;
  remove: (id: number, position: Position) => void;
}> = ({ notifications, position, remove }) => {
  if (!notifications.length) return null;
  return (
    <div className={`notifications-queue ${position}`}>
      {notifications.map((notification, index) => {
        return (
          <div key={index} className={`notification ${notification.type}`}>
            <span className="material-icons">
              {iconMap.get(notification.type)}
            </span>
            <div>
              <p>{notification.title}</p>
              <p>{notification.description}</p>
            </div>
            <span
              className="material-icons"
              onClick={() => remove(index, position)}
            >
              close
            </span>
          </div>
        );
      })}
    </div>
  );
};

export default function NotificationWrapper({
  children,
}: {
  children: React.ReactNode;
}) {
  const [notificationsByPosition, setNotificationsByPosition] = useState<
    Map<Position, Notification[]>
  >(new Map());

  const showNotification = (notification: Notification) => {
    setNotificationsByPosition((prev) => {
      const newMap = new Map(prev);
      const { position } = notification;
      const existing = newMap.get(position) || [];
      newMap.set(position, [...existing, notification]);
      return newMap;
    });
  };

  const removeNotification = useCallback(
    (notificationId: number, position: Position) => {
      setNotificationsByPosition((prev) => {
        const newMap = new Map(prev);
        const existing = newMap.get(position);
        if (!existing) return newMap;
        const modified = existing.filter((_, id) => id !== notificationId);
        newMap.set(position, modified);
        return newMap;
      });
    },
    []
  );

  return (
    <NotificationContext.Provider value={{ showNotification }}>
      {children}
      {Array.from(notificationsByPosition.entries()).map(
        ([position, notifications]) => (
          <NotificationsQueue
            key={position}
            notifications={notifications}
            position={position}
            remove={removeNotification}
          />
        )
      )}
    </NotificationContext.Provider>
  );
}
