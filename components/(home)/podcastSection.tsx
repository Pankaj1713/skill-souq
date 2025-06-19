import Image from "next/image";
import Link from "next/link";
import React from "react";
import { FaPlay, FaThumbsUp, FaClock } from "react-icons/fa";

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
    <section className="px-4 md:px-16 py-10 bg-backgroundColor dark:bg-gray-900 transition-colors duration-300">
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
          <div
            key={podcast.id}
            className="dark:bg-gray-800 rounded-xl overflow-hidden transition-colors duration-300"
          >
            <div className="relative h-72 w-full">
              <Image
                src={podcast.image}
                alt={podcast.name}
                fill
                className="object-cover rounded-2xl"
              />
              <div className="absolute bottom-2 right-2 bg-primary text-white text-sm px-2 py-1 rounded flex items-center gap-1">
                <FaThumbsUp className="text-xs" />
                {podcast.likes}
              </div>
            </div>

            <div className="flex justify-between items-center pt-2">
              <div>
                <h3 className="text-lg font-semibold text-gray-800 dark:text-white">
                  {podcast.name}
                </h3>
                <div className="flex items-center text-sm text-gray-500 dark:text-gray-300 gap-2">
                  <FaClock className="text-xs" />
                  <span>{podcast.duration}</span>
                </div>
              </div>

              <button className="mt-2 p-2 bg-primary text-white rounded-full w-10 h-10 flex items-center justify-center">
                <FaPlay />
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default PodcastSection;
