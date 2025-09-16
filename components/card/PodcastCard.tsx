import React from "react";
import Link from "next/link";

import { FaPlay, FaThumbsUp, FaClock } from "react-icons/fa";

interface Podcast {
  title: string;
  image: string;
  likes: number;
  duration: string;
  thumbnail: string;
}

const PodcastCard = ({ podcast, link }: { podcast: Podcast; link: string }) => {
  return (
    <Link
      className="rounded-xl overflow-hidden dark:bg-gray-900 w-[260px] md:w-[375px] snap-start shrink-0 test"
      href={link}
    >
      <div className="relative h-60 md:h-72 w-full">
        <img
          src={podcast?.thumbnail}
          alt={podcast.title}
          className="object-cover rounded-2xl w-full h-full"
        />
        <div className="absolute bottom-2 right-2 bg-primary text-white text-sm px-2 py-1 rounded flex items-center gap-1">
          <FaThumbsUp className="text-xs" />
          {podcast.likes}
        </div>
      </div>

      <div className="flex justify-between items-center pt-2">
        <div>
          <h3 className="text-lg font-semibold text-gray-800 dark:text-white capitalize">
            {podcast.title}
          </h3>
          <div className="flex items-center text-sm text-gray-500 dark:text-gray-300 gap-2">
            <FaClock className="text-xs" />
            <span>44 min 15 sec</span>
          </div>
        </div>

        <button className="mt-2 p-2 bg-primary text-white rounded-full w-10 h-10 flex items-center justify-center">
          <FaPlay />
        </button>
      </div>
    </Link>
  );
};

export default PodcastCard;
