import { create } from "zustand";

const useNotificationStore = create((set) => ({
  notification: null,
  actions: {
    announce: (message) => set(() => ({ notification: { message } })),
    clear: () => set(() => ({ notification: null })),
  },
}));

export const useNotification = () =>
  useNotificationStore((state) => state.notification);

export const useNotificationActions = () =>
  useNotificationStore((state) => state.actions);
