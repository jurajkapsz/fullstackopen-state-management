import { useState, useEffect } from "react";
import { NotificationContext } from "./NotificationContext";

export const NotificationContextProvider = ({ children }) => {
  const [notification, setNotification] = useState(null);

  function notify(message) {
    setNotification({ message });
  }

  useEffect(() => {
    if (!notification) return;

    const timeoutId = setTimeout(() => {
      setNotification(null);
    }, 5000);

    return () => {
      clearTimeout(timeoutId);
    };
  }, [notification, setNotification]);

  return (
    <NotificationContext value={{ notification, notify }}>
      {children}
    </NotificationContext>
  );
};
