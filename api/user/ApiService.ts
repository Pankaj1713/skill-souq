import axiosInstance from "../Instance";
import {
  ADD_TO_CART,
  ADD_TO_WISHLIST,
  CHECKOUT_CART_SINGLE_COURSE,
  FOLLOW_USER,
  GET_CART,
  GET_CATEGORY,
  GET_CATEGORY_BY_ID,
  GET_CHECKOUT_API,
  GET_COURSES,
  GET_COURSE_REVIEWS,
  GET_INSTRUCTOR_DETAILS,
  GET_INSTRUCTOR_REVIEWS,
  GET_MY_COURSES,
  GET_PODCAST_BY_ID,
  GET_WISHLIST,
  SYNC_CART,
  MARK_LECTURE_COMPLETE,
  REMOVE_FROM_CART,
  REMOVE_FROM_WISHLIST,
  SUBMIT_ASSESSMENT,
  GET_MY_LOCAL_CART,
  LIKE_UNLIKE_COURSE_VIDEO,
  GET_COMMENTS,
  ADD_COMMENT,
  SAVE_PODCAST_PROGRESS,
  DASHBOARD_DETAILS,
  GET_FOLLOWING_LIST,
  GET_TRANSACTIONS,
  GET_WATCH_HISTORY,
  DELETE_WATCH_HISTORY,
  GET_REWARDS,
  CLAIM_REWARD,
  GET_PROFILE,
  GET_FAQS,
  CHANGE_PASSWORD,
  GET_LIVES,
  ADD_TO_MY_COURSE,
  GET_GIFT_CARDS,
  PURCHASE_GIFT_CARD,
  GET_MY_GIFT_CARDS,
  REDEEM_GIFT_CARD,
  GET_SEARCH_SUGGESTIONS,
  SUBMIT_RATING,
  GET_NOTIFICATIONS,
  DELETE_NOTIFICATIONS,
  READ_NOTIFICATIONS,
  LIKE_UNLIKE_PODCAST,
  GET_PLANS,
  SUBSCRIBE_PLAN,
  ADD_FREE_COURSE,
  CONNECT_STRIPE,
} from "./ApiEndPoint";

export function getCategory() {
  return axiosInstance.get(GET_CATEGORY);
}

export function getCategoryById(id: string) {
  return axiosInstance.get(`${GET_CATEGORY_BY_ID}?category=${id}`);
}

export function getPodcastById(id: string) {
  return axiosInstance.get(`${GET_PODCAST_BY_ID}?category=${id}`);
}

export function getCourses(payload: any) {
  const { page, category, instructorId, rating, price, search } = payload;
  
  const queryParams = new URLSearchParams();
  queryParams.append('page', (page - 1).toString());
  queryParams.append('category', category);
  queryParams.append('limit', '12');
  
  if (instructorId) queryParams.append('instructorId', instructorId);
  if (rating) queryParams.append('rating', rating);
  if (price) queryParams.append('price', price);
  if (search) queryParams.append('search', search);
  
  return axiosInstance.get(`${GET_CATEGORY_BY_ID}?${queryParams.toString()}`);
}

export function getPodcasts(payload: any) {
  const { page, category, instructorId, duration, type, search } = payload;
  const queryParams = new URLSearchParams();
  
  queryParams.append('page', (page - 1).toString());
  queryParams.append('limit', '12');
  
  if (category) {
    queryParams.append('category', category);
  }
  
  if (instructorId) {
    queryParams.append('instructorId', instructorId);
  }
  
  if (duration) {
    queryParams.append('duration', duration);
  }
  
  if (type) {
    queryParams.append('type', type);
  }
  
  if (search) {
    queryParams.append('search', search);
  }
  
  return axiosInstance.get(`${GET_PODCAST_BY_ID}?${queryParams.toString()}`);
}

export function getCoursesInstructor(payload: any) {
  const { instructorId } = payload;
  return axiosInstance.get(
    `${GET_COURSES}?limit=12&instructorId=${instructorId}`
  );
}

export function addToCart(id: any) {
  return axiosInstance.post(ADD_TO_CART, { courseId: id });
}

export function removeFromCart(id: any) {
  return axiosInstance.put(REMOVE_FROM_CART, { courseId: id });
}

export function getCartData() {
  return axiosInstance.get(GET_CART);
}

export function syncCart(courseIds: string[]) {
  return axiosInstance.post(SYNC_CART, { courseIds });
}

export function getMyLocalCart(
  courseIds: string[],
  couponCode?: string,
  token?: string
) {
  const body: any = { courseIds };
  if (couponCode) body.couponCode = couponCode;
  if (token) body.token = token;
  return axiosInstance.post(GET_MY_LOCAL_CART, body);
}

