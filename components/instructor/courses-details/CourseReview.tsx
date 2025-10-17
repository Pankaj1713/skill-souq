"use client";

import React, { useState, useEffect } from 'react'
import Image from 'next/image';
import useTranslation from "@/hooks/useTranslation";
import { getCourseReviews } from "@/api/user/ApiService";

import greenStar from "../../../public/green-star.svg"
import grayStar from "../../../public/gray-star.svg";
import filterIcon from "../../../public/fitler-icon.svg"
import educatorThumb from "../../../public/educator-thumb-img.png"

interface Review {
  _id: string;
  courseId: {
    _id: string;
    title: string;
    description: string;
    courseImages: string[];
    avgRating: number;
  };
  instructorId: {
    _id: string;
    name: string;
    image: string;
    bio: string;
  };
  userId: {
    _id: string;
    name: string;
    image: string;
    bio: string;
  };
  rating: number;
  comment: string;
  avgRating: number;
  createdAt: string;
  updatedAt: string;
  __v: number;
}

interface ReviewsResponse {
  data: Review[];
}

const CourseReview = ({ courseDetails }: any) => {
    const { t } = useTranslation();
    const [reviews, setReviews] = useState<Review[]>([]);
    const [loading, setLoading] = useState(true);
    const [averageRating, setAverageRating] = useState(0);

    useEffect(() => {
        const fetchReviews = async () => {
            if (courseDetails?._id) {
                try {
                    setLoading(true);
                    const response = await getCourseReviews(courseDetails._id);
                    const reviewsData: ReviewsResponse = response.data;
                    setReviews(reviewsData.data || []);
                    
                    // Calculate average rating
                    if (reviewsData.data && reviewsData.data.length > 0) {
                        const totalRating = reviewsData.data.reduce((sum, review) => sum + review.rating, 0);
                        const avgRating = totalRating / reviewsData.data.length;
                        setAverageRating(avgRating);
                    }
                } catch (error) {
                    console.error('Error fetching reviews:', error);
                } finally {
                    setLoading(false);
                }
            }
        };

        fetchReviews();
    }, [courseDetails?._id]);

  const renderStars = (rating: number, size: string = "w-[28px]") => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;
    
    for (let i = 0; i < 5; i++) {
      if (i < fullStars) {
        stars.push(
          <i key={i}>
            <Image className={size} src={greenStar} alt="Green Star" />
          </i>
        );
      } else if (i === fullStars && hasHalfStar) {
        stars.push(
          <i key={i}>
            <Image className={size} src={greenStar} alt="Half Star" />
          </i>
        );
      } else {
        stars.push(
          <i key={i}>
            <Image className={size} src={grayStar} alt="Gray Star" />
          </i>
        );
      }
    }
    return stars;
  };

  if (loading) {
    return (
      <div>
        <h4 className="text-2xl text-[#111111] font-medium font-pepi mb-5">{t('UPDATE.COURSE_REVIEW.HEADING')}</h4>
        <div className="border border-[#0F431F] flex justify-center rounded-[12px] p-5">
          <div className="text-center">
            <p className="text-[#696E6A]">Loading reviews...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div>
      <h4 className="text-2xl text-[#111111] font-medium font-pepi mb-5">{t('UPDATE.COURSE_REVIEW.HEADING')}</h4>
      <div className="border border-[#0F431F] flex justify-center rounded-[12px] p-5">

        <div className="flex items-center">
          <div>
            <div className="flex gap-2 items-center">
              <h5 className="text-[32px] text-[#111111] font-bold">{averageRating.toFixed(1)}</h5>
              <i>
                <Image className="w-[28px]" src={greenStar} alt="Green Star" />
              </i>
            </div>
            <p className="max-w-[105px] mt-3 text-[#696E6A] font-medium text-base text-center">
              {reviews.length} {reviews.length === 1 ? 'Rating' : 'Ratings'} & {reviews.length} {reviews.length === 1 ? 'Review' : 'Reviews'}
            </p>
          </div>
          <div className="border-l border-l-[#E5E5E5] pl-7 ml-8 gap-1">
            {[5, 4, 3, 2, 1].map((rating) => {
              const count = reviews.filter(review => review.rating === rating).length;
              return (
                <div key={rating} className="flex items-center gap-1">
                  <strong className="text-base text-[#111111] font-bold pr-1">{rating}</strong>
                  {renderStars(rating, "w-[16px]")}
                  <span className="text-base text-[#696E6A] pl-2">{count}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div className="flex justify-between items-center mt-8 mb-6">
        <h4 className="text-2xl text-[#111111] font-medium font-pepi">{t('UPDATE.COURSE_REVIEW.REVIEWS')}</h4>
        {/* <div className="flex items-center gap-6">
          <div>
            <select className="text-sm text-[#111111]">
              <option>{t('UPDATE.COURSE_REVIEW.SORT_BY')}</option>
              <option>{t('UPDATE.COURSE_REVIEW.NEW')}</option>
              <option>{t('UPDATE.COURSE_REVIEW.OLD')}</option>
            </select>
          </div>
          <div>
            <a className="text-sm text-[#0F431F] font-bold rounded-[5px] gap-2 border border-[#0F431F] py-[14px] px-[20px] min-w-[120px] inline-flex items-center duration-300 transition-colors hover:border-[#000000] hover:text-[#000000]" href="javascript://">
              <i><Image src={filterIcon} alt="Filter Icon" /></i><span>{t('UPDATE.COURSE_REVIEW.FILTER')}</span>
            </a>
          </div>
        </div> */}
      </div>

      {reviews.length === 0 ? (
        <div className="border border-[#D6DCD8] rounded-[12px] p-5">
          <p className="text-lg text-[#111111] font-medium text-center">
            {t('UPDATE.COURSE_REVIEW.NO_REVIEWS') || 'No reviews yet'}
          </p>
        </div>
      ) : (
        reviews.map((review) => (
          <div key={review._id} className="border border-[#D6DCD8] rounded-[12px] p-5 mb-3">
            <p className="text-lg text-[#111111] font-medium">{review.comment}</p>

            <div className="flex items-center gap-3 mt-4">
              <div>
                <img 
                  className="w-[40px] h-[40px] rounded-full" 
                  src={review.userId.image || educatorThumb.src} 
                  alt="User Avatar" 
                  width={40}
                  height={40}
                />
              </div>
              <div>
                <h6 className="text-sm text-[#111111]">{review.userId.name}</h6>
                <div className="flex items-center gap-1 mt-1">
                  {renderStars(review.rating, "w-[16px]")}
                </div>
                <p className="text-xs text-[#696E6A] mt-1">
                  {new Date(review.createdAt).toLocaleDateString()}
                </p>
              </div>
            </div>
          </div>
        ))
      )}

    </div>
  )
}

export default CourseReview