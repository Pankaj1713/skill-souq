"use client";

import dynamic from "next/dynamic";
import { Suspense } from "react";

// Dynamically import the Video component with no SSR
const Video = dynamic(() => import("./Video"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-[215px] md:h-[400px] bg-black rounded-lg flex items-center justify-center">
      <div className="text-white">Loading video player...</div>
    </div>
  ),
});

const VideoWrapper = (props: any) => {
  return (
    <Suspense fallback={
      <div className="w-full h-[215px] md:h-[400px] bg-black rounded-lg flex items-center justify-center">
        <div className="text-white">Loading video player...</div>
      </div>
    }>
      <Video {...props} />
    </Suspense>
  );
};

export default VideoWrapper;
