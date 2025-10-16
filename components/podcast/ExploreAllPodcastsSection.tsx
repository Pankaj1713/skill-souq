"use client";
import { useEffect, useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { Filter, X, Search } from "lucide-react";

import PodcastCard from "../card/PodcastCard";
import { getPodcasts } from "@/api/user/ApiService";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";
import CardLoader from "../loader/CardLoader";
import emptyImage from "@/app/assets/images/empty.svg";
import PodcastCardPage from "../card/PodcastCardPage";
import CardLoaderpage from "../loader/CardLoaderPage";
import useTranslation from "@/hooks/useTranslation";


export default function ExploreAllPodcastsSection({
  data,
  totalCount,
  pageNumber,
  category,
  callApi,
}: any) {
  const router = useRouter();
    const { t } = useTranslation();

  const [call, setCall] = useState(callApi);
  const [courseData, setCourseData] = useState(data);
  const [loading, setLoading] = useState(false);
  const [categoryId, setCategoryId] = useState("");
  const [totalCountValue, setTotalCountValue] = useState(totalCount);
  const [currentPage, setCurrentPage] = useState(pageNumber);
  const [totalPages, setTotalPages] = useState(Math.ceil(totalCount / 12));
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedDuration, setSelectedDuration] = useState("All");
  const [selectedType, setSelectedType] = useState("All");
  const [isFilterDrawerOpen, setIsFilterDrawerOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [debouncedSearchQuery, setDebouncedSearchQuery] = useState("");

  const handleResetFilters = () => {
    setSelectedCategory("All");
    setSelectedDuration("All");
    setSelectedType("All");
    setCategoryId("");
    setCurrentPage(1);
    setSearchQuery("");
    setDebouncedSearchQuery("");
  };

  // Debounce effect for search
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearchQuery(searchQuery);
    }, 500);

    return () => clearTimeout(timer);
  }, [searchQuery]);

  const handlePageChange = (page: number) => {
    if (!call) {
      router.push(`/podcasts?page=${page}`);
    } else {
      setCurrentPage(page);
    }
  };

  const coursesHandler = async () => {
    try {
      setLoading(true);
      const params: any = {
        page: currentPage,
        category: categoryId,
      };

      // Add duration filter if not "All"
      if (selectedDuration !== "All") {
        params.duration = selectedDuration;
      }

      // Add type filter if not "All"
      if (selectedType !== "All") {
        params.type = selectedType;
      }

      // Add search query if not empty
      if (debouncedSearchQuery.trim()) {
        params.search = debouncedSearchQuery.trim();
      }

      const response = await getPodcasts(params);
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
      selectedDuration == "All" &&
      selectedType == "All" &&
      !debouncedSearchQuery.trim() &&
      !call
    ) {
      return;
    } else {
      setCall(true);
      coursesHandler();
    }
  }, [selectedCategory, selectedDuration, selectedType, debouncedSearchQuery, currentPage]);

  return (
   <div className="py-6 md:py-12 dark:bg-gray-900">
      {/* Mobile Search and Filter */}
      <div className="md:hidden mb-4">
        <div className="flex gap-3">
          {/* Search Input */}
          <div className="flex-1 relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search size={20} className="text-[#000000]" />
            </div>
            <input
              type="text"
              placeholder="Search podcasts..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-3 dark:border-gray-600 rounded-lg dark:bg-gray-800 text-[#696E6A] dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent  bg-[#F7F6F4]"
            />
          </div>
          
          {/* Filter Button */}
          <button
            onClick={() => setIsFilterDrawerOpen(true)}
            className="flex items-center gap-2 px-4 py-2 bg-white text-primary rounded-lg hover:bg-primary/90 transition-colors border border-primary"
          >
            <svg
              width="19"
              height="19"
              viewBox="0 0 19 19"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M3.95833 5.54159C3.95833 4.88574 4.48999 4.35409 5.14583 4.35409C5.80167 4.35409 6.33333 4.88574 6.33333 5.54159C6.33333 6.19743 5.80167 6.72908 5.14583 6.72908C4.48999 6.72908 3.95833 6.19743 3.95833 5.54159ZM5.14583 2.77075C3.61554 2.77075 2.375 4.01129 2.375 5.54159C2.375 7.07188 3.61554 8.31242 5.14583 8.31242C6.67613 8.31242 7.91667 7.07188 7.91667 5.54159C7.91667 4.01129 6.67613 2.77075 5.14583 2.77075ZM9.5 6.33325H15.8333V4.74992H9.5V6.33325ZM12.6667 13.4583C12.6667 12.8024 13.1983 12.2708 13.8542 12.2708C14.51 12.2708 15.0417 12.8024 15.0417 13.4583C15.0417 14.1141 14.51 14.6458 13.8542 14.6458C13.1983 14.6458 12.6667 14.1141 12.6667 13.4583ZM13.8542 10.6874C12.3239 10.6874 11.0833 11.928 11.0833 13.4583C11.0833 14.9885 12.3239 16.2291 13.8542 16.2291C15.3845 16.2291 16.625 14.9885 16.625 13.4583C16.625 11.928 15.3845 10.6874 13.8542 10.6874ZM3.16667 12.6666V14.2499H9.5V12.6666H3.16667Z"
                fill="#0F431F"
              />
            </svg>
            <span>Filters</span>
          </button>
        </div>
      </div>

      <div className="flex flex-col md:flex-row gap-10">
        {/* Desktop Sidebar - Hidden on mobile */}
        <aside className="hidden md:block space-y-6">
          <div>
            <h3 className="text-xl font-semibold mb-4 text-[#696E6A] dark:text-white">
              {t('UPDATE.EXPLORE_ALL_PODCASTS_SECTION.TITLE')}
            </h3>
            <ul className="space-y-2 text-lg text-[#696E6A] dark:text-gray-300 border-s border-[#DCE3DD] dark:border-gray-700 px-2">
              {[
                {
                  _id: "",
                  name: "All",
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
              Ratings
            </h3>
            <ul className="space-y-2 text-lg text-[#696E6A] dark:text-gray-300 border-s border-[#DCE3DD] dark:border-gray-700 px-2">
              {[
                { value: "All", label: "All" },
                { value: "lt30", label: "Less than 30 min" },
                { value: "lt1hr", label: "Less than 1 hour" },
                { value: "gt1hr", label: "More than 1 hour" }
              ].map((duration) => (
                <li
                  key={duration.value}
                  className={`cursor-pointer hover:underline ${
                    selectedDuration === duration.value ? "text-primary font-bold" : ""
                  }`}
                  onClick={() => setSelectedDuration(duration.value)}
                >
                  {duration.label}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xl font-semibold mb-4 text-[#696E6A] dark:text-white">
              Pricing
            </h3>
            <ul className="space-y-2 text-lg text-[#696E6A] dark:text-gray-300 border-s border-[#DCE3DD] dark:border-gray-700 px-2">
              {[
                { value: "All", label: "All" },
                { value: "audio", label: "Audio" },
                { value: "video", label: "Video" }
              ].map((type) => (
                <li
                  key={type.value}
                  className={`cursor-pointer hover:underline ${
                    selectedType === type.value ? "text-primary font-bold" : ""
                  }`}
                  onClick={() => setSelectedType(type.value)}
                >
                  {type.label}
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
                  {selectedCategory} {t('UPDATE.EXPLORE_ALL_PODCASTS_SECTION.PODCASTS')} ({totalCountValue})
                </h2>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {loading
                  ? [1, 2, 3, 4, 5, 6, 7, 8, 9].map((course) => (
                      <CardLoaderpage key={course} />
                    ))
                  : courseData?.map((podcast: any) => (
                      <PodcastCardPage key={podcast._id} podcast={podcast} link={`/podcast/${podcast.slug}`} />
                    ))}
              </div>
            </div>
          )}

          {!loading && courseData?.length === 0 && (
            <div className="w-full flex flex-col justify-center items-center gap-8 mt-8 h-[40vh] mx-auto ">
              <Image src={emptyImage} alt="empty" width={164} height={160} />
              <h1 className="capitalize mx-auto text-3xl font-bold text-secondary">
                {t('UPDATE.EXPLORE_ALL_PODCASTS_SECTION.NO_DATA_FOUND')}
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

      {/* Mobile Filter Drawer */}
      {isFilterDrawerOpen && (
        <div className="fixed inset-0 z-50 md:hidden">
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-black bg-opacity-50"
            onClick={() => setIsFilterDrawerOpen(false)}
          />

          {/* Drawer */}
          <div className="absolute bottom-0 left-0 right-0 bg-white dark:bg-gray-800 rounded-t-2xl max-h-[80vh] flex flex-col">
            {/* Header */}
            <div className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-700 flex-shrink-0">
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
                Filters
              </h2>
              <button
                onClick={() => setIsFilterDrawerOpen(false)}
                className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full transition-colors"
              >
                <X size={24} className="text-gray-600 dark:text-gray-300" />
              </button>
            </div>

            {/* Filter Content - Scrollable */}
            <div className="flex-1 overflow-y-auto p-4 space-y-6">
              {/* Category Filter */}
              <div>
                <h3 className="text-lg font-semibold mb-3 text-[#696E6A] dark:text-white">
                  Podcast Category
                </h3>
                <ul className="space-y-2 text-base text-[#696E6A] dark:text-gray-300">
                  {[
                    {
                      _id: "",
                      name: "All",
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
                      className={`cursor-pointer hover:underline p-2 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 ${
                        selectedCategory === category.name
                          ? "text-primary font-bold bg-primary/10"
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

              {/* Duration Filter */}
              <div>
                <h3 className="text-lg font-semibold mb-3 text-[#696E6A] dark:text-white">
                  Duration
                </h3>
                <ul className="space-y-2 text-base text-[#696E6A] dark:text-gray-300">
                  {[
                    { value: "All", label: "All" },
                    { value: "lt30", label: "Less than 30 min" },
                    { value: "lt1hr", label: "Less than 1 hour" },
                    { value: "gt1hr", label: "More than 1 hour" }
                  ].map((duration) => (
                    <li
                      key={duration.value}
                      className={`cursor-pointer hover:underline p-2 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 ${
                        selectedDuration === duration.value
                          ? "text-primary font-bold bg-primary/10"
                          : ""
                      }`}
                      onClick={() => setSelectedDuration(duration.value)}
                    >
                      {duration.label}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Type Filter */}
              <div>
                <h3 className="text-lg font-semibold mb-3 text-[#696E6A] dark:text-white">
                  Type
                </h3>
                <ul className="space-y-2 text-base text-[#696E6A] dark:text-gray-300">
                  {[
                    { value: "All", label: "All" },
                    { value: "audio", label: "Audio" },
                    { value: "video", label: "Video" }
                  ].map((type) => (
                    <li
                      key={type.value}
                      className={`cursor-pointer hover:underline p-2 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 ${
                        selectedType === type.value
                          ? "text-primary font-bold bg-primary/10"
                          : ""
                      }`}
                      onClick={() => setSelectedType(type.value)}
                    >
                      {type.label}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Fixed Bottom Buttons */}
            <div className="flex-shrink-0 p-4 border-t border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800">
              <div className="flex gap-3">
                <button
                  onClick={handleResetFilters}
                  className="flex-1 py-3 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors font-medium"
                >
                  Reset
                </button>
                <button
                  onClick={() => setIsFilterDrawerOpen(false)}
                  className="flex-1 py-3 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors font-medium"
                >
                  Apply Filters
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
