"use client";
import React, { useState } from "react";

import Image from "next/image";
import videoImg from "../../public/nl_img.png";

const PodcastOutline = () => {
  const [isVisible, setIsVisible] = useState(false);
  return (
    <div>
      <h4 className="text-2xl text-[#111111] font-medium font-pepi mb-5">
        Course Outline
      </h4>

      <div className="border border-[#0F431F] rounded-[12px] p-5 mt-[10px]">
        <div className="flex justify-between">
          <div>
            <h5 className="text-lg text-[#111111] font-semibold">
              Podcast video
            </h5>
          </div>
          <div>
            <a
              className="text-base text-[#0F431F] font-semibold duration-300 transition-colors hover:text-[#275535] hover:underline"
              href="javascript://"
            >
              Edit
            </a>
          </div>
        </div>
        <div className="mt-3">
          <Image
            className="w-full h-auto rounded-[24px]"
            src={videoImg}
            alt="Video Img"
          />
        </div>
      </div>
    </div>
  );
};

export default PodcastOutline;
