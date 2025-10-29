"use client";

import React, { useEffect, useRef, useState } from "react";
import Hls from "hls.js";
// @ts-ignore - plyr ships CJS/UMD; TS typings flag no default export in our setup
import Plyr from "plyr";
import "plyr/dist/plyr.css";
import { useRouter, useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import { FaArrowLeft } from "react-icons/fa6";
import Image from "next/image";
import useTranslation from "@/hooks/useTranslation";

import likeIcon from "../../public/like-icon.svg";
import { LikeIconGreen } from "@/app/assets/svg";
import { likeUnlikeCourseVideoApi, markLectureComplete } from "@/api/user/ApiService";
import VideoLoader from "../loader/VideoLoader";

const Video = ({
  data,
  videoShowing,
  setVideoShowing,
  courseId,
  currentTime,
  setCurrentTime,
  onBack,
  setCourseData
}: any) => {
  const { t } = useTranslation();
  console.log(data, "data");

  const [videoData, setVideoData] = useState(data);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const playerRef = useRef<any>(null);
  const hlsRef = useRef<Hls | null>(null);
  const [isReady, setIsReady] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const currentTimeRef = useRef(0);

  const router = useRouter();
  const searchParams = useSearchParams();

  const movie = searchParams.get("movie")
    ? JSON.parse(decodeURIComponent(searchParams.get("movie")!))
    : null;

  const poster = movie?.banner?.url;
  const videoUrl = videoData?.videoUrl;

  useEffect(() => {
    setVideoData(data);
  }, [data]);

  const callApi = (time: number) => {
    const isComplete =
      videoData?.isCompleted === true || videoData.duration - time <= 5;
    try {
      markLectureComplete({
        watchedDuration: time,
        courseId: courseId,
        sectionIndex: videoData?.sectionIndex,
        syllabusIndex: videoData?.videoIndex,
        isComplete,
      });
    } catch {}
  };

  // Reliable final save for mobile (pagehide/visibilitychange/popstate) using sendBeacon fallback
  const flushProgress = (time?: number) => {
    if (typeof window === "undefined") return;
    
    const t = typeof time === "number" ? time : currentTimeRef.current || currentTime;
    if (!t || t <= 0) return;

    const isComplete =
      videoData?.isCompleted === true || videoData.duration - t <= 5;
    try {
      const token: any = localStorage.getItem("auth-token");
      const url = `/api/save-progress`;
      const payload = {
        watchedDuration: t,
        courseId,
        sectionIndex: videoData?.sectionIndex,
        syllabusIndex: videoData?.videoIndex,
        isComplete,
      };
      const blob = new Blob([JSON.stringify(payload)], {
        type: "application/json",
      });
      if (navigator.sendBeacon) {
        const beaconUrl = `${url}?token=${encodeURIComponent(
          (token || "").replace(/"/g, "")
        )}`;
        const ok = navigator.sendBeacon(beaconUrl, blob);
        if (!ok) {
          try { markLectureComplete(payload); } catch {}
        }
      } else {
        try { markLectureComplete(payload); } catch {}
      }
    } catch {
      // ignore
    }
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
      currentTimeRef.current = current;

      // Only call in the final 5 seconds window
      const remainingSeconds = Math.ceil((videoData?.duration || 0) - current);
      if (
        remainingSeconds <= 5 &&
        remainingSeconds >= 0 &&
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
    if (typeof window !== "undefined") {
      window.addEventListener("beforeunload", handleBeforeUnload);
    }

    return () => {
      video.removeEventListener("timeupdate", updateTime);
      if (typeof window !== "undefined") {
        window.removeEventListener("beforeunload", handleBeforeUnload);
      }
    };
  }, [videoUrl, videoData?.duration, currentTime]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    
    const onPageHide = () => flushProgress();
    const onVisibilityChange = () => {
      if (document.visibilityState === "hidden") flushProgress();
    };
    const onPopState = () => flushProgress();

    window.addEventListener("pagehide", onPageHide);
    document.addEventListener("visibilitychange", onVisibilityChange);
    window.addEventListener("popstate", onPopState);

    return () => {
      window.removeEventListener("pagehide", onPageHide);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      window.removeEventListener("popstate", onPopState);
    };
  }, [currentTime, videoData]);

  useEffect(() => {
    if (!videoUrl || typeof window === "undefined") return;
    setVideoShowing(true);
    setIsReady(false);
    setIsLoading(true);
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
      clickToPlay: true,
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
        const onLoadedMetadata = () => {
          const startTime = videoData?.coveredDuration || 0;
          if (startTime > 0 && startTime < video.duration) {
            video.currentTime = startTime;
          }
          if (playerRef.current && typeof playerRef.current.play === "function") {
            playerRef.current.play().catch((err: any) => {
              console.warn("Autoplay failed:", err);
            });
          }
        };

        const onCanPlay = () => {
          setIsReady(true);
          setIsLoading(false);
        };

        video.addEventListener("loadedmetadata", onLoadedMetadata);
        video.addEventListener("canplay", onCanPlay, { once: true });

        // Cleanup for these listeners on instance teardown
        playerRef.current?.on?.("destroyed", () => {
          video.removeEventListener("loadedmetadata", onLoadedMetadata);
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
      if (playerRef.current && typeof playerRef.current.play === "function") {
        playerRef.current.play().catch((err: any) => {
          console.warn("Autoplay failed:", err);
        });
      }
      const onCanPlay = () => {
        setIsReady(true);
        setIsLoading(false);
      };
      video.addEventListener("canplay", onCanPlay, { once: true });
    }

    return () => {
      playerRef.current?.destroy();
      playerRef.current = null;
      hlsRef.current?.destroy();
      hlsRef.current = null;
      setIsReady(false);
      setIsLoading(false);
    };
  }, [videoUrl, movie, data, setVideoShowing]);

  const likeUnlikeCourseVideo = async () => {
    try {
      await likeUnlikeCourseVideoApi({
        courseId,
        sectionId: videoData?.sectionId,
        syllabusId: videoData?.syllabusId,
      });
      setCourseData((prev: any) => {
        const targetSectionIndex = videoData?.sectionIndex;
        const targetVideoIndex = videoData?.videoIndex;
        const updatedSections = prev.section.map((sec: any, sIdx: number) => {
          if (sIdx === targetSectionIndex) {
            const updatedSyllabus = sec.syllabus.map((vid: any, vIdx: number) => {
              if (vIdx === targetVideoIndex) {
                const currentLiked = !!vid.isLiked;
                const nextIsLiked = !currentLiked;
                const nextLikesCount =
                  typeof vid.likesCount === "number"
                    ? vid.likesCount + (currentLiked ? -1 : 1)
                    : vid.likesCount;
                return { ...vid, isLiked: nextIsLiked, likesCount: nextLikesCount };
              }
              return vid;
            });
            return { ...sec, syllabus: updatedSyllabus };
          }
          return sec;
        });
        return { ...prev, section: updatedSections };
      });
      setVideoData((prev: any) => ({
        ...prev,
        isLiked: !prev?.isLiked,
        likesCount: typeof prev?.likesCount === "number"
          ? prev.likesCount + (prev.isLiked ? -1 : 1)
          : prev?.likesCount,
      }));
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div>
      {/* Mobile compact header */}
      <div className="sm:hidden sticky top-0 z-20 bg-white border-b border-[#D6DCD8] -mx-1 px-1 py-3 flex items-center gap-3">
        <button
          onClick={() =>
            typeof onBack === "function"
              ? (flushProgress(), onBack())
              : (flushProgress(), router.back())
          }
          className="text-[#0F431F] flex items-center gap-2"
        >
          <FaArrowLeft size={18} />
          <span className="font-medium">Back</span>
        </button>
        <div className="ml-auto text-sm text-[#111111] font-medium truncate max-w-[60%]">
          {videoData?.title}
        </div>
      </div>

      {/* Top Navigation (desktop/tablet) */}
      <div className="hidden sm:flex flex-col sm:flex-row justify-between mt-8 mb-4 gap-4">
        <div>
          <div className="flex gap-2 text-sm text-[#696E6A]">
            <div className="text-[#0F431F] underline">
              {videoData?.sectionTitle}
            </div>{" "}
            &gt;{" "}
            <div className="text-[#0F431F] underline">
              {t('UPDATE.MY_COURSES_VEDIO.MODULE')} {videoData?.sectionIndex}
            </div>{" "}
            &gt; {videoData.title}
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
        <div className="relative w-full h-[215px] md:h-[400px] overflow-hidden rounded-lg bg-black mt-8">
          <motion.div
            className="relative bg-black overflow-hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
          >
            <button
              onClick={() =>
                typeof onBack === "function" ? (flushProgress(), onBack()) : (flushProgress(), router.back())
              }
              className="absolute top-4 start-4 rtl:rotate-180 z-50 text-white hover:bg-opacity-80 transition"
            >
              <FaArrowLeft size={24} />
            </button>

            <div className="inset-0 bg-black w-full h-[400px]">
              <video
                key={videoUrl}
                ref={videoRef}
                controls
                crossOrigin="anonymous"
                preload="metadata"
                playsInline
                className={`block w-full h-full object-contain transition-opacity duration-200 ${
                  isReady ? "opacity-100" : "opacity-0"
                }`}
                style={{
                  WebkitBackfaceVisibility: "hidden",
                  backfaceVisibility: "hidden",
                  WebkitTransform: "translateZ(0)",
                  transform: "translateZ(0)",
                  objectFit: "contain",
                  objectPosition: "center center",
                }}
                onClick={() => {
                  const video = videoRef.current;
                  if (!video) return;
                  if (
                    playerRef.current &&
                    typeof playerRef.current.togglePlay === "function"
                  ) {
                    try {
                      playerRef.current.togglePlay();
                    } catch {
                      if (video.paused) video.play();
                      else video.pause();
                    }
                  } else {
                    if (video.paused) video.play();
                    else video.pause();
                  }
                }}
                autoPlay
                poster={poster}
              />
              {isLoading && <VideoLoader />}
              {!isReady && !isLoading && <div className="absolute inset-0 bg-black" />}
            </div>
          </motion.div>
        </div>
      )}

      {/* Action Buttons */}
      <div className="flex justify-between mt-4 px-1 sm:px-0">
        <div className="flex gap-6 items-center">
          <a className="flex gap-2 items-center" href="javascript://">
            {videoData?.isLiked ? (
              <span onClick={() => likeUnlikeCourseVideo()}>{LikeIconGreen}</span>
            ) : (
              <Image
                src={likeIcon}
                alt="Like Icon"
                onClick={() => likeUnlikeCourseVideo()}
              />
            )}
            <span className="text-[#111111] text-sm hidden sm:block hover:text-[#0F431F] transition-colors">
              Like
            </span>
          </a>
          {/* <a className="flex gap-2 items-center" href="javascript://">
            <Image src={shareIcon} alt="Share Icon" />
            <span className="text-[#111111] text-sm hidden sm:block hover:text-[#0F431F] transition-colors">
              Share
            </span>
          </a> */}
        </div>

        {/* <div className="flex items-center space-x-6">
          <a href="javascript://" className="flex items-center gap-2">
            <Image src={downloadIcon} alt="download Icon" />
            <span className="text-sm hidden sm:block text-[#111111] underline hover:text-[#0F431F] transition-colors">
              Download
            </span>
          </a>
        </div> */}
      </div>

      {/* Files Section */}
      {videoData?.files && videoData.files.length > 0 && (
        <div className="mt-7">
          <h5 className="text-lg text-[#111111] font-semibold mb-3">
            { 'Files'}
          </h5>
          <div className="space-y-3">
            {videoData.files.map((file: any, index: number) => (
              <div key={file._id || index} className="flex items-center justify-between p-4 border border-[#D6DCD8] rounded-lg bg-gray-50">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center">
                    <svg className="w-6 h-6 text-red-600" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4zm2 6a1 1 0 011-1h6a1 1 0 110 2H7a1 1 0 01-1-1zm1 3a1 1 0 100 2h6a1 1 0 100-2H7z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-[#111111]">
                      {file.type === 'application/pdf' ? 'PDF Document' : file.type}
                    </p>
                    <p className="text-xs text-[#696E6A]">
                      {file.url.split('/').pop()}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <a
                    href={file.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-3 py-2 text-sm text-[#0F431F] border border-[#0F431F] rounded-lg hover:bg-[#0F431F] hover:text-white transition-colors"
                  >
                    Preview
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Description */}
      <div className="mt-7">
        <h5 className="text-lg text-[#111111] font-semibold mb-3">
          {t('UPDATE.MY_COURSES_VEDIO.DESCRIPTION')}
        </h5>
        {videoData.description ? (
          <div
            className="prose text-[#696E6A] text-sm"
            dangerouslySetInnerHTML={{ __html: videoData.description }}
          />
        ) : (
          <p className="text-[#696E6A] italic">{t('UPDATE.MY_COURSES_VEDIO.NO_SECTION_DESCRIPTION')}</p>
        )}
      </div>

    </div>
  );
};

export default Video;
