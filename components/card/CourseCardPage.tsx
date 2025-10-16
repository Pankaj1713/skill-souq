"use client";

import React from "react";
import Link from "next/link";
import { FaStar } from "react-icons/fa";
import { FaEye } from "react-icons/fa6";
import useTranslation from "@/hooks/useTranslation";

import { Button } from "../ui/button";

interface CourseCardProps {
  course: any;
  link: string;
}

const CourseCardPage = ({ course, link }: CourseCardProps) => {
    const { t } = useTranslation();

  return (
    <Link
      href={link}
      className="bg-white rounded-xl overflow-hidden shadow-sm border dark:bg-gray-900 snap-start shrink-0"
    >
      <img
        src={course?.courseImages?.[0]}
        alt={course?.title}
        className="w-full h-48 md:h-60 object-cover"
      />
      <div className="p-4">
        <h3 className="font-semibold text-lg ">{course?.title}</h3>
        <p className="text-textGray text-sm">{course?.instructor?.name}</p>
        <p className="text-primary text-lg font-semibold !mt-2">
          {course?.price > 0 ? course?.currency + " " + course?.price : "Free"}
        </p>
        <div className="flex justify-between">
          <div className="flex items-center text-sm text-gray-700 gap-1">
            <FaStar className="text-primary" />
            {course?.avgRating} {t('UPDATE.COURSE_CARD_PAGE.RATING')} ({course?.reviews} {t('UPDATE.COURSE_CARD_PAGE.REVIEWS')})
          </div>
          <div className="flex items-center gap-1 text-sm mt-1 text-white">
            <Button>
              <FaEye />
              {course?.views}
            </Button>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default CourseCardPage;
