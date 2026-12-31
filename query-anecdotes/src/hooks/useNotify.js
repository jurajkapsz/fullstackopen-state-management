import { useContext } from "react";
import NotificationContext from "../NotificationContext";

export function useNotify() {
  const { notify } = useContext(NotificationContext);

  return {
    notify,
  };
}
