import { string, number, boolean, array, z } from "zod";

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
