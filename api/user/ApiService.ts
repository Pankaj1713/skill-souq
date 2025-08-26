import axiosInstance from "../Instance";
import {
  ADD_TO_CART,
  FOLLOW_USER,
  GET_CART,
  GET_CATEGORY, GET_CATEGORY_BY_ID, GET_COURSES, GET_INSTRUCTOR_DETAILS, GET_INSTRUCTOR_REVIEWS, REMOVE_FROM_CART,
} from "./ApiEndPoint";

export function getCategory() {
  return axiosInstance.get(GET_CATEGORY);
}

export function getCategoryById(id: string) {
  return axiosInstance.get(`${GET_CATEGORY_BY_ID}?category=${id}`);
}

export function getCourses(payload: any) {
  const { page, category,instructorId } = payload;
  return axiosInstance.get(`${GET_COURSES}?page=${page-1}&category=${category}&limit=12&instructorId=${instructorId}`);
}

export function getCoursesInstructor(payload: any) {
  const { instructorId } = payload;
  return axiosInstance.get(`${GET_COURSES}?limit=12&instructorId=${instructorId}`);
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

export function getInstructorDeetails(id: any) {
  return axiosInstance.get( `${GET_INSTRUCTOR_DETAILS}?_id=${id}`);
}

export function getInstructorReviews(id: any) {
  return axiosInstance.get(`${GET_INSTRUCTOR_REVIEWS}?instructorId=${id}`);
}

export function followUser(id: any) {
  return axiosInstance.put(`${FOLLOW_USER}?_id=${id}`);
}