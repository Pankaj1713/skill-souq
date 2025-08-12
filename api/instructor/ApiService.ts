import axiosInstance from "../Instance";
import {
  GET_CATEGORY,
} from "./ApiEndPoint";

export function getCategory() {
  return axiosInstance.get(GET_CATEGORY);
}
