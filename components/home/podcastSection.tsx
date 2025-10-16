"use client";

import React, { useEffect, useState } from "react";
import useTranslation from "@/hooks/useTranslation";
import PodcastCard from "../card/PodcastCard";
import { getCategory, getPodcastById } from "@/api/user/ApiService";
import CardLoader from "../loader/CardLoader";

const PodcastSection = () => {
  const { t } = useTranslation();
  const [categoryLoading, setCategoryLoading] = useState(true);
  const [categoryDataLoading, setCategoryDataLoading] = useState(true);
  const [categories, setCategories] = useState([]);
  const [categoryData, setCategoryData] = useState([]);
  const [activeCategory, setActiveCategory] = useState("");

  const categoryHandler = async () => {
    try {
      setCategoryLoading(true);
      setCategoryDataLoading(true);
      const response = await getCategory();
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
    try {
      setCategoryDataLoading(true);
      const response = await getPodcastById(id);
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
    <div className="py-4 md:py-12 bg-backgroundColor dark:bg-gray-900">
      <div className="container mx-auto px-4 md:px-6 xl:px-0">
        <h2 className="capitalize font-pepi text-xl md:text-4xl font-medium text-gray-900 text-center md:text-start mb-6">
          {t('UPDATE.PODCAST_SECTION.HEADING')}
        </h2>

        <div className="overflow-x-auto">
          <div className="flex md:flex-wrap flex-nowrap gap-3 mb-8 w-max md:w-full">
            {categories.map((cat: any) => (
              <button
                key={cat._id}
                className={`text-sm font-bold whitespace-nowrap px-4 py-2 rounded-full border shrink-0 capitalize ${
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

        {/* Podcast Cards */}
        <div className="flex gap-4 overflow-x-auto scrollbar-hide snap-x snap-mandatory">
          {categoryDataLoading
            ? [1, 2, 3, 4, 5, 6, 7].map((course) => <CardLoader key={course} />)
            : categoryData.map((podcast: any) => (
                <PodcastCard key={podcast._id} podcast={podcast} link={`/podcast/${podcast.slug}`} />
              ))}
        </div>
        {!categoryDataLoading && categoryData.length === 0 && (
          <div className="flex justify-center items-center h-[20vh]">
            <div className="flex flex-col items-center justify-center">
              <h1 className="capitalize text-3xl font-bold text-center">
                {t('UPDATE.PODCAST_SECTION.NO_PODCASTS')}
              </h1>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default PodcastSection;
