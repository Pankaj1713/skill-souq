"use client";

import React from "react";
import Link from "next/link";
import { FaStar } from "react-icons/fa";
import { FaEye } from "react-icons/fa6";

import { Button } from "../ui/button";

interface CourseCardProps {
  course: any;
  link: string;
  type: string;
}

const CourseCard = ({ course, link, type }: CourseCardProps) => {
  console.log("course", course);
  return (
    <Link
      href={link}
      className="bg-white rounded-xl overflow-hidden shadow-sm border dark:bg-gray-900 w-[260px] md:w-[375px] snap-start shrink-0"
      onClick={() => {
        if (type == "draft") {
          localStorage.setItem("course-id", course._id);
          // localStorage.removeItem("instructor-step-six");
          // localStorage.removeItem("instructor-step-five");
          // localStorage.removeItem("instructor-step-four");
          // localStorage.removeItem("instructor-step-three");
          // localStorage.removeItem("instructor-step-one");
        }
      }}
    >
      <img
        src={course?.courseImages?.[0]}
        alt={course?.title}
        className="w-full h-32 md:h-48 object-cover"
      />
      <div className="p-4">
        <h3 className="font-semibold text-lg capitalize">{course?.title}</h3>
        <p className="text-textGray text-sm capitalize">
          {course?.instructor?.name}
        </p>
        <p className="text-primary text-lg font-semibold !mt-2">
          {course?.price > 0 ? course?.currency + " " + course?.price : "Free"}
        </p>
        <div className="flex justify-between">
          <div className="flex items-center text-sm text-gray-700 gap-1">
            <FaStar className="text-primary" />
            {course?.avgRating} Rating ({course?.reviews} Reviews)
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

export default CourseCard;
