"use client";

import React, { useEffect, useState, useRef } from "react";
import Hls from "hls.js";
import Image from "next/image";
import useTranslation from "@/hooks/useTranslation";

import Plyr from "plyr";
import "plyr/dist/plyr.css";
import { useParams, useRouter, useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import { FaArrowLeft } from "react-icons/fa6";

import shareIcon from "../../public/share-icon.svg";
import likeIcon from "../../public/like-icon.svg";
import downloadIcon from "../../public/download-icon.svg";

const Video = ({ data }: any) => {
  const { t } = useTranslation();

  const [videoData, setVideoData] = useState(data);

  useEffect(() => {
    setVideoData(data);
  }, [data]);

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const playerRef = useRef<any>(null);
  const hlsRef = useRef<Hls | null>(null);
  const currentTimeRef = useRef<number | null>(null);

  const params = useParams();
  const searchParams = useSearchParams();
  const router = useRouter();

  const videoId = videoData?.videoUrl;

  // 🔹 movie data can come from query (or fetch from API by videoId)
  const movie = searchParams.get("movie")
    ? JSON.parse(decodeURIComponent(searchParams.get("movie")!))
    : null;

  const poster = movie?.banner?.url;

  useEffect(() => {
    if (!videoData?.videoUrl) return; // wait for valid video URL
    if (typeof window === "undefined") return;
  
    const video = videoRef.current;
    if (!video) return;
  
    // Destroy old instances
    playerRef.current?.destroy();
    playerRef.current = null;
    hlsRef.current?.destroy();
    hlsRef.current = null;
  
    const source = decodeURIComponent(videoData.videoUrl);
  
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
          if (
            startTimeInSeconds > 0 &&
            startTimeInSeconds < video.duration
          ) {
            video.currentTime = startTimeInSeconds;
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
  }, [videoData?.videoUrl, movie]);
  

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
              {t('UPDATE.MY_COURSES_VEDIO_COPY.MODULE')} {videoData?.module}
            </div>{" "}
            &gt;
            {videoData.title}
          </div>
        </div>
      </div>

      {/* Video Thumbnail / Player */}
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

            {/* --- Video element --- */}
            <div className="inset-0 bg-black w-full !h-[400px]">
              <video
                ref={videoRef}
                controls
                crossOrigin="anonymous"
                preload="metadata"
                playsInline
                className="w-full h-full object-cover"
                autoPlay
                poster={poster}
              >
                <track
                  kind="subtitles"
                  src=""
                  srcLang="en"
                  label="English"
                  default
                />
              </video>
            </div>
          </motion.div>
      </div>

      {/* Action Buttons */}
      <div className="flex justify-between mt-4">
        <div className="flex gap-6 items-center">
          <a className="flex gap-2 items-center" href="javascript://">
            <Image src={likeIcon} alt="Like Icon" />
            <span className="text-[#111111] text-sm hidden sm:block hover:text-[#0F431F] transition-colors">
              {t('UPDATE.MY_COURSES_VEDIO_COPY.LIKE')}
            </span>
          </a>
          <a className="flex gap-2 items-center" href="javascript://">
            <Image src={shareIcon} alt="Share Icon" />
            <span className="text-[#111111] text-sm hidden sm:block hover:text-[#0F431F] transition-colors">
              {t('UPDATE.MY_COURSES_VEDIO_COPY.SHARE')}
            </span>
          </a>
        </div>

        <div className="flex items-center space-x-6">
          <a href="javascript://" className="flex items-center gap-2">
            <Image src={downloadIcon} alt="download Icon" />
            <span className="text-sm hidden sm:block text-[#111111] underline hover:text-[#0F431F] transition-colors">
              {t('UPDATE.MY_COURSES_VEDIO_COPY.DOWNLOAD')}
            </span>
          </a>
        </div>
      </div>

      {/* Description */}
      <div className="mt-7">
        {videoData.description ? (
          <div
            className="prose text-[#696E6A] text-sm"
            dangerouslySetInnerHTML={{ __html: videoData.description }}
          />
        ) : (
          <p className="text-[#696E6A] italic">{t('UPDATE.MY_COURSES_VEDIO_COPY_2.NO_SECTION_DESCRIPTION')}</p>
        )}
      </div>
    </div>
  );
};

export default Video;
