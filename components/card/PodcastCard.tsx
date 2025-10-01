import React from "react";
import Link from "next/link";

import { FaPlay, FaThumbsUp, FaClock } from "react-icons/fa";

interface Podcast {
  title: string;
  image: string;
  likes: number;
  duration: string;
  thumbnail: string;
  lastTimeStamp: string;
}

const PodcastCard = ({ podcast, link }: { podcast: Podcast; link: string }) => {

  let displayDuration;

  const durationSec = Number(podcast?.duration) || 0;
  if (durationSec < 60) {
    displayDuration = `${Math.round(durationSec)} sec`;
  } else {
    displayDuration = `${Math.round(durationSec / 60)} min`;
  }

  const lastSec = Math.max(
    0,
    Math.min(Number(podcast?.lastTimeStamp) || 0, durationSec)
  );
  const percent =
    durationSec > 0 ? Math.round((lastSec / durationSec) * 100) : 0;

  const formatTime = (sec: number) => {
    const s = Math.max(0, Math.floor(sec || 0));
    const m = Math.floor(s / 60);
    const r = s % 60;
    return `${m}:${r.toString().padStart(2, "0")}`;
  };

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
            <span>{displayDuration}</span>
          </div>
        </div>

        <div
          className="rounded-full p-[3px]"
          style={{
            background: `conic-gradient(#0F431F ${percent}%, #E5E7EB 0)`,
          }}
          aria-label={`Played ${percent}%`}
        >
          <div className="rounded-full bg-white dark:bg-gray-900 p-[2px]">
            <button className="bg-primary text-white rounded-full w-8 h-8 flex items-center justify-center">
              <FaPlay />
            </button>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default PodcastCard;
