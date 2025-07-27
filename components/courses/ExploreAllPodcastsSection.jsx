"use client";
import { useState } from "react";
import Link from "next/link";

import PodcastCard from "../card/PodcastCard";
import PODCASTS from "../common/common";


export default function ExploreAllPodcastsSection() {
  const [selectedCategory, setSelectedCategory] = useState("All Podcast");
  const [selectedRating, setSelectedRating] = useState("All");
  const [selectedPricing, setSelectedPricing] = useState("<30min");

  return (
    <div className="pt-6 md:py-12 dark:bg-gray-900">
      <div className="grid grid-cols-1 md:grid-cols-[25%_75%] lg:grid-cols-[20%_80%] xl:grid-cols-[15%_85%]">
        <aside className="sm:mt-16 space-y-6">
          <div>
            <h3 className="text-sm font-semibold text-[#696E6A] mb-4">
              Podcast Category
            </h3>
            <ul className="space-y-1 text-sm text-textGray dark:text-gray-300 border-l border-borderLeftcolor dark:border-gray-700 px-2">
              {["All Podcast", "Academics", "Finance"].map((category) => (
                <li
                  key={category}
                  className={`cursor-pointer hover:underline ${selectedCategory === category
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
            <h3 className="text-sm font-semibold text-[#696E6A] mb-4">
              Podcast Type
            </h3>
            <ul className="space-y-1 text-sm text-textGray dark:text-gray-300 border-l border-borderLeftcolor dark:border-gray-700 px-2">
              {["All", "Audio", "Video"].map(
                (rating) => (
                  <li
                    key={rating}
                    className={`cursor-pointer hover:underline ${selectedRating === rating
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
            <h3 className="text-sm font-semibold text-[#696E6A] mb-4">
              Podcast Length
            </h3>
            <ul className="space-y-1 text-sm text-textGray dark:text-gray-300 border-l border-borderLeftcolor dark:border-gray-700 px-2">
              {["<30min", "<1 hr", ">1 hr"].map((price) => (
                <li
                  key={price}
                  className={`cursor-pointer hover:underline ${selectedPricing === price ? "text-[#0F431F] font-bold" : ""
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
                Explore all Podcasts
              </h2>
              <select className="text-[#0F431F] text-sm font-bold">
                <option value="">Sort By</option>
                <option value="">New</option>
                <option value="">Old</option>
                 
              </select>
            </div>


            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              {PODCASTS?.map((podcast) => (
                <PodcastCard key={podcast.id} podcast={podcast} />
              ))}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
