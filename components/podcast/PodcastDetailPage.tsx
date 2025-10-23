"use client";

import React, { useEffect, useState, useRef } from "react";
import { toast } from "sonner";

import Image from "next/image";
import podcastImg from "../../public/podcast-img.png";
import educatorImg from "../../public/educator-img.png";
import educatorThumbImg from "../../public/educator-thumb-img.png";
import chatIcon from "../../public/chat-icon.svg";
import shareIcon from "../../public/share-icon.svg";
import likeIcon from "../../public/like-icon.svg";
import enterChatIcon from "../../public/enter-chat-icon.svg";
import JoinForFreeToday from "@/components/courses/JoinForFreeToday";
import useTranslation from "@/hooks/useTranslation";

import {
  getComments as getCommentsApi,
  addComment as addCommentApi,
  savePodcastProgress as savePodcastProgressApi,
  likeUnlikePodcastApi,
 } from "@/api/user/ApiService";
import Educator from "../course-details/Educator";
import ShareModal from "../modal/ShareModal";
import { useLocalGetItem } from "@/lib/localStorage";
// @ts-ignore - plyr ships CJS/UMD; TS typings flag no default export in our setup
import Plyr from "plyr";
import "plyr/dist/plyr.css";
import Hls from "hls.js";
import { usePathname } from "next/navigation";
import { LikeIconGreen } from "@/app/assets/svg";
import VideoLoader from "@/components/loader/VideoLoader";

