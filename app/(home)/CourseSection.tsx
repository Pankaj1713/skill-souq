"use client";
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

const courses = [
  {
    id: 1,
    image: "/heroSection/heroImage.png",
    title: "Artificial Intelligence in Project Management",
    author: "Daniel Bourke",
    price: "Rs 2,685",
    rating: 4.7,
    reviews: 50,
    views: 100,
  },
  {
    id: 2,
    image: "/heroSection/heroImage.png",
    title: "100 Days of Code: Complete Python..",
    author: "Johnason Doe",
    price: "Rs 2,685",
    rating: 4.7,
    reviews: 50,
    views: 100,
  },
  {
    id: 3,
    image: "/heroSection/heroImage.png",
    title: "100 Days of Code: CompleteProgram...",
    author: "Johnason Doe",
    price: "Rs 2,685",
    rating: 4.7,
    reviews: 50,
    views: 100,
  },
  {
    id: 4,
    image: "/heroSection/heroImage.png",
    title: "100 Days of Code: CompleteProgram...",
    author: "Johnason Doe",
    price: "Rs 2,685",
    rating: 4.7,
    reviews: 50,
    views: 100,
  },
];

export default function CourseSection() {
  const [activeCategory, setActiveCategory] = useState("Featured");

  return (
    <div className="p-6 md:p-12 bg-backgroundColor min-h-screen dark:bg-gray-900">
      {/* Heading */}
      <h2 className="text-3xl md:text-4xl font-semibold text-gray-900 text-center md:text-left mb-6">
        Choose From A Range Of Courses <br className="hidden md:block" />
        Available To Inspire You
      </h2>

      {/* Tabs */}
      <div className="flex flex-wrap justify-center gap-3 mb-8">
        {categories.map((cat) => (
          <button
            key={cat}
            className={`px-4 py-2 rounded-full border ${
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

      {/* Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 ">
        {courses.map((course) => (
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
              <p className="text-primary font-semibold">{course.price}</p>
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
