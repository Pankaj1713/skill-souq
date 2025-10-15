"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import socketServices from "@/lib/services/SocketServices";
import Cookies from "js-cookie";
import { useLocalSetItem } from "@/lib/localStorage";
import useTranslation from "@/hooks/useTranslation";


interface LiveStreamData {
  _id: string;
  instructorId: {
    _id: string;
    name: string;
    image: string | null;
    bio: string | null;
  };
  channelName: string;
  isLive: boolean;
  isScheduled: boolean;
  rtcToken: string;
  appId: string;
  expireAt: string;
  uid: number;
  agoraRole: number;
  expire: boolean;
  notifiedBeforeStart: boolean;
  users: any[];
  createdAt: string;
  updatedAt: string;
  __v: number;
}

const Live = () => {
    const { t } = useTranslation();

  const router = useRouter();
  const setLocalItem = useLocalSetItem();
  const [liveStreams, setLiveStreams] = useState<LiveStreamData[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const token = Cookies.get("token");
    if (!token) {
      setError("Authentication required");
      setLoading(false);
      return;
    }

    // Initialize socket connection
    socketServices.initializeSocket(
      token,
      () => {
        console.log("Socket connected for live streams");
        setLoading(false);
      },
      () => {
        console.log("Socket disconnected");
        setError("Connection lost");
      }
    );

    // Listen for live stream data
    socketServices.on("live", (data: { data: LiveStreamData[] }) => {
      console.log("Received live streams:", data);
      console.log("Number of streams:", data.data?.length || 0);
      setLiveStreams(data.data || []);
      setLoading(false);
      setError(null);
    });

    // Cleanup on unmount
    return () => {
      socketServices.removeListener("live");
    };
  }, []);

  const handleJoinLiveStream = (stream: LiveStreamData) => {
    // Store session ID in localStorage
    setLocalItem("currentSessionId", stream._id);
    
    // Navigate to live streaming page with channel name
    router.push(`/live-streaming/${stream.channelName}`);
  };

  const getDefaultAvatar = (name: string) => {
    // Generate a simple avatar based on name initials
    const initials = name
      .split(" ")
      .map((word) => word.charAt(0))
      .join("")
      .toUpperCase()
      .slice(0, 2);

    return `https://ui-avatars.com/api/?name=${initials}&background=random&color=fff&size=100`;
  };

  if (loading) {
    return (
      <div className="bg-backgroundColor mb-12 py-12">
        <div className="container mx-auto px-4 md:px-6 xl:px-0">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            {t('UPDATE.LIVE.TITLE')}
          </h2>
          <div className="flex items-center justify-center py-8">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
            <span className="ml-2 text-gray-600">{t('UPDATE.LIVE.LOADING')}</span>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-backgroundColor mb-12 py-12">
        <div className="container mx-auto px-4 md:px-6 xl:px-0">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            {t('UPDATE.LIVE.TITLE')}
          </h2>
          <div className="flex items-center justify-center py-8">
            <div className="text-red-600 text-center">
              <p className="text-lg font-medium">{t('UPDATE.LIVE.ERROR')}</p>
              <p className="text-sm text-gray-500 mt-1">{error}</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (liveStreams.length === 0) {
    return (
      <div className="bg-backgroundColor mb-12 py-12">
        <div className="container mx-auto px-4 md:px-6 xl:px-0 ">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            {t('UPDATE.LIVE.TITLE')}
          </h2>
          <div className="flex items-center justify-center py-8">
            <div className="text-gray-500 text-center">
              <p className="text-lg font-medium">{t('UPDATE.LIVE.NO_LIVE')}</p>
              <p className="text-sm mt-1">{t('UPDATE.LIVE.CHECK_BACK')}</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-backgroundColor mb-12 py-12">
      <div className="container mx-auto px-4 md:px-6 xl:px-0">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">
          {t('UPDATE.LIVE.TITLE')}
        </h2>

        <div className="relative">
          <div className="flex overflow-x-auto scrollbar-hide space-x-6 pb-4" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
            {liveStreams.map((stream) => (
               <div
                 key={stream._id}
                 className="flex-shrink-0 w-40 cursor-pointer group"
                 onClick={() => handleJoinLiveStream(stream)}
               >
                 <div className="relative bg-transparent transition-transform duration-200 group-hover:scale-105 flex flex-col items-center">
                   {/* Circular Profile Image Container */}
                   <div className="relative w-32 h-32 mb-3">
                     <div className="w-full h-full rounded-full border-4 border-[#FF4242] p-2 bg-gray-100">
                       <img
                         src={
                           stream.instructorId.image ||
                           getDefaultAvatar(stream.instructorId.name)
                         }
                         alt={stream.instructorId.name}
                         className="w-full h-full object-cover rounded-full"
                         onError={(e) => {
                           const target = e.target as HTMLImageElement;
                           target.src = getDefaultAvatar(stream.instructorId.name);
                         }}
                       />
                     </div>
                     
                     {/* Viewers Count (if available) */}
                     {stream.users && stream.users.length > 0 && (
                       <div className="absolute -top-1 -right-1">
                         <div className="bg-black bg-opacity-75 text-white px-2 py-1 rounded-full text-xs">
                           {stream.users.length}
                         </div>
                       </div>
                     )}
                   </div>

                   {/* Live Badge */}
                   <div className="mb-3 -mt-7 z-10">
                     <div className="bg-[#FF4242] text-white px-1 py-1 rounded-lg text-sm font-bold shadow-lg">
                       {t('UPDATE.LIVE.LIVE')}
                     </div>
                   </div>

                   {/* Instructor Name */}
                   <div className="text-center">
                     <h3 className="font-bold text-gray-900 text-lg">
                       {stream.instructorId.name}
                     </h3>
                   </div>

                   {/* Hover Overlay */}
                   <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-10 transition-all duration-200 rounded-lg flex items-center justify-center">
                     <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                       <div className="bg-white text-gray-900 px-4 py-2 rounded-full text-sm font-medium shadow-lg">
                         {t('UPDATE.LIVE.JOIN')}
                       </div>
                     </div>
                   </div>
                 </div>
              </div>
            ))}
          </div>
        </div>

        {/* Custom scrollbar styles */}
        <style jsx>{`
          .scrollbar-hide {
            -ms-overflow-style: none;
            scrollbar-width: none;
          }
          .scrollbar-hide::-webkit-scrollbar {
            display: none;
          }
          .line-clamp-2 {
            display: -webkit-box;
            -webkit-line-clamp: 2;
            -webkit-box-orient: vertical;
            overflow: hidden;
          }
        `}</style>
      </div>
    </div>
  );
};

export default Live;
