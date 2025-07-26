"use client";
import { useState } from "react";
import Link from "next/link";

import COURSES from "../common/common";
import CourseCard from "../card/CourseCard";

export default function CourseSection() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedRating, setSelectedRating] = useState("4.5 and above");
  const [selectedPricing, setSelectedPricing] = useState("All");

  return (
    <div className="pt-6 md:py-12 dark:bg-gray-900">
      <div className="grid grid-cols-1 md:grid-cols-[25%_75%] lg:grid-cols-[20%_80%] xl:grid-cols-[15%_85%]">
        <aside className="sm:mt-16 space-y-6">
          <div>
            <h3 className="text-sm font-semibold text-[#696E6A] mb-3">
              Courses Category
            </h3>
            <ul className="space-y-1 text-sm text-textGray dark:text-gray-300 border-l border-borderLeftcolor dark:border-gray-700 px-2">
              {["All", "Academics", "Finance"].map((category) => (
                <li
                  key={category}
                  className={`cursor-pointer hover:underline ${
                    selectedCategory === category
                      ? "text-[#0F431F] font-bold"
                      : ""
                  }`}
                  onClick={() => setSelectedCategory(category)}
                >
                  {category}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-[#696E6A] mb-3">
              Ratings
            </h3>
            <ul className="space-y-1 text-sm text-textGray dark:text-gray-300 border-l border-borderLeftcolor dark:border-gray-700 px-2">
              {["4.5 and above", "4.0 and above", "3.5 and above"].map(
                (rating) => (
                  <li
                    key={rating}
                    className={`cursor-pointer hover:underline ${
                      selectedRating === rating
                        ? "text-[#0F431F] font-bold"
                        : ""
                    }`}
                    onClick={() => setSelectedRating(rating)}
                  >
                    {rating}
                  </li>
                )
              )}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-[#696E6A] mb-3">
              Pricing
            </h3>
            <ul className="space-y-1 text-sm text-textGray dark:text-gray-300 border-l border-borderLeftcolor dark:border-gray-700 px-2">
              {["All", "Paid", "Free"].map((price) => (
                <li
                  key={price}
                  className={`cursor-pointer hover:underline ${
                    selectedPricing === price ? "text-[#0F431F] font-bold" : ""
                  }`}
                  onClick={() => setSelectedPricing(price)}
                >
                  {price}
                </li>
              ))}
            </ul>
          </div>
        </aside>

        <div className="mt-12 md:mt-0 space-y-16">
          {/* Top Rated Courses */}
          <div>
            <div className="flex items-center justify-between flex-wrap gap-2 mb-6">
              <h2 className="text-2xl md:text-4xl font-medium">
                Top Rated Courses
              </h2>
              <Link
                href="#"
                className="text-green-700 dark:text-green-400 font-medium hover:underline text-sm sm:text-base"
              >
                See all
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              {COURSES?.map((course: any) => (
                <CourseCard key={course.id} course={course} />
              ))}
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between flex-wrap gap-2 mb-6">
              <h2 className="text-2xl md:text-4xl font-medium">
                Finance Courses
              </h2>
              <Link
                href="#"
                className="text-green-700 dark:text-green-400 font-medium hover:underline text-sm sm:text-base"
              >
                See all
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              {COURSES?.map((course: any) => (
                <CourseCard key={course.id} course={course} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
