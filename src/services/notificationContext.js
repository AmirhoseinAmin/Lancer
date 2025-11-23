import { create } from "zustand"

const useNotificationStore = create((set) => ({
    notifications: "سلام",
    setNotifications: (newNotification) => set({ notifications: newNotification })
}))

export default useNotificationStore