import axiosInstance from "../Instance";
import {
  GET_CATEGORY, GET_CATEGORY_BY_ID,
} from "./ApiEndPoint";

export function getCategory() {
  return axiosInstance.get(GET_CATEGORY);
}

export function getCategoryById(id: string) {
  return axiosInstance.get(`${GET_CATEGORY_BY_ID}?category=${id}`);
}
