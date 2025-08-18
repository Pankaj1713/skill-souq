import Link from "next/link";
import React from "react";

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

const PodcastSection = () => {
  return (
    <section className="px-4 lg:py-16 md:px-16 lg:px-12 py-10 bg-backgroundColor dark:bg-gray-900 transition-colors duration-300">
     <div className=" container mx-auto px-4 md:px-6 xl:px-0">
      {/* Header */}
      <div className="flex items-center justify-between flex-wrap gap-2 mb-6">
        <h2 className="font-pepi text-2xl md:text-4xl font-medium text-gray-800 dark:text-white">
          Voices that inspire, podcast that matter.
        </h2>
        <Link
          href="#"
          className="text-green-700 dark:text-green-400 font-medium hover:underline text-sm sm:text-base"
        >
          See all
        </Link>
      </div>

      {/* Podcast Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
        {podcasts.map((podcast) => (
          <PodcastCard key={podcast.id} podcast={podcast} />
        ))}
      </div>
      </div>
    </section>
  );
};

export default PodcastSection;
