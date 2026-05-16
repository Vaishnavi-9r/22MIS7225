import type { NotificationType } from "../types/notification"; {
  id: number;
  title: string;
  message: string;
  priority: "High" | "Medium" | "Low";
  read: boolean;
}