import React from "react";
import Image from "next/image";
import { FaPlay, FaThumbsUp, FaClock } from "react-icons/fa";

interface Podcast {
  name: string;
  image: string;
  likes: number;
  duration: string;
}

const PodcastCard = ({ podcast }: { podcast: Podcast }) => {
  return (
    <div className="dark:bg-gray-800 rounded-xl overflow-hidden transition-colors duration-300 w-[260px] md:w-[375px]">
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
  );
};

export default PodcastCard;
