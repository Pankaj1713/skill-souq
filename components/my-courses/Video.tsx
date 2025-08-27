"use client";
import React, { useEffect, useState, useRef } from "react";
import Hls from "hls.js";
import Image from "next/image";

import chevronArrow from "../../public/chevron-down-arrow.svg";
import videoImg from "../../public/nl_img.png";
import shareIcon from "../../public/share-icon.svg";
import likeIcon from "../../public/like-icon.svg";
import downloadIcon from "../../public/download-icon.svg";
import { VideoSvg } from "@/app/assets/svg";

const Video = ({ data }: any) => {
  const [videoData, setVideoData] = useState(data);
  const [isPlaying, setIsPlaying] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    setVideoData(data);
  }, [data]);

  useEffect(() => {
    if (isPlaying && videoRef.current && videoData?.videoUrl) {
      if (Hls.isSupported()) {
        const hls = new Hls();
        hls.loadSource(videoData.videoUrl); // your Bunny.net m3u8 link
        hls.attachMedia(videoRef.current);
      } else if (videoRef.current.canPlayType("application/vnd.apple.mpegurl")) {
        videoRef.current.src = videoData.videoUrl; // Safari native support
      }
    }
  }, [isPlaying, videoData]);

  return (
    <div>
      {/* Top Navigation */}
      <div className="flex flex-col sm:flex-row justify-between mt-8 mb-4 gap-4">
        <div>
          <div className="flex gap-2 text-sm text-[#696E6A]">
            <div className="text-[#0F431F] underline">
              {videoData?.sectionTitle}
            </div>{" "}
            &gt;{" "}
            <div className="text-[#0F431F] underline">
              Module {videoData?.module}
            </div>{" "}
            &gt;
            {videoData.title}
          </div>
        </div>
      </div>

      {/* Video Thumbnail / Player */}
      <div className="relative w-full">
        {!isPlaying ? (
          <>
            <img
              className="w-full h-[400px] object-cover rounded-[24px]"
              src={videoData.thumbnail}
              alt="Video Thumbnail"
            />
            <div
              className="absolute inset-0 flex items-center justify-center cursor-pointer"
              onClick={() => setIsPlaying(true)}
            >
              {VideoSvg}
            </div>
          </>
        ) : (
          <video
            ref={videoRef}
            className="w-full h-[400px] object-cover rounded-[24px]"
            controls
            autoPlay
          />
        )}
      </div>

      {/* Action Buttons */}
      <div className="flex justify-between mt-4">
        <div className="flex gap-6 items-center">
          <a className="flex gap-2 items-center" href="javascript://">
            <Image src={likeIcon} alt="Like Icon" />
            <span className="text-[#111111] text-sm hidden sm:block hover:text-[#0F431F] transition-colors">
              Like
            </span>
          </a>
          <a className="flex gap-2 items-center" href="javascript://">
            <Image src={shareIcon} alt="Share Icon" />
            <span className="text-[#111111] text-sm hidden sm:block hover:text-[#0F431F] transition-colors">
              Share
            </span>
          </a>
        </div>

        <div className="flex items-center space-x-6">
          <a href="javascript://" className="flex items-center gap-2">
            <Image src={downloadIcon} alt="download Icon" />
            <span className="text-sm hidden sm:block text-[#111111] underline hover:text-[#0F431F] transition-colors">
              Download
            </span>
          </a>
        </div>
      </div>

      {/* Description */}
      <div className="mt-7">
        {videoData.description ? (
          <div
            className="prose text-[#696E6A] text-base"
            dangerouslySetInnerHTML={{ __html: videoData.description }}
          />
        ) : (
          <p className="text-[#696E6A] italic">No section description.</p>
        )}
      </div>
    </div>
  );
};

export default Video;
