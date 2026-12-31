import { useContext } from "react";
import { NotificationContext } from "../NotificationContext";

export function useNotification() {
  const { notification, notify } = useContext(NotificationContext);

  return {
    notification,
    notify,
  };
}
