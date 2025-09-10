"use client";
import { useEffect, useRef, useState } from "react";
import Hls from "hls.js";
import Image from "next/image";

export default function PromoVideo({
  src,
  thumbnail,
  videoBtn,
}: {
  src?: string;
  thumbnail?: string;
  videoBtn: string;
}) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    if (!src || !videoRef.current) return;

    if (videoRef.current.canPlayType("application/vnd.apple.mpegurl")) {
      // ✅ Safari (native HLS support)
      videoRef.current.src = src;
    } else if (Hls.isSupported()) {
      // ✅ Other browsers
      const hls = new Hls();
      hls.loadSource(src);
      hls.attachMedia(videoRef.current);

      return () => {
        hls.destroy();
      };
    }
  }, [src]);

  const handlePlay = () => {
    if (videoRef.current) {
      videoRef.current.play();
      setIsPlaying(true);
    }
  };

  return (
    <div className="relative w-full h-full">
      {thumbnail ? (
        <>
          {" "}
          <img
            key={thumbnail}
            src={thumbnail}
            alt="Img Icon"
            className="w-full h-full object-cover rounded-[10px]"
          />{" "}
          {/* Overlay Icon */}{" "}
          <div className="absolute inset-0 flex items-center justify-center">
            {" "}
            <Image
              src={videoBtn}
              alt="Play Icon"
              className="w-12 h-12 opacity-80"
            />{" "}
          </div>{" "}
        </>
      ) : src ? (
        <>
          <video
            ref={videoRef}
            className="w-full h-full object-cover rounded-[10px]"
            controls={isPlaying} // show controls only after play
          />

          {!isPlaying && (
            <div
              className="absolute inset-0 flex items-center justify-center cursor-pointer bg-black/40 rounded-[10px]"
              onClick={handlePlay}
            >
              <Image
                src={videoBtn}
                alt="Play Icon"
                className="w-12 h-12 opacity-80"
              />
            </div>
          )}
        </>
      ) : (
        <Image src={videoBtn} alt="Img Icon" />
      )}
    </div>
  );
}