export function getInstructorDeetails(id: any) {
  return axiosInstance.get(`${GET_INSTRUCTOR_DETAILS}?_id=${id}`);
}

export function getInstructorReviews(id: any) {
  return axiosInstance.get(`${GET_INSTRUCTOR_REVIEWS}?instructorId=${id}`);
}

export function getCourseReviews(courseId: string) {
  return axiosInstance.get(`${GET_COURSE_REVIEWS}?courseId=${courseId}`);
}

export function followUser(id: any) {
  return axiosInstance.put(`${FOLLOW_USER}?_id=${id}`);
}

export function addToWishlist(id: any) {
  return axiosInstance.put(`${ADD_TO_WISHLIST}?_id=${id}`);
}

export function removeToWishlist(id: any) {
  return axiosInstance.delete(`${REMOVE_FROM_WISHLIST}?_id=${id}`);
}

export function checkoutCartSingleCourse(payload: any) {
  const data = {
    ...(payload.courseId ? { courseId: payload.courseId } : {}),
    ...(payload.coins ? { coins: payload.coins } : {}),
    payable: payload.payable ?? 0,
    ...(payload.couponCode ? { couponCode: payload.couponCode } : {}),
  };
  return axiosInstance.post(`${CHECKOUT_CART_SINGLE_COURSE}`, data);
}

export function getCheckoutApi(payload: any) {
  const params: any = {
    ...(payload.coins ? { coins: payload.coins } : {}),
    ...(payload.courseId ? { courseId: payload.courseId } : {}),
    ...(payload.couponCode ? { couponCode: payload.couponCode } : {}),
    ...(payload.currency ? { currency: payload.currency } : {}),
  };

  return axiosInstance.get(GET_CHECKOUT_API, { params });
}

export function addToMyCourse(payload: any) {
  return axiosInstance.post(ADD_TO_MY_COURSE, payload);
}

export function getMyCourses(status: string) {
  return axiosInstance.get(`${GET_MY_COURSES}?status=${status}`);
}

export function markLectureComplete(payload: any) {
  return axiosInstance.put(MARK_LECTURE_COMPLETE, payload);
}

export function getWishList() {
  return axiosInstance.get(GET_WISHLIST);
}

export function submitAssessment(payload: any) {
  return axiosInstance.put(SUBMIT_ASSESSMENT, payload);
}

export function likeUnlikeCourseVideoApi(payload: any) {
  return axiosInstance.put(LIKE_UNLIKE_COURSE_VIDEO, payload);
}

export function getComments(params: { podcastId: string; page?: number; limit?: number; }) {
  const { podcastId, page = 1, limit = 10 } = params;
  return axiosInstance.get(
    `${GET_COMMENTS}?podcastId=${encodeURIComponent(podcastId)}&page=${page - 1}&limit=${limit}`
  );
}

export function addComment(payload: { podcastId: string; text: string; }) {
  return axiosInstance.post(ADD_COMMENT, payload);
}

export function savePodcastProgress(payload: { podcastId: string; isComplete: boolean; timeStampInSec: number; }) {
  return axiosInstance.put(SAVE_PODCAST_PROGRESS, payload);
}

export function getDashboardDetailsApi() {
  return axiosInstance.get(DASHBOARD_DETAILS);
}

export function getFollowingListApi() {
  return axiosInstance.get(GET_FOLLOWING_LIST);
}

export function getTransactionsApi(params: {
  type?: string;
  course?: string;
  page?: number;
  limit?: number;
}) {
  const { type, course, page = 1, limit = 10 } = params;
  
  const queryParams = new URLSearchParams();
  if (type) queryParams.append('type', type);
  if (course) queryParams.append('course', course);
  queryParams.append('page', (page - 1).toString()); // Convert to 0-based indexing
  queryParams.append('limit', limit.toString());

  return axiosInstance.get(`${GET_TRANSACTIONS}?${queryParams.toString()}`);
}

export function getWatchHistoryApi() {
  return axiosInstance.get(GET_WATCH_HISTORY);
}

export function deleteWatchHistoryApi(payload: { _ids: string[] }) {
  return axiosInstance.delete(DELETE_WATCH_HISTORY, { data: payload });
}

export function getRewardsApi(params: {
  page?: number;
  limit?: number;
}) {
  const { page = 1, limit = 10 } = params;
  
  const queryParams = new URLSearchParams();
  queryParams.append('page', (page - 1).toString()); // Convert to 0-based indexing
  queryParams.append('limit', limit.toString());

  return axiosInstance.get(`${GET_REWARDS}?${queryParams.toString()}`);
}

