"use client";
import { useState } from "react";

import CourseCard from "../card/CourseCard";
import COURSES from "@/components/common/common";

const categories = [
  "Featured",
  "Information Technology",
  "Office Productivity",
  "Health and Fitness",
];

export default function CourseRangeSection() {
  const [activeCategory, setActiveCategory] = useState("Featured");

  return (
    <div className="py-6 md:py-12 bg-backgroundColor dark:bg-gray-900">
      <div className="container mx-auto px-4 md:px-6 xl:px-0">
      {/* Heading */}
      <h2 className="text-3xl md:text-4xl font-semibold text-gray-900 text-center md:text-left mb-6">
        Choose From A Range Of Courses <br className="hidden md:block" />
        Available To Inspire You
      </h2>

      {/* Tabs */}
      <div className="overflow-x-auto">
        <div className="flex md:flex-wrap flex-nowrap gap-3 mb-8 px-2 w-max md:w-full">
          {categories.map((cat) => (
            <button
              key={cat}
              className={`whitespace-nowrap px-4 py-2 rounded-full border shrink-0 ${
                activeCategory === cat
                  ? "bg-green-900 text-white"
                  : "bg-white text-gray-800 dark:bg-gray-900 dark:text-white"
              }`}
              onClick={() => setActiveCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 ">
        {COURSES.map((course) => (
          <CourseCard key={course.id} course={course} link="/instructor/course/1" />
        ))}
      </div>
      </div>
    </div>
  );
}
