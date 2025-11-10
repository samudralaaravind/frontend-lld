export type NotificationType = "success" | "error" | "info" | "warning";
export type Position =
  | "top-left"
  | "top-right"
  | "bottom-left"
  | "bottom-right";

export type Notification = {
  title: string;
  description: string;
  visibleDuration: number;
  type: NotificationType;
  position: Position;
};
