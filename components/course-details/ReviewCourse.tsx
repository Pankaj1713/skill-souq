"use client";

import React, { useEffect, useState } from "react";
import useTranslation from "@/hooks/useTranslation";

import ReviewImage from "../../app/assets/images/login-image.svg";
import { getCourseReviews } from "@/api/user/ApiService";

const ReviewCourse = ({ data, totalsReviews }: any) => {
    const { t } = useTranslation();
    const [reviews, setReviews] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchReviews = async () => {
            try {
                setLoading(true);
                const response = await getCourseReviews(data._id);
                setReviews(response.data?.data || []);
            } catch (error) {
                console.error('Error fetching course reviews:', error);
                setReviews([]);
            } finally {
                setLoading(false);
            }
        };

        if (data._id) {
            fetchReviews();
        }
    }, [data._id]);

  return (
    <section>
      <h2 className="capitalize text-2xl font-semibold text-secondary mb-3">Review</h2>
      <p className="text-sm text-paragraph mb-6">
        {totalsReviews} {t('UPDATE.COURSE_DETAILS_REVIEW.RATINGS_IN_TOTAL')}
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {loading ? (
          <div className="col-span-full text-center py-8">
            <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
            <p className="mt-2 text-sm text-gray-600">Loading reviews...</p>
          </div>
        ) : reviews.length === 0 ? (
          <div className="col-span-full text-center py-8 text-gray-500">
            {t('UPDATE.COURSE_DETAILS_REVIEW.NO_REVIEWS_FOUND')}
          </div>
        ) : (
          reviews.map((review: any, index: number) => (
            <div
              key={review._id || index}
              className="bg-white border border-gray-200 rounded-lg p-4 text-sm text-gray-700 flex flex-col justify-between items-start"
            >
              <div className="">
                <span>
                  <svg
                    width="57"
                    height="50"
                    viewBox="0 0 57 50"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M0.546471 49.5581V21.9107C0.546471 15.6714 2.66439 10.8346 6.90022 7.40012C11.1361 3.90842 17.175 1.76188 25.017 0.96051V14.4408C20.4377 15.0704 16.9174 16.2438 14.456 17.9611C11.9947 19.6783 10.3633 22.0824 9.56193 25.1734H25.017V49.5581H0.546471ZM31.9718 49.5581V21.9107C31.9718 15.6714 34.0897 10.8346 38.3255 7.40012C42.5614 3.90842 48.6003 1.76188 56.4423 0.96051V14.4408C51.863 15.0704 48.3427 16.2438 45.8813 17.9611C43.42 19.6783 41.7886 22.0824 40.9872 25.1734H56.4423V49.5581H31.9718Z"
                      fill="#D3F98B"
                    />
                  </svg>
                </span>
                <p className="my-4">
                  {review.comment || review.review || "No review text available"}
                </p>
              </div>
              <div className="flex gap-2 items-center mt-8">
                <img
                  src={review.userId?.image || ReviewImage}
                  alt="User Profile"
                  className="w-12 h-12 object-cover rounded-full"
                />
                <p className="font-semibold text-[#1D1E1C]">
                  {review.userId?.name || review.name || "Anonymous User"}
                </p>
              </div>
            </div>
          ))
        )}
      </div>
    </section>
  );
};

export default ReviewCourse;
