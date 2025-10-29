"use client";
import React from "react";

const VideoLoader = () => {
  return (
    <div className="absolute inset-0 bg-black flex items-center justify-center z-10">
      <div className="flex flex-col items-center gap-4">
        {/* Spinner */}
        <div className="relative">
          <div className="w-12 h-12 border-4 border-gray-300 border-t-gray-300 rounded-full animate-spin"></div>
        </div>
      </div>
    </div>
  );
};

export default VideoLoader;
