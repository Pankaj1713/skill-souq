import axiosInstance from "../Instance";

import { LOGIN } from "./ApiEndPoint";

export function login(postData: any) {
  return axiosInstance.post(LOGIN, postData);
}
