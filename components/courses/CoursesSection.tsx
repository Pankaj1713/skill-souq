"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import useTranslation from "@/hooks/useTranslation";

import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";
import CardLoader from "../loader/CardLoader";
import { getCourses } from "@/api/user/ApiService";
import emptyImage from "@/app/assets/images/empty.svg";
import CourseCardPage from "../card/CourseCardPage";
import CardLoaderpage from "../loader/CardLoaderPage";

export default function CourseSectionDetail({
  data,
  totalCount,
  pageNumber,
  category,
  callApi,
}: any) {
  const { t } = useTranslation();
  const router = useRouter();
  const [call, setCall] = useState(callApi);
  const [courseData, setCourseData] = useState(data);
  const [loading, setLoading] = useState(false);
  const [categoryId, setCategoryId] = useState("");
  const [totalCountValue, setTotalCountValue] = useState(totalCount);
  const [currentPage, setCurrentPage] = useState(pageNumber);
  const [totalPages, setTotalPages] = useState(Math.ceil(totalCount / 12));
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedRating, setSelectedRating] = useState("All");
  const [selectedPricing, setSelectedPricing] = useState("All");

  const handlePageChange = (page: number) => {
    if (!call) {
      router.push(`/courses?page=${page}`);
    } else {
      setCurrentPage(page);
    }
  };

  const coursesHandler = async () => {
    try {
      setLoading(true);
      const response = await getCourses({
        page: currentPage,
        category: categoryId,
      });
      setCourseData(response.data.data);
      setTotalCountValue(response.data.totalRecords);
      setTotalPages(Math.ceil(response.data.totalRecords / 12));
      setLoading(false);
    } catch (error) {
      console.log(error);
      setLoading(false);
    }
  };

  useEffect(() => {
    setCurrentPage(pageNumber);
  }, [pageNumber]);

  useEffect(() => {
    setCourseData(data);
    setTotalCountValue(totalCount);
    setTotalPages(Math.ceil(totalCount / 12));
  }, [data]);

  useEffect(() => {
    if (
      selectedCategory == "All" &&
      selectedRating == "All" &&
      selectedPricing == "All" &&
      !call
    ) {
      return;
    } else {
      setCall(true);
      coursesHandler();
    }
  }, [selectedCategory, selectedRating, selectedPricing, currentPage]);

  return (
    <div className="py-6 md:py-12 dark:bg-gray-900">
      <div className="flex flex-col  md:flex-row gap-10">
          <aside className="space-y-6">
          <div>
            <h3 className="text-xl font-semibold mb-4 text-[#696E6A] dark:text-white">
              {t('UPDATE.COURSES_SECTION.COURSES_CATEGORY')}
            </h3>
            <ul className="space-y-2 text-lg text-[#696E6A] dark:text-gray-300 border-s border-[#DCE3DD] dark:border-gray-700 px-2">
              {[
                {
                  _id: "",
                  name: t('UPDATE.COURSES_SECTION.ALL'),
                  logo: "",
                  isDeleted: false,
                  order: 0,
                  __v: 0,
                  createdAt: "",
                  updatedAt: "",
                },
                ...category,
              ].map((category) => (
                <li
                  key={category.name}
                  className={`cursor-pointer hover:underline ${
                    selectedCategory === category.name
                      ? "text-primary font-bold"
                      : ""
                  }`}
                  onClick={() => {
                    setSelectedCategory(category.name);
                    setCategoryId(category._id);
                    setCurrentPage(1);
                  }}
                >
                  {category.name}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xl font-semibold mb-4 text-[#696E6A] dark:text-white">
              {t('UPDATE.COURSES_SECTION.RATINGS')}
            </h3>
            <ul className="space-y-2 text-lg text-[#696E6A] dark:text-gray-300 border-s border-[#DCE3DD] dark:border-gray-700 px-2">
              {["All", "4.5 and above", "4.0 and above", "3.5 and above"].map(
                (rating) => (
                  <li
                    key={rating}
                    className={`cursor-pointer hover:underline ${
                      selectedRating === rating ? "text-primary font-bold" : ""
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
            <h3 className="text-xl font-semibold mb-4 text-[#696E6A] dark:text-white">
              {t('UPDATE.COURSES_SECTION.PRICING')}
            </h3>
            <ul className="space-y-2 text-lg text-[#696E6A] dark:text-gray-300 border-s border-[#DCE3DD] dark:border-gray-700 px-2">
              {[t('UPDATE.COURSES_SECTION.ALL'), t('UPDATE.COURSES_SECTION.PAID'), t('UPDATE.COURSES_SECTION.FREE')].map((price) => (
                <li
                  key={price}
                  className={`cursor-pointer hover:underline ${
                    selectedPricing === price ? "text-primary font-bold" : ""
                  }`}
                  onClick={() => setSelectedPricing(price)}
                >
                  {price}
                </li>
              ))}
            </ul>
          </div>
        </aside>

        <div className="flex-1">
          {/* Top Rated Courses */}
          {courseData?.length > 0 && (
            <div>
              <div className="flex items-center justify-between flex-wrap gap-2 mb-6">
                <h2 className="capitalize text-2xl md:text-4xl font-medium">
                  {selectedCategory} {t('UPDATE.COURSES_SECTION.COURSES')} ({totalCountValue})
                </h2>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {loading
                  ? [1, 2, 3, 4, 5, 6, 7, 8, 9].map((course) => (
                      <CardLoaderpage key={course} />
                    ))
                  : courseData?.map((course: any) => (
                      <CourseCardPage
                        key={course._id}
                        course={course}
                        link={`/course/${course.slug}`}
                      />
                    ))}
              </div>
            </div>
          )}

          {!loading && courseData?.length === 0 && (
            <div className="w-full flex flex-col justify-center items-center gap-8 mt-8 h-[40vh] mx-auto ">
              <Image src={emptyImage} alt="empty" width={164} height={160} />
              <h1 className="capitalize mx-auto text-3xl font-bold text-secondary">
                {t('UPDATE.COURSES_SECTION.NO_DATA_FOUND')}
              </h1>
            </div>
          )}

          {courseData?.length > 0 && (
            <Pagination className="w-full">
              <PaginationContent className="w-full flex justify-between items-center my-4">
                <PaginationItem className="border border-[#E5E5E5] rounded-lg">
                  <button
                    onClick={() => handlePageChange(+currentPage - 1)}
                    disabled={currentPage <= 1}
                  >
                    <PaginationPrevious className="px-3" />
                  </button>
                </PaginationItem>

                <div className="flex gap-2">
                  {[...Array(totalPages)]?.map((_, i) => {
                    const pageNum = i + 1;
                    return (
                      <PaginationItem key={pageNum}>
                        <button onClick={() => handlePageChange(pageNum - 0)}>
                          <PaginationLink
                            isActive={pageNum == currentPage}
                            className={`border border-primary hover:bg-[#547f4d] hover:text-white rounded-lg text-primary ${
                              pageNum == currentPage
                                ? "bg-primary text-white"
                                : ""
                            }`}
                          >
                            {pageNum}
                          </PaginationLink>
                        </button>
                      </PaginationItem>
                    );
                  })}
                </div>

                <PaginationItem className="border border-[#E5E5E5] rounded-lg">
                  <button
                    onClick={() => handlePageChange(+currentPage + 1)}
                    disabled={currentPage >= totalPages}
                  >
                    <PaginationNext className="px-3" />
                  </button>
                </PaginationItem>
              </PaginationContent>
            </Pagination>
          )}
        </div>
      </div>
    </div>
  );
}
