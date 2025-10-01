import { string, number, boolean, array, z } from "zod";
import moment from "moment";

export const validateEmail = (email: string) => {
  const emailSchema = string().email();
  return !emailSchema.safeParse(email).success;
};

export const validateName = (name: string) => {
  const nameSchema = string().min(1);
  return !nameSchema.safeParse(name).success;
};

export const validatePassword = (name: string) => {
  const passwordSchema = string().min(1);
  return !passwordSchema.safeParse(name).success;
};

export const validatePhoneNumber = (number: string) => {
  const phoneSchema = string().min(4).max(15);
  return !phoneSchema.safeParse(number).success;
};

export function formatMessageTime(
  timestamp: any,
  showTodayLabel = false
): string {
  const messageDate = moment(timestamp);
  const today = moment();
  const yesterday = moment().subtract(1, "days");

  if (messageDate.isSame(today, "day")) {
    return showTodayLabel ? "Today" : messageDate.format("HH:mm");
  }

  if (messageDate.isSame(yesterday, "day")) {
    return "Yesterday";
  }

  if (messageDate.isAfter(moment().subtract(7, "days"))) {
    return messageDate.format("dddd");
  }

  return messageDate.format("DD/MM/YYYY");
}
