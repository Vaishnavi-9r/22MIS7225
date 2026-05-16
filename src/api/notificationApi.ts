import type { NotificationType } from "../types/notification";

export const notifications: NotificationType[] = [
  {
    id: 1,
    title: "Server Update",
    message: "Server maintenance scheduled tonight",
    priority: "High",
    read: false,
  },
  {
    id: 2,
    title: "Welcome",
    message: "Welcome to notification dashboard",
    priority: "Low",
    read: true,
  },
  {
    id: 3,
    title: "Meeting Reminder",
    message: "Project review meeting at 5 PM",
    priority: "Medium",
    read: false,
  },
];