export function claimRewardApi(rewardId: string) {
  return axiosInstance.put(`${CLAIM_REWARD}?_id=${rewardId}`);
}

export function getProfileApi() {
  return axiosInstance.get(GET_PROFILE);
}

export function getFaqsApi(params: {
  type?: string;
  search?: string;
  page?: number;
  limit?: number;
}) {
  const { type, search, page = 1, limit = 10 } = params;
  
  const queryParams = new URLSearchParams();
  if (type) queryParams.append('type', type);
  if (search) queryParams.append('search', search);
  queryParams.append('page', (page - 1).toString()); // Convert to 0-based indexing
  queryParams.append('limit', limit.toString());

  return axiosInstance.get(`${GET_FAQS}?${queryParams.toString()}`);
}

export function changePasswordApi(payload: {
  oldPassword: string;
  newPassword: string;
}) {
  return axiosInstance.put(CHANGE_PASSWORD, payload);
}

export function getLivesApi() {
  return axiosInstance.get(GET_LIVES);
}

export function getGiftCardsApi() {
  return axiosInstance.get(GET_GIFT_CARDS);
}

export function purchaseGiftCardApi(giftCardId: string) {
  return axiosInstance.get(`${PURCHASE_GIFT_CARD}?_id=${giftCardId}`);
}

export function getMyGiftCardsApi() {
  return axiosInstance.get(GET_MY_GIFT_CARDS);
}

export function redeemGiftCardApi(code: string) {
  return axiosInstance.get(`${REDEEM_GIFT_CARD}/${code}`);
}

export function getSearchSuggestionsApi() {
  return axiosInstance.get(GET_SEARCH_SUGGESTIONS);
}

export function searchApi(payload: { search: string; limit?: number; }) {
  const { search, limit = 10 } = payload;
  const queryParams = new URLSearchParams();
  queryParams.append('search', search);
  queryParams.append('limit', limit.toString());
  queryParams.append('page', '0'); // Start from first page
  
  return axiosInstance.get(`${GET_CATEGORY_BY_ID}?${queryParams.toString()}`);
}

export function searchCoursesApi(payload: { search: string; limit?: number; }) {
  const { search, limit = 10 } = payload;
  const queryParams = new URLSearchParams();
  queryParams.append('search', search);
  queryParams.append('limit', limit.toString());
  queryParams.append('page', '0'); // Start from first page
  
  return axiosInstance.get(`${GET_CATEGORY_BY_ID}?${queryParams.toString()}`);
}

export function searchPodcastsApi(payload: { search: string; limit?: number; }) {
  const { search, limit = 10 } = payload;
  const queryParams = new URLSearchParams();
  queryParams.append('search', search);
  queryParams.append('limit', limit.toString());
  queryParams.append('page', '0'); // Start from first page
  
  return axiosInstance.get(`${GET_PODCAST_BY_ID}?${queryParams.toString()}`);
}

export function submitRatingApi(payload: {
  courseId: string;
  rating: number;
  comment: string;
}) {
  return axiosInstance.post(SUBMIT_RATING, payload);
}

// Notification API functions
export function getNotificationsApi(params: {
  type?: 'read' | 'unread';
  search?: string;
  page?: number;
  limit?: number;
}) {
  const { type, search, page = 1, limit = 10 } = params;
  
  const queryParams = new URLSearchParams();
  if (type) queryParams.append('type', type);
  if (search) queryParams.append('search', search);
  queryParams.append('page', (page - 1).toString()); // Convert to 0-based indexing
  queryParams.append('limit', limit.toString());

  return axiosInstance.get(`${GET_NOTIFICATIONS}?${queryParams.toString()}`);
}

export function deleteNotificationsApi(payload: { _ids: string[] }) {
  return axiosInstance.post(DELETE_NOTIFICATIONS, payload );
}

export function readNotificationsApi(payload: { _ids: string[] }) {
  return axiosInstance.put(READ_NOTIFICATIONS, payload);
}

export function likeUnlikePodcastApi(payload: { _id: string }) {
  return axiosInstance.put(`${LIKE_UNLIKE_PODCAST}?_id=${payload._id}`);
}

export function getPlansApi() {
  return axiosInstance.get(GET_PLANS);
}

export function subscribePlanApi(productId: string) {
  return axiosInstance.get(`${SUBSCRIBE_PLAN}/${productId}`);
}

export function addFreeCourse(_id: string) {
  return axiosInstance.get(`${ADD_FREE_COURSE}?_id=${_id}`);
}

export function connectStripe() {
  return axiosInstance.get(CONNECT_STRIPE);
}