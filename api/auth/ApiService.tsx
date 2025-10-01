import axiosInstance from "../Instance";

import { FORGOT_PASSWORD, GET_PROFILE, LOGIN, LOGOUT, ONBOARDING, RESEND_EMAIL, RESET_PASSWORD, SIGNUP, SOCIAL_LOGIN, UPDATE_PROFILE, VERIFY_EMAIL } from "./ApiEndPoint";

export function signUp(postData: any) {
  return axiosInstance.post(SIGNUP, postData);
}

export function login(postData: any) {
  return axiosInstance.post(LOGIN, postData);
}

export function onboarding(postData: any) {
  return axiosInstance.post(ONBOARDING, postData);
}

export function forgotPassword(postData: any) {
  return axiosInstance.post(FORGOT_PASSWORD, postData);
}

export function resetPassword(postData: any) {
  return axiosInstance.post(RESET_PASSWORD, postData);
}

export function verifyEmail(postData: any) {
  return axiosInstance.get(`${VERIFY_EMAIL}/${postData.id}/${postData.code}`);
}

export function resendEmail(postData: any) {
  return axiosInstance.put(RESEND_EMAIL, postData);
}

export function socialLogin(postData: any) {
  return axiosInstance.post(SOCIAL_LOGIN, postData);
}

export function getProfile() {
  return axiosInstance.get(GET_PROFILE);
}

export function updateProfile(postData: any) {
  return axiosInstance.put(UPDATE_PROFILE, postData);
}

export function logoutApi() {
  return axiosInstance.get(LOGOUT);
}