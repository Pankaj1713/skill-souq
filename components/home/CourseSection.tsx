"use client";

import { useEffect, useState } from "react";

import COURSES from "@/components/common/common";
import CourseCard from "../card/CourseCard";
import { getCategory, getCategoryById } from "@/api/user/ApiService";
import CardLoader from "../loader/CardLoader";

export default function CourseSection() {
  const [categoryLoading, setCategoryLoading] = useState(true);
  const [categoryDataLoading, setCategoryDataLoading] = useState(true);
  const [categories, setCategories] = useState([]);
  const [categoryData, setCategoryData] = useState([]);
  const [categoryId, setCategoryId] = useState("");
  const [activeCategory, setActiveCategory] = useState("");

  const categoryHandler = async () => {
    setCategoryLoading(true);
    setCategoryDataLoading(true);
    try {
      const response = await getCategory();
      console.log(response.data.data);
      setCategories(response.data.data);
      handleCategoryClick(response.data.data[0]._id);
      setActiveCategory(response.data.data[0].name);
      setCategoryLoading(false);
    } catch (error) {
      console.log(error);
      setCategoryLoading(false);
    }
  };

  const handleCategoryClick = async (id: string) => {
    setCategoryDataLoading(true);
    try {
      const response = await getCategoryById(id);
      console.log(response.data.data);
      setCategoryData(response.data.data);
      setCategoryDataLoading(false);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    categoryHandler();
  }, []);

  return (
    <div className="p-4 md:p-12 bg-backgroundColor dark:bg-gray-900">
      <div className="container mx-auto px-4 md:px-6 xl:px-0">
        {/* Heading */}
        <h2 className="font-pepi text-xl md:text-4xl font-medium text-gray-900 text-center md:text-left mb-6">
          Choose From A Range Of Courses <br className="hidden md:block" />
          Available To Inspire You
        </h2>

        {/* Tabs */}
        <div className="overflow-x-auto">
          <div className="flex md:flex-wrap flex-nowrap gap-3 mb-8 px-2 w-max md:w-full">
            {categories.map((cat: any) => (
              <button
                key={cat._id}
                className={`text-sm font-bold whitespace-nowrap px-4 py-2 rounded-full border shrink-0 ${
                  activeCategory === cat.name
                    ? "bg-green-900 text-white"
                    : "bg-white text-gray-800 dark:bg-gray-900 dark:text-white"
                }`}
                onClick={() => {
                  setActiveCategory(cat.name);
                  handleCategoryClick(cat._id);
                }}
              >
                {cat.name}
              </button>
            ))}
          </div>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 ">
          {categoryDataLoading
            ? [1, 2, 3, 4].map((course) => <CardLoader key={course} />)
            : categoryData.map((course: any) => (
                <CourseCard
                  course={course}
                  key={course._id}
                  link={`/course/${course._id}`}
                />
              ))}
        </div>
      </div>
    </div>
  );
}
