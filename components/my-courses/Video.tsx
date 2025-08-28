"use client";

import React, { useEffect, useRef, useState } from "react";
import Hls from "hls.js";
import Plyr from "plyr";
import "plyr/dist/plyr.css";
import { useRouter, useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import { FaArrowLeft } from "react-icons/fa6";
import Image from "next/image";

import shareIcon from "../../public/share-icon.svg";
import likeIcon from "../../public/like-icon.svg";
import downloadIcon from "../../public/download-icon.svg";

const Video = ({
  data,
  videoShowing,
  setVideoShowing,
  courseId,
  currentTime,
  setCurrentTime,
}: any) => {
  const [videoData, setVideoData] = useState(data);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const playerRef = useRef<any>(null);
  const hlsRef = useRef<Hls | null>(null);

  const router = useRouter();
  const searchParams = useSearchParams();

  const movie = searchParams.get("movie")
    ? JSON.parse(decodeURIComponent(searchParams.get("movie")!))
    : null;

  const poster = movie?.banner?.url;
  const videoUrl = videoData?.videoUrl;

  useEffect(() => {
    console.log(data, "data");
    setVideoData(data);
    setVideoShowing(true);
  }, [data]);

  const callApi = (time: number) => {
    const isComplete = videoData.duration - time <= 5 ? true : false;
    const token: any = localStorage.getItem("auth-token");
    fetch(`${process.env.NEXT_PUBLIC_API_URL}/home/markLectureComplete`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        token: `${token.replace(/"/g, "")}`,
      },
      body: JSON.stringify({
        watchedDuration: time,
        courseId: courseId,
        sectionIndex: videoData?.sectionIndex,
        syllabusIndex: videoData?.videoIndex,
        isComplete: isComplete,
      }),
      keepalive: true,
    });
  };

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    let lastSavedTime = 0;
    const interval = videoData?.duration < 60 ? 5 : 20;

    // Track video time
    const updateTime = () => {
      const current = Math.floor(video.currentTime);
      setCurrentTime(current);

      // Periodic API call
      if (
        current > 0 &&
        current % interval === 0 &&
        lastSavedTime !== current
      ) {
        callApi(current);
        lastSavedTime = current;
      }
    };

    // Final save on tab/window close
    const handleBeforeUnload = () => {
      if (currentTime > 0) {
        callApi(currentTime);
      }
    };

    video.addEventListener("timeupdate", updateTime);
    window.addEventListener("beforeunload", handleBeforeUnload);

    return () => {
      video.removeEventListener("timeupdate", updateTime);
      window.removeEventListener("beforeunload", handleBeforeUnload);
    };
  }, [videoUrl, videoData?.duration, currentTime]);

  useEffect(() => {
    const handleBeforeUnload = () => {
      if (currentTime > 0) {
        const token: any = localStorage.getItem("auth-token");
        // Send final save using fetch + keepalive or sendBeacon
        fetch("/api/save-progress", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            token: `${token.replace(/"/g, "")}`,
          },
          body: JSON.stringify({ videoId: videoUrl, time: currentTime }),
          keepalive: true, // ensures it fires on close
        });
      }
    };

    window.addEventListener("beforeunload", handleBeforeUnload);
    return () => window.removeEventListener("beforeunload", handleBeforeUnload);
  }, [currentTime, videoUrl]);

  useEffect(() => {
    if (!videoUrl || typeof window === "undefined") return;
    setVideoShowing(true);
    const video = videoRef.current;
    if (!video) return;

    // Destroy previous instances
    playerRef.current?.destroy();
    hlsRef.current?.destroy();
    playerRef.current = null;
    hlsRef.current = null;

    const source = decodeURIComponent(videoUrl);

    const defaultOptions: any = {
      controls: [
        "play-large",
        "rewind",
        "play",
        "fast-forward",
        "progress",
        "current-time",
        "duration",
        "mute",
        "volume",
        "captions",
        "settings",
        "fullscreen",
      ],
      seekTime: 10,
    };

    const updateQuality = (newQuality: number) => {
      if (hlsRef.current) {
        if (newQuality === 0) hlsRef.current.currentLevel = -1;
        else {
          const levelIndex = hlsRef.current.levels.findIndex(
            (level) => level.height === newQuality
          );
          if (levelIndex !== -1) hlsRef.current.currentLevel = levelIndex;
        }
      }
    };

    if (Hls.isSupported()) {
      hlsRef.current = new Hls();
      hlsRef.current.loadSource(source);
      hlsRef.current.attachMedia(video);

      hlsRef.current.on(Hls.Events.MANIFEST_PARSED, () => {
        const availableQualities =
          hlsRef.current?.levels.map((l) => l.height) || [];

        defaultOptions.quality = {
          default: 720,
          options: availableQualities,
          forced: true,
          onChange: updateQuality,
        };

        defaultOptions.i18n = { qualityLabel: { 0: "Auto" } };

        playerRef.current = new Plyr(video, defaultOptions);

        const startTimeInSeconds = (movie?.minutesCovered || 0) * 60;
        video.addEventListener("loadedmetadata", () => {
          const startTime = videoData?.coveredDuration || 0;
          if (startTime > 0 && startTime < video.duration) {
            video.currentTime = startTime;
          }
          playerRef.current.play().catch((err: any) => {
            console.warn("Autoplay failed:", err);
          });
        });
      });

      hlsRef.current.on(Hls.Events.ERROR, (event, data) => {
        if (data.fatal) {
          switch (data.type) {
            case Hls.ErrorTypes.NETWORK_ERROR:
              hlsRef.current?.destroy();
              hlsRef.current = new Hls();
              hlsRef.current.loadSource(source);
              hlsRef.current.attachMedia(video);
              break;
            case Hls.ErrorTypes.MEDIA_ERROR:
              hlsRef.current?.recoverMediaError();
              break;
            default:
              hlsRef.current?.destroy();
              break;
          }
        }
      });
    } else {
      video.src = source;
      playerRef.current = new Plyr(video, defaultOptions);
      const startTime = videoData?.coveredDuration || 0;
      if (startTime > 0 && startTime < video.duration) {
        video.currentTime = startTime;
      }
      playerRef.current.play().catch((err: any) => {
        console.warn("Autoplay failed:", err);
      });
    }

    return () => {
      playerRef.current?.destroy();
      playerRef.current = null;
      hlsRef.current?.destroy();
      hlsRef.current = null;
    };
  }, [videoUrl, movie, data, setVideoShowing]);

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
              Module {videoData?.sectionIndex}
            </div>{" "}
            &gt;
            {videoData.title}
          </div>
        </div>
        {/* <div className="flex items-center justify-center sm:justify-end gap-5">
          <div>
            <div className="text-sm text-[#111111] flex items-center gap-3">
              <i>
                <Image
                  className="w-[10px] rotate-90"
                  src={chevronArrow}
                  alt="Check Icon"
                />
              </i>
              <span className="underline">Previous</span>
            </div>
          </div>
          <div>
            <div className="flex items-center gap-3 text-sm text-[#111111]">
              <span className="underline">Next</span>{" "}
              <i>
                <Image
                  className="w-[10px] rotate-[270deg]"
                  src={chevronArrow}
                  alt="Check Icon"
                />
              </i>
            </div>
          </div>
        </div> */}
      </div>

      {/* Video Player */}
      {videoShowing && (
        <div className="relative w-full !h-[400px]">
          <motion.div
            className="relative bg-black"
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.95 }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
          >
            <button
              onClick={() => router.back()}
              className="absolute top-4 left-4 z-50 text-white hover:bg-opacity-80 transition"
            >
              <FaArrowLeft size={24} />
            </button>

            <div className="inset-0 bg-black w-full !h-[400px]">
              <video
                key={videoUrl} // 🔑 Remounts video element on URL change
                ref={videoRef}
                controls
                crossOrigin="anonymous"
                preload="metadata"
                playsInline
                className="w-full h-full object-cover"
                autoPlay
                poster={poster}
              />
            </div>
          </motion.div>
        </div>
      )}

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
        <h5 className="text-lg text-[#111111] font-semibold mb-3">
          Description
        </h5>
        {videoData.description ? (
          <div
            className="prose text-[#696E6A] text-sm"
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
