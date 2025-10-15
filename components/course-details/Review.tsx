"use client";

import Image from "next/image";
import React, { useEffect, useState } from "react";
import useTranslation from "@/hooks/useTranslation";

import ReviewImage from "../../app/assets/images/login-image.svg";
import { getInstructorReviews } from "@/api/user/ApiService";

const Review = ({ data, totalsReviews }: any) => {
    const { t } = useTranslation();

  const [instuctorReviewData, setInstuctorReviewData] = useState<any>({});

  const instructorHandler = async () => {
    try {
      const response = await getInstructorReviews(data?.instructor?._id);
      setInstuctorReviewData(response.data.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    instructorHandler();
  }, []);

  return (
    <section>
      <h2 className="capitalize text-2xl font-semibold text-secondary mb-3">Review</h2>
      <p className="text-sm text-paragraph mb-6">
        {totalsReviews} {t('UPDATE.COURSE_DETAILS_REVIEW.RATINGS_IN_TOTAL')}
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {instuctorReviewData.length === 0 ? (
          <div>{t('UPDATE.COURSE_DETAILS_REVIEW.NO_REVIEWS_FOUND')}</div>
        ) : (
          [1, 2, 3, 4].map((item) => (
            <div
              key={item}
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
                  {item === 1 &&
                    "SkillSouq completely changed the way I approach learning. The courses are super engaging, easy to follow, and actually fun! Within weeks, Highly recommend it to anyone looking to level up"}
                  {item === 2 &&
                    "I was nervous about switching careers, but SkillSouq made it feel doable. The courses were structured, supportive, and real-world focused."}
                  {item === 3 &&
                    "The content on SkillSouq is next-level. I took a data analytics course to stay competitive in my field, and it paid off immediately—my manager noticed the difference!"}
                  {item === 4 &&
                    "SkillSouq completely changed the way I approach learning. The courses are super engaging, easy to follow, and actually fun! Highly recommend."}
                </p>
              </div>
              <div className="flex gap-2 items-center mt-8">
                <Image
                  src={ReviewImage}
                  alt="Smile Decoration"
                  className="w-12 h-12 object-cover rounded-full"
                />
                <p className="font-semibold text-[#1D1E1C]">
                  {t('UPDATE.COURSE_DETAILS_REVIEW.SARA_GRAPTEK')}
                </p>
              </div>
            </div>
          ))
        )}
      </div>
    </section>
  );
};

export default Review;
