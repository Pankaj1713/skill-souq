"use client";
import { useState } from "react";
import Link from "next/link";

import PodcastCard from "../card/PodcastCard";

const podcasts = [
  {
    id: 1,
    name: "Podcast name",
    duration: "44 min 15 sec",
    likes: 100,
    image: "/podcasts/podcast1.png",
  },
  {
    id: 2,
    name: "Podcast name",
    duration: "44 min 15 sec",
    likes: 100,
    image: "/podcasts/podcast2.png",
  },
  {
    id: 3,
    name: "Podcast name",
    duration: "44 min 15 sec",
    likes: 100,
    image: "/podcasts/podcast3.png",
  },
  {
    id: 4,
    name: "Podcast name",
    duration: "44 min 15 sec",
    likes: 100,
    image: "/podcasts/podcast4.png",
  },
];

export default function ExploreAllPodcastsSection() {
  const [selectedCategory, setSelectedCategory] = useState("All Podcast");
  const [selectedRating, setSelectedRating] = useState("All");
  const [selectedPricing, setSelectedPricing] = useState("<30min");

  return (
    <div className="p-6 md:py-12 px-8 dark:bg-gray-900">
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
        <aside className="lg:col-span-1 space-y-6">
          <div>
            <h3 className="text-xl font-semibold mb-4 text-[#696E6A] dark:text-white">
              Podcast Category
            </h3>
            <ul className="space-y-2 text-lg text-[#696E6A] dark:text-gray-300 border-l border-[#DCE3DD] dark:border-gray-700 px-2">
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
                {
                  _id: "",
                  name: "Acadmic",
                  logo: "",
                  isDeleted: false,
                  order: 0,
                  __v: 0,
                  createdAt: "",
                  updatedAt: "",
                },
                {
                  _id: "",
                  name: "Finence",
                  logo: "",
                  isDeleted: false,
                  order: 0,
                  __v: 0,
                  createdAt: "",
                  updatedAt: "",
                },
              ].map((category) => (
                <li
                  key={category.name}
                  className={`cursor-pointer hover:underline ${
                    selectedCategory === category.name
                      ? "text-primary font-bold"
                      : ""
                  }`}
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
            <ul className="space-y-2 text-lg text-[#696E6A] dark:text-gray-300 border-l border-[#DCE3DD] dark:border-gray-700 px-2">
              {["All", "4.5 and above", "4.0 and above", "3.5 and above"].map(
                (rating) => (
                  <li
                    key={rating}
                    className={`cursor-pointer hover:underline ${
                      selectedRating === rating ? "text-primary font-bold" : ""
                    }`}
                  >
                    {rating}
                  </li>
                )
              )}
            </ul>
          </div>

          <div>
            <h3 className="text-xl font-semibold mb-4 text-[#696E6A] dark:text-white">
              Pricing
            </h3>
            <ul className="space-y-2 text-lg text-[#696E6A] dark:text-gray-300 border-l border-[#DCE3DD] dark:border-gray-700 px-2">
              {["All", "Paid", "Free"].map((price) => (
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

        <div className="lg:col-span-4 space-y-16">
          {/* Top Rated Courses */}
          <div className="flex items-center justify-between flex-wrap gap-2 mb-6">
            <h2 className="text-2xl md:text-4xl font-medium">
              Explore all Podcasts
            </h2>
            <div className="flex gap-4 flex-wrap">
              {podcasts.map((podcast) => (
                <PodcastCard key={podcast.id} podcast={podcast} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
