import axios from "axios";

import axiosInstance from "../Instance";
import { ADD_COUPON, CREATE_COURSE, CREATE_PODCAST, DELETE_COUPON, DELETE_COURSE, GET_CATEGORY, GET_CATEGORY_API, GET_COUPON, GET_COURSES, GET_COURSE_DETAIL, GET_DASHBOARD, GET_PODCASTS, GET_SUB_CATEGORY_API, UPDATE_COURSE_DETAILS, UPDATE_COUPON, GET_PODCAST_DETAIL, UPDATE_PODCAST_DETAILS, DELETE_PODCAST, GO_LIVE, INSTRUCTOR_SUBSCRIBER, SCHEDULE_LIVE, GET_SCHEDULES, DELETE_LIVE, GET_EARNINGS_LIST, WITHDRAW_MONEY, INSTRUCTOR_UPDATE_LIVE } from "./ApiEndPoint";

export function getCategory() {
  return axiosInstance.get(GET_CATEGORY);
}

export async function createVideo(title: any) {
  const response = await axios.post(
    `https://video.bunnycdn.com/library/${process.env.NEXT_PUBLIC_BUNNY_LIBRARY_ID}/videos`,
    { title },
    {
      headers: {
        AccessKey: process.env.NEXT_PUBLIC_BUNNY_KEY,
        "Content-Type": "application/json",
      },
    }
  );
  return response.data.guid;
}

export async function uploadWithProgress(
  file: any,
  url: any,
  onProgress: (percent: number) => void
) {
  return axios.put(url, file, {
    headers: {
      AccessKey: process.env.NEXT_PUBLIC_BUNNY_KEY,
      "Content-Type": "application/octet-stream",
    },
    onUploadProgress: (evt) => {
      if (evt.total) {
        const percent = Math.round((evt.loaded * 100) / evt.total);
        onProgress(percent);
      }
    },
  });
}


export async function addCoupon(data: any) {
  return axiosInstance.post(ADD_COUPON,data);
}

export async function getCoupon(id: string) {
  return axiosInstance.get(`${GET_COUPON}?courseId=${id}`);
}

export async function deleteCoupon(id: string) {
  return axiosInstance.delete(`${DELETE_COUPON}?_id=${id}`);
}

export async function updateCoupon(data: any) {
  return axiosInstance.put(UPDATE_COUPON, data);
}

export async function getCategoryApi() {
  return axiosInstance.get(GET_CATEGORY_API);
}

export async function getSubCategoryApi(id: string) {
  return axiosInstance.get(`${GET_SUB_CATEGORY_API}?_id=${id}`);
}

export async function createCourses(data: any) {
  return axiosInstance.post(CREATE_COURSE, data);
}

export async function getDashboard() {
  return axiosInstance.get(GET_DASHBOARD);
}

export async function getCourses(activeTab:string, searchQuery?: string) {
  let url = `${GET_COURSES}?status=${activeTab}`;
  if (searchQuery && searchQuery.trim()) {
    url += `&search=${encodeURIComponent(searchQuery.trim())}`;
  }
  return axiosInstance.get(url);
}

export async function getPodcasts(activeTab:string, searchQuery?: string) {
  let url = `${GET_PODCASTS}?status=${activeTab}`;
  if (searchQuery && searchQuery.trim()) {
    url += `&search=${encodeURIComponent(searchQuery.trim())}`;
  }
  return axiosInstance.get(url);
}

export async function getCoursesDetail(id:string) {
  return axiosInstance.get(`${GET_COURSE_DETAIL}?_id=${id}`);
}

export async function getPodcastDetail(id:string) {
  return axiosInstance.get(`${GET_PODCAST_DETAIL}?_id=${id}`);
}

export async function createPodcast(data: any) {
  return axiosInstance.post(CREATE_PODCAST, data);
}

export async function updateCourseDetails(data: any) {
  return axiosInstance.put(UPDATE_COURSE_DETAILS, data);
}

export async function updatePodcastDetails(data: any) {
  return axiosInstance.put(UPDATE_PODCAST_DETAILS, data);
}

export async function updateCourseActiveInactive(data: any) {
  return axiosInstance.put(UPDATE_COURSE_DETAILS, data);
}

export async function deleteCourseApi(id: string) {
  return axiosInstance.delete(`${DELETE_COURSE}?_id=${id}`);
}

export async function deletePodcastApi(id: string) {
  return axiosInstance.delete(`${DELETE_PODCAST}?_id=${id}`);
}

export async function goLive(data: { channelName: string; expireTime: number }) {
  return axiosInstance.post(GO_LIVE, data);
}

export async function makeSubscriberRequest(data: { channelName: string; expireTime: number }) {
  return axiosInstance.post(INSTRUCTOR_SUBSCRIBER, data);
}

export async function scheduleLive(data: { channelName: string; startTime: string; description: string }) {
  return axiosInstance.post(SCHEDULE_LIVE, data);
}

export async function getSchedules() {
  return axiosInstance.get(GET_SCHEDULES);
}

export async function deleteLive(id: string) {
  return axiosInstance.delete(`${DELETE_LIVE}?_id=${id}`);
}

export async function getEarningsList() {
  return axiosInstance.get(GET_EARNINGS_LIST);
}

export async function withdrawMoney(amount: number) {
  return axiosInstance.post(WITHDRAW_MONEY, { amount });
}

export async function updateLive(data: any) {
  return axiosInstance.put(INSTRUCTOR_UPDATE_LIVE, data);
}