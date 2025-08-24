import axiosInstance from "../Instance";
import {
  ADD_TO_CART,
  GET_CART,
  GET_CATEGORY, GET_CATEGORY_BY_ID, GET_COURSES, REMOVE_FROM_CART,
} from "./ApiEndPoint";

export function getCategory() {
  return axiosInstance.get(GET_CATEGORY);
}

export function getCategoryById(id: string) {
  return axiosInstance.get(`${GET_CATEGORY_BY_ID}?category=${id}`);
}

export function getCourses(payload: any) {
  const { page, category } = payload;
  return axiosInstance.get(`${GET_COURSES}?page=${page-1}&category=${category}&limit=1`);
}

export function addToCart(id: any) {
  return axiosInstance.post(ADD_TO_CART, {courseId: id});
}

export function removeFromCart(id: any) {
  return axiosInstance.put(REMOVE_FROM_CART, {courseId: id});
}

export function getCartData() {
  return axiosInstance.get(GET_CART);
}