const PodcastDetailPage = ({ data, token }: any) => {


  console.log(data, "data");
  const { t } = useTranslation();

  const pathname = usePathname();
  const [comments, setComments] = useState<any[]>([]);
  const [commentsLoading, setCommentsLoading] = useState<boolean>(false);
  const [commentText, setCommentText] = useState<string>("");
  const [commentsPage, setCommentsPage] = useState<number>(1);
  const [totalComments, setTotalComments] = useState<number>(0);
  const [hasMoreComments, setHasMoreComments] = useState<boolean>(false);
  const [totalReviews, setTotalsReviews] = useState([]);
  const [isLiked, setIsLiked] = useState<boolean>(data?.isLiked || false);
  const [likesCount, setLikesCount] = useState<number>(data?.likes || 0);
  const [isShareModalOpen, setIsShareModalOpen] = useState<boolean>(false);
  const COMMENTS_LIMIT = 10;
  const getItem = useLocalGetItem();

  // Video player state/refs
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const playerRef = useRef<any>(null);
  const hlsRef = useRef<Hls | null>(null);
  const [isReady, setIsReady] = useState(false);

  // Audio player state/refs
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const audioPlayerRef = useRef<any>(null);
  const audioHlsRef = useRef<Hls | null>(null);

  // Playback progress tracking
  const [currentTime, setCurrentTime] = useState<number>(0);
  const currentTimeRef = useRef<number>(0);

  // Resolve media info
  const isVideo = (data?.file?.type || data?.type) === "video";
  const isAudio = (data?.file?.type || data?.type) === "audio";
  const videoUrl: string | undefined = isVideo
    ? decodeURIComponent(data?.file?.url || data?.url || data?.videoUrl || "")
    : undefined;
  const audioUrl: string | undefined = isAudio
    ? decodeURIComponent(data?.file?.url || data?.url || data?.audioUrl || "")
    : undefined;
  const poster: string | undefined = data?.banner?.url || data?.thumbnail || undefined;
  const startAtSeconds: number = Number(data?.lastTimeStamp) || 0;

  // Helper: compute isComplete window
  const isCompleteWindow = (mediaEl: HTMLMediaElement | null, time: number) => {
    if (!mediaEl) return false;
    const duration = Math.floor(mediaEl.duration || 0);
    if (!duration) return false;
    const remainingSeconds = Math.ceil(duration - time);
    return remainingSeconds <= 5 && remainingSeconds >= 0;
  };

  // Save progress API (PUT via ApiService)
  const flushProgress = (time?: number) => {
    const t = typeof time === "number" ? time : currentTimeRef.current || currentTime;
    if (!t || t <= 0) return;
    try {
      const payload = {
        podcastId: data?._id,
        isComplete: isCompleteWindow(videoRef.current || audioRef.current, t),
        timeStampInSec: t,
      };
      // Non-blocking request; ignore errors
      savePodcastProgressApi(payload).catch(() => {});
    } catch {}
  };

  // Attach timeupdate tracking to active media
  useEffect(() => {
    const mediaEl: HTMLMediaElement | null = (isVideo ? videoRef.current : isAudio ? audioRef.current : null) as any;
    if (!mediaEl) return;

    let lastSavedTime = 0;
    const interval = (mediaEl.duration || 0) < 60 ? 5 : 20;

    const onTimeUpdate = () => {
      const current = Math.floor(mediaEl.currentTime || 0);
      setCurrentTime(current);
      currentTimeRef.current = current;

      if (isCompleteWindow(mediaEl, current) && current > 0 && current % interval === 0 && lastSavedTime !== current) {
        flushProgress(current);
        lastSavedTime = current;
      }
    };

    const onBeforeUnload = () => {
      if (currentTimeRef.current > 0) {
        flushProgress(currentTimeRef.current);
      }
    };

    const onPause = () => {
      const t = Math.floor(mediaEl.currentTime || 0);
      if (t > 0) flushProgress(t);
    };

    mediaEl.addEventListener("timeupdate", onTimeUpdate);
    mediaEl.addEventListener("pause", onPause);
    window.addEventListener("beforeunload", onBeforeUnload);

    return () => {
      mediaEl.removeEventListener("timeupdate", onTimeUpdate);
      mediaEl.removeEventListener("pause", onPause);
      window.removeEventListener("beforeunload", onBeforeUnload);
    };
  }, [isVideo, isAudio, videoUrl, audioUrl]);

  // Final-save and pause on lifecycle events
  useEffect(() => {
    const onPageHide = () => {
      const mediaEl: HTMLMediaElement | null = (videoRef.current || audioRef.current);
      try { mediaEl?.pause?.(); } catch {}
      flushProgress();
    };
    const onVisibilityChange = () => {
      if (document.visibilityState === "hidden") {
        const mediaEl: HTMLMediaElement | null = (videoRef.current || audioRef.current);
        try { mediaEl?.pause?.(); } catch {}
        flushProgress();
      }
    };
    const onPopState = () => {
      flushProgress();
    };

    window.addEventListener("pagehide", onPageHide);
    document.addEventListener("visibilitychange", onVisibilityChange);
    window.addEventListener("popstate", onPopState);

    return () => {
      window.removeEventListener("pagehide", onPageHide);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      window.removeEventListener("popstate", onPopState);
    };
  }, [currentTime, data?._id]);

  // Flush progress on client-side route changes
  useEffect(() => {
    const mediaEl: HTMLMediaElement | null = (videoRef.current || audioRef.current);
    try { mediaEl?.pause?.(); } catch {}
    flushProgress();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  // Initialize Plyr + HLS when video is available
  useEffect(() => {
    const videoEl = videoRef.current;
    if (!isVideo || !videoUrl || !videoEl || typeof window === "undefined") return;

    // Cleanup previous instances
    playerRef.current?.destroy?.();
    hlsRef.current?.destroy?.();
    playerRef.current = null;
    hlsRef.current = null;
    setIsReady(false);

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
        if (newQuality === 0) hlsRef.current.currentLevel = -1; // Auto
        else {
          const levelIndex = hlsRef.current.levels.findIndex((l) => l.height === newQuality);
          if (levelIndex !== -1) hlsRef.current.currentLevel = levelIndex;
        }
      }
    };

    const setStartTime = () => {
      if (!videoEl) return;
      const s = startAtSeconds;
      if (s > 0) {
        try {
          // If duration is known, guard; otherwise set anyway and browser will clamp
          if (!isNaN(videoEl.duration) && videoEl.duration > 0) {
            if (s < videoEl.duration) videoEl.currentTime = s;
          } else {
            videoEl.currentTime = s;
          }
        } catch {}
      }
    };

    if (Hls.isSupported()) {
      hlsRef.current = new Hls();
      hlsRef.current.loadSource(videoUrl);
      hlsRef.current.attachMedia(videoEl);

      hlsRef.current.on(Hls.Events.MANIFEST_PARSED, () => {
        const availableQualities = hlsRef.current?.levels.map((l) => l.height) || [];
        defaultOptions.quality = {
          default: 720,
          options: availableQualities,
          forced: true,
          onChange: updateQuality,
        };
        defaultOptions.i18n = { qualityLabel: { 0: "Auto" } };

        playerRef.current = new Plyr(videoEl, defaultOptions);
        const onLoadedMetadata = () => setStartTime();
        const onCanPlay = () => setIsReady(true);
        videoEl.addEventListener("loadedmetadata", onLoadedMetadata);
        videoEl.addEventListener("canplay", onCanPlay, { once: true });
        // Cleanup on destroy
        playerRef.current?.on?.("destroyed", () => {
          videoEl.removeEventListener("loadedmetadata", onLoadedMetadata);
        });
      });

      hlsRef.current.on(Hls.Events.ERROR, (event, data) => {
        if (data.fatal) {
          switch (data.type) {
            case Hls.ErrorTypes.NETWORK_ERROR:
              hlsRef.current?.destroy();
              hlsRef.current = new Hls();
              hlsRef.current.loadSource(videoUrl);
              hlsRef.current.attachMedia(videoEl);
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
      videoEl.src = videoUrl;
      playerRef.current = new Plyr(videoEl, defaultOptions);
      const onLoadedMetadata = () => setStartTime();
      const onCanPlay = () => setIsReady(true);
      videoEl.addEventListener("loadedmetadata", onLoadedMetadata);
      videoEl.addEventListener("canplay", onCanPlay, { once: true });
    }

    return () => {
      playerRef.current?.destroy?.();
      playerRef.current = null;
      hlsRef.current?.destroy?.();
      hlsRef.current = null;
      setIsReady(false);
    };
  }, [isVideo, videoUrl, startAtSeconds]);

  // Initialize Plyr/HLS for audio when available
  useEffect(() => {
    const audioEl = audioRef.current;
    if (!isAudio || !audioUrl || !audioEl || typeof window === "undefined") return;

    // Cleanup previous audio instance
    audioPlayerRef.current?.destroy?.();
    audioHlsRef.current?.destroy?.();
    audioPlayerRef.current = null;
    audioHlsRef.current = null;

    const isHlsAudio = /\.m3u8(\?.*)?$/.test(audioUrl);

    const setStartTime = () => {
      if (!audioEl) return;
      const s = startAtSeconds;
      if (s > 0) {
        try {
          if (!isNaN(audioEl.duration) && audioEl.duration > 0) {
            if (s < audioEl.duration) audioEl.currentTime = s;
          } else {
            audioEl.currentTime = s;
          }
        } catch {}
      }
    };

    if (isHlsAudio && Hls.isSupported()) {
      audioHlsRef.current = new Hls();
      audioHlsRef.current.loadSource(audioUrl);
      audioHlsRef.current.attachMedia(audioEl);
    } else {
      // For MP3 or browsers with native HLS
      audioEl.src = audioUrl;
    }

    const audioOptions: any = {
      controls: ["play", "progress", "current-time", "duration", "mute", "volume"],
      clickToPlay: true,
      seekTime: 10,
    };

    audioPlayerRef.current = new Plyr(audioEl, audioOptions);

    // Set start time once metadata is available
    const onLoadedMetadata = () => setStartTime();
    audioEl.addEventListener("loadedmetadata", onLoadedMetadata);

    return () => {
      audioPlayerRef.current?.destroy?.();
      audioPlayerRef.current = null;
      audioHlsRef.current?.destroy?.();
      audioHlsRef.current = null;
      audioEl.removeEventListener("loadedmetadata", onLoadedMetadata);
    };
  }, [isAudio, audioUrl, startAtSeconds]);

  const fetchComments = async (opts?: { page?: number; append?: boolean }) => {
    if (!data?._id) return;
    try {
      const pageToLoad = opts?.page ?? 1;
      if (!opts?.append) setCommentsLoading(true);
      const resp = await getCommentsApi({
        podcastId: data?._id,
        page: pageToLoad,
        limit: COMMENTS_LIMIT,
      });
      console.log(resp, "resp");
      setTotalComments(resp?.data?.totalRecords || 0);
      const list =
        resp?.data?.data?.list ||
        resp?.data?.data?.comments ||
        resp?.data?.data ||
        [];
      const normalized = Array.isArray(list) ? list : [];
      if (opts?.append) {
        setComments((prev) => [...prev, ...normalized]);
      } else {
        setComments(normalized);
      }
      setHasMoreComments(normalized.length >= COMMENTS_LIMIT);
      setCommentsPage(pageToLoad);
    } catch (error) {
      console.log(error);
    } finally {
      setCommentsLoading(false);
    }
  };

  useEffect(() => {
    fetchComments();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [data?._id]);

  const onAddComment = async () => {
    const content = commentText.trim();
    if (!content || !data?._id) return;
    
    // Check if user is logged in
    const isLoggedIn = getItem("loggedIn") || false;
    if (!isLoggedIn) {
      // Show toast notification
      toast.error("Please login first to comment");
      return;
    }
    
    const userDetails = (getItem("userDetails") as {
      name: string;
      image: string;
    }) || { name: "", email: "", image: "" };
    try {
      const resp = await addCommentApi({ podcastId: data?._id, text: content });
      const created = resp?.data?.data;
      if (created) {
        setComments((prev) => [
          ...prev,
          {
            ...created,
            userId: { name: userDetails.name, image: userDetails.image },
          },
        ]);
      }
      setCommentText("");
    } catch (error) {
      console.log(error);
    }
  };

  const likeUnlikePodcast = async () => {
    if (!data?._id) return;
    try {
      const resp = await likeUnlikePodcastApi({ _id: data._id });
      
        // If API response doesn't have isLiked, toggle manually
        const newIsLiked = !data.isLiked;
        data.isLiked = newIsLiked;
        
        if (newIsLiked) {
          // User liked it, so increase count
          const newCount = (likesCount || 0) + 1;
          data.likes = newCount;
          setLikesCount(newCount);
        } else {
          // User unliked it, so decrease count
          const newCount = Math.max(0, (likesCount || 0) - 1);
          data.likes = newCount;
          setLikesCount(newCount);
        }
    } catch (error) {
      console.log(error);
    }
  };

  const openShareModal = () => {
    setIsShareModalOpen(true);
  };

  const closeShareModal = () => {
    setIsShareModalOpen(false);
  };

  let displayDuration;

  const durationSec = Number(data?.duration) || 0;
  if (durationSec < 60) {
    displayDuration = `${Math.round(durationSec)} sec`;
  } else {
    displayDuration = `${Math.round(
      durationSec / 60
    )} min`;
  }

  return (
    <div>
      <div className="container mx-auto px-4 md:px-6 xl:px-0 my-24">
        {/* top section start */}
        <div className="flex flex-col sm:flex-row mb-6 sm:items-center gap-4">
          <div className="flex-1 space-y-2">
            <h2 className="capitalize text-2xl md:text-4xl text-[#111111] font-medium font-pepi">
              {data.title}
            </h2>
            <div className="flex items-center text-sm text-gray-500 dark:text-gray-300 gap-2">
              <svg
                width="18"
                height="18"
                viewBox="0 0 20 20"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M10.0007 19.1667C4.93804 19.1667 0.833984 15.0626 0.833984 10C0.833984 4.93743 4.93804 0.833374 10.0007 0.833374C15.0632 0.833374 19.1673 4.93743 19.1673 10C19.1673 15.0626 15.0632 19.1667 10.0007 19.1667ZM10.0007 17.3334C14.0508 17.3334 17.334 14.0501 17.334 10C17.334 5.94995 14.0508 2.66671 10.0007 2.66671C5.95056 2.66671 2.66732 5.94995 2.66732 10C2.66732 14.0501 5.95056 17.3334 10.0007 17.3334ZM10.9173 10H14.584V11.8334H9.08398V5.41671H10.9173V10Z"
                  fill="#0F431F"
                />
              </svg>

              <span className="text-[#111111] text-base block">
                {displayDuration || ""}
              </span>
            </div>
          </div>
          {/* <div>
            <div className="flex items-center text-sm text-gray-500 dark:text-gray-300 gap-2">
              <svg
                width="15"
                height="16"
                viewBox="0 0 15 16"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M7.42742 0C7.72722 0 8.00138 0.169417 8.13548 0.437625L8.70833 1.58333H13.4583C13.8956 1.58333 14.25 1.93778 14.25 2.375V11.0833C14.25 11.5206 13.8956 11.875 13.4583 11.875H8.40592C8.10611 11.875 7.83196 11.7056 7.69785 11.4374L7.125 10.2917H1.58333V15.0417H0V0H7.42742ZM6.93809 1.58333H1.58333V8.70833H8.10358L8.89525 10.2917H12.6667V3.16667H7.72975L6.93809 1.58333Z"
                  fill="#111111"
                />
              </svg>
              <a
                href="javascript://"
                className="text-[#111111] text-base block underline transition-colors duration-300 hover:text-[#0F431F]"
              >
                {t("UPDATE.PODCAST_DETAIL_PAGE.REPORT_AN_ISSUE")}
              </a>
            </div>
          </div> */}
        </div>

        {/* Media (Video, Audio, or Image) */}
        {isVideo && videoUrl ? (
          <div className="relative w-full h-[215px] md:h-[400px] overflow-hidden rounded-[20px] bg-black">
            {!isReady && <VideoLoader />}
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
              autoPlay
              poster={poster}
            />
            {!isReady && <div className="absolute inset-0 bg-black" />}
          </div>
        ) : isAudio && audioUrl ? (
          <div>
            <div>
              <img
                className="w-full h-[215px] md:h-[400px] object-fit rounded-[20px]"
                src={poster || podcastImg.src}
                alt="Podcast Thumbnail"
              />
            </div>
            <div className="mt-3">
              <audio
                key={audioUrl}
                ref={audioRef}
                controls
                preload="metadata"
                className="w-full"
              >
                <source src={audioUrl} />
              </audio>
            </div>
          </div>
        ) : (
          <div>
            <Image
              className="w-full h-[215px] md:h-[400px] object-fit rounded-[20px]"
              src={podcastImg}
              alt="Podcast Img"
            />
          </div>
        )}

        <div className="flex justify-between mt-4">
          <div>
            <div>
              <div className="inline-flex items-center cursor-pointer" onClick={likeUnlikePodcast}>
               {data?.isLiked ? (
               <span>{LikeIconGreen}</span>
             ) : (
               <Image
                 src={likeIcon}
                 alt="Like Icon"
               />
             )}
                 <span className={`text-base ps-2 transition-colors duration-200 text-[#111111]}`}>
                  {likesCount}
                </span>
              </div>
              <div className="inline-flex items-center ps-6">
                <span>
                  <Image src={chatIcon} alt="Chat Icon" />
                </span>
                <span className="text-[#111111] text-base ps-2">
                  {data?.totalComments}
                </span>
              </div>
            </div>
          </div>
          <div>
            <div className="inline-flex items-center cursor-pointer hover:opacity-80 transition-opacity" onClick={openShareModal}>
              <span>
                <Image src={shareIcon} alt="Share Icon" />
              </span>
              <span className="text-[#111111] text-base ps-2">Share</span>
            </div>
          </div>
        </div>
        <div
          className={`mt-3 text-[#696E6A] text-base space-y-4`}
          dangerouslySetInnerHTML={{ __html: data?.description }}
        />
        {/* top section end */}

        {/* Educator section start */}
        <div className="mt-10">
          <h2 className="capitalize text-2xl text-[#111111] font-medium font-pepi mb-3">
            {t("UPDATE.PODCAST_DETAIL_PAGE.EDUCATOR")}
          </h2>

          <Educator data={data} detail={false} setTotalsReviews={setTotalsReviews}/>
        </div>

        {/* Educator section end */}

        {/* Comment section start */}
        <div className="mt-10">
          <h2 className="capitalize text-2xl text-[#111111] font-medium font-pepi mb-3">
            {t("UPDATE.PODCAST_DETAIL_PAGE.COMMENTS")} ({totalComments})
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {commentsLoading && (
              <>
                {Array.from({ length: 4 }).map((_, i) => (
                  <div
                    key={i}
                    className="flex border border-[#D6DCD8] p-5 rounded-[10px] gap-[12px] animate-pulse"
                  >
                    <div>
                      <div className="w-[60px] h-[60px] rounded-full bg-gray-200" />
                    </div>
                    <div className="flex-1 space-y-2">
                      <div className="h-5 w-2/5 bg-gray-200 rounded" />
                      <div className="h-4 w-full bg-gray-200 rounded" />
                      <div className="h-4 w-3/4 bg-gray-200 rounded" />
                    </div>
                  </div>
                ))}
              </>
            )}
            {!commentsLoading && comments.length === 0 && (
              <div className="text-center text-sm text-[#696E6A] col-span-2">
                {t("UPDATE.PODCAST_DETAIL_PAGE.NO_COMMENTS")}
              </div>
            )}
            {!commentsLoading &&
              comments.map((c: any, idx: number) => (
                <div
                  key={c?._id || idx}
                  className="flex border border-[#D6DCD8] p-5 rounded-[10px] gap-[12px]"
                >
                  <div>
                    {c?.userId?.image ? (
                      <img
                        className="w-[60px] h-[60px] object-cover rounded-full"
                        src={c?.userId?.image}
                        alt="User Avatar"
                      />
                    ) : (
                      <div className="w-[60px] h-[60px] bg-[#0F431F] rounded-full flex items-center justify-center">
                        <span className="text-white text-xl font-semibold">
                          {c?.userId?.name?.charAt(0)?.toUpperCase() || 'U'}
                        </span>
                      </div>
                    )}
                  </div>
                  <div className="flex-1">
                    <h5 className="text-[18px] text-[#0F431F] font-semibold mb-1">
                      {c?.userId?.name || "User"}
                    </h5>
                    <p className="text-base text-[#111111] font-medium">
                      {c?.text || c?.text}
                    </p>
                  </div>
                </div>
              ))}
          </div>
          {!commentsLoading && hasMoreComments && (
            <div className="mt-6 flex justify-center">
              <button
                onClick={() =>
                  fetchComments({ page: commentsPage + 1, append: true })
                }
                className="px-4 py-2 border border-[#D6DCD8] rounded-md text-sm hover:bg-gray-50"
              >
                {t("UPDATE.PODCAST_DETAIL_PAGE.SEE_MORE")}
              </button>
            </div>
          )}
          <div className="flex pb-2 mt-8">
            <input
              className="flex-1 border border-[#D6DCD8] rounded-[5px] p-4 h-[50px] placeholder:text-[14px] placeholder:text-[#696E6A] focus:outline-none focus:ring-2 focus:ring-primary"
              type="text"
              placeholder={t("UPDATE.PODCAST_DETAIL_PAGE.COMMENT_PLACEHOLDER")}
              value={commentText}
              onChange={(e) => setCommentText(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") onAddComment();
              }}
            />
            <button
              onClick={onAddComment}
              className="ms-2 bg-[#0F431F] rounded-[5px] w-[50px] h-[50px] flex justify-center hover:bg-primary/90 transition-colors duration-300"
            >
              <Image src={enterChatIcon} alt="Enter Chat Icon" />
            </button>
          </div>
        </div>
        {/* Comment section end */}
      </div>
      <JoinForFreeToday />
      
      {/* Share Modal */}
      <ShareModal
        isOpen={isShareModalOpen}
        onClose={closeShareModal}
        podcastTitle={data?.title || ""}
        podcastUrl={typeof window !== 'undefined' ? window.location.href : ""}
        podcastDescription={data?.description ? data.description.replace(/<[^>]*>/g, '').substring(0, 150) + '...' : ""}
      />
    </div>
  );
};

export default PodcastDetailPage;
