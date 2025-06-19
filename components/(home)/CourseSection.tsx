"use client";
import COURSES from "@/components/common/common";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { FaStar } from "react-icons/fa";
import { FaEye } from "react-icons/fa6";

const categories = [
  "Featured",
  "Information Technology",
  "Office Productivity",
  "Health and Fitness",
];

export default function CourseSection() {
  const [activeCategory, setActiveCategory] = useState("Featured");

  return (
    <div className="p-6 md:p-12 bg-backgroundColor dark:bg-gray-900">
      {/* Heading */}
      <h2 className="font-pepi text-3xl md:text-4xl font-medium text-gray-900 text-center md:text-left mb-6">
        Choose From A Range Of Courses <br className="hidden md:block" />
        Available To Inspire You
      </h2>

      {/* Tabs */}
      <div className="overflow-x-auto">
        <div className="flex md:flex-wrap flex-nowrap gap-3 mb-8 px-2 w-max md:w-full">
          {categories.map((cat) => (
            <button
              key={cat}
              className={`text-sm font-bold whitespace-nowrap px-4 py-2 rounded-full border shrink-0 ${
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
          <div
            key={course.id}
            className="bg-white rounded-xl overflow-hidden shadow-sm border dark:bg-gray-900"
          >
            <img
              src={course.image}
              alt={course.title}
              className="w-full h-48 object-cover"
            />
            <div className="p-4 space-y-1">
              <h3 className="font-semibold text-lg ">{course.title}</h3>
              <p className="text-textGray text-sm">{course.author}</p>
              <p className="text-primary text-lg font-semibold">
                {course.price}
              </p>
              <div className="flex justify-between">
                <div className="flex items-center text-sm text-gray-700 gap-1">
                  <FaStar className="text-primary" />
                  {course.rating} Rating ({course.reviews} Reviews)
                </div>
                <div className="flex items-center gap-1 text-sm mt-1 text-white">
                  <Button>
                    <FaEye />
                    {course.views}
                  </Button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
