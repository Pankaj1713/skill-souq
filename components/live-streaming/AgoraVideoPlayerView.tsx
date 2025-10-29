"use client";

import React, { useState, useEffect, useRef } from "react";
import { toast } from "sonner";
import { useRouter } from "next/navigation";

import { useAgoraLive } from "@/hooks/useAgoraLive";
import { UserRole } from "@/lib/agoraConfig";
import VideoControls from "./VideoControls";
import socketServices from "@/lib/services/SocketServices";
import { useLocalGetItem } from "@/lib/localStorage";

interface AgoraVideoPlayerProps {
  channelName?: string;
  token?: string;
  uid?: string | number;
  role?: UserRole;
  onEndLive?: () => void;
  shouldEndStream?: boolean; // New prop to trigger stream end
  count?: number;
}

const AgoraVideoPlayerView: React.FC<AgoraVideoPlayerProps> = ({
  channelName,
  token,
  uid,
  role = UserRole.HOST,
  onEndLive,
  shouldEndStream = false,
  count,
}) => {
  const router = useRouter();
  const getLocalItem = useLocalGetItem();
  const localVideoRef = useRef<HTMLDivElement>(null);
  const [isClient, setIsClient] = useState(false);
  const [audioEnabled, setAudioEnabled] = useState(false);
  const videoPlayedRef = useRef<Set<string>>(new Set());
  const remoteVideoRefs = useRef<Map<string, HTMLDivElement>>(new Map());
  const {
    isJoined,
    isStreaming,
    isVideoEnabled,
    isAudioEnabled,
    connectionState,
    localVideoTrack,
    remoteUsers,
    error,
    joinChannel,
    leaveChannel,
    startStreaming,
    stopStreaming,
    toggleVideo,
    toggleAudio,
    switchCamera,
  } = useAgoraLive({
    channelName,
    token,
    uid,
    role,
  });

  // Check if we're on the client side
  useEffect(() => {
    setIsClient(typeof window !== "undefined");
  }, []);

  // Handle remote video playback for audience
  useEffect(() => {
    if (role === UserRole.AUDIENCE && remoteUsers.length > 0 && isClient) {
      const instructor = remoteUsers.find((user) => user.videoTrack);

      if (instructor && instructor.videoTrack) {
        const videoKey = `video-${instructor.uid}`;
        const videoElement = remoteVideoRefs.current.get(videoKey);

        if (videoElement) {
          const playVideo = () => {
            try {
              instructor.videoTrack.play(videoElement);
              videoPlayedRef.current.add(videoKey);
            } catch (error) {
              return false;
            }
            return true;
          };

          // Try to play immediately
          if (!playVideo()) {
            // Retry after a short delay
            setTimeout(() => {
              if (!playVideo()) {
                // Final retry after longer delay
                setTimeout(() => {
                  playVideo();
                }, 2000);
              }
            }, 1000);
          }
        }
      }
    }
  }, [remoteUsers, role, isClient]);

  // Periodic video health check
  useEffect(() => {
    if (role === UserRole.AUDIENCE && remoteUsers.length > 0 && isClient) {
      const healthCheckInterval = setInterval(() => {
        const instructor = remoteUsers.find((user) => user.videoTrack);
        if (instructor && instructor.videoTrack) {
          const videoKey = `video-${instructor.uid}`;
          const videoElement = remoteVideoRefs.current.get(videoKey);

          if (videoElement && videoPlayedRef.current.has(videoKey)) {
            // Check if video element has any content
            const hasVideoContent =
              videoElement.children.length > 0 ||
              videoElement.querySelector("video") ||
              videoElement.querySelector("canvas");

            if (!hasVideoContent) {
              videoPlayedRef.current.delete(videoKey);
              setAudioEnabled((prev) => prev);
            }
          }
        }
      }, 5000); // Check every 5 seconds

      return () => clearInterval(healthCheckInterval);
    }
  }, [remoteUsers, role, isClient]);

  // Handle remote audio playback for audience
  useEffect(() => {
    if (
      role === UserRole.AUDIENCE &&
      remoteUsers.length > 0 &&
      isClient &&
      audioEnabled
    ) {
      const instructor =
        remoteUsers.find((user) => user.audioTrack) || remoteUsers[0];

      if (instructor && instructor.audioTrack) {
        try {
          instructor.audioTrack.play();
        } catch (error) {
          console.error("Failed to play remote audio:", error);
        }
      }
    }
  }, [remoteUsers, role, isClient, audioEnabled]);

  // Auto-join channel when component mounts and client is ready
  useEffect(() => {
    if (isClient && !isJoined && channelName) {
      const timer = setTimeout(() => {
        joinChannel();
      }, 1500); // Increased delay to ensure proper initialization

      return () => clearTimeout(timer);
    }
  }, [isClient, isJoined, channelName, token, role, joinChannel]);

  // Auto-start streaming when joined with valid token (for hosts)
  useEffect(() => {
    if (
      isClient &&
      isJoined &&
      !isStreaming &&
      role === UserRole.HOST &&
      token
    ) {
      // Add a small delay to ensure everything is ready
      const timer = setTimeout(() => {
        startStreaming();
      }, 500);

      return () => clearTimeout(timer);
    }
  }, [isClient, isJoined, isStreaming, role, token, startStreaming]);

  // Handle external stream end trigger
  useEffect(() => {
    if (shouldEndStream && isStreaming) {
      handleEndLive();
    }
  }, [shouldEndStream, isStreaming]);

  // Handle video playback when track is available and enabled
  useEffect(() => {
    if (
      localVideoTrack &&
      localVideoRef.current &&
      isClient &&
      isVideoEnabled
    ) {
      try {
        localVideoTrack.play(localVideoRef.current);
      } catch (error) {
        console.error("Failed to play local video:", error);
      }
    } else if (localVideoTrack && !isVideoEnabled) {
      // Stop the video track when camera is disabled
      try {
        localVideoTrack.stop();
      } catch (error) {
        console.error("Failed to stop local video:", error);
      }
    }
  }, [localVideoTrack, isClient, isVideoEnabled]);

  // Cleanup video track when component unmounts or track changes
  useEffect(() => {
    return () => {
      if (localVideoTrack) {
        try {
          localVideoTrack.stop();
        } catch (error) {
          console.error("Error stopping video track:", error);
        }
      }

      // Cleanup remote video refs
      remoteVideoRefs.current.clear();
      videoPlayedRef.current.clear();
    };
  }, [localVideoTrack]);

  // Handle end live
  const handleEndLive = async () => {
    try {
      await stopStreaming();
      await leaveChannel();
      if (onEndLive) {
        onEndLive();
      }
    } catch (error) {
      console.error("Error ending live stream:", error);
    }
  };

  // Handle leave session
  const handleLeaveSession = async () => {

    console.log("handleLeaveSession");
    try {
      const sessionId = getLocalItem("currentSessionId") as string;
      
      if (sessionId) {
        socketServices.emit("leave_session", { sessionId });
        toast.success("Left live session");
        router.push("/");
      }

    } catch (error) {
      console.error("error");
    }
  };

  // Show loading state until client-side rendering is ready
  if (!isClient) {
    return (
      <div className="w-full h-screen bg-black flex items-center justify-center">
        <div className="text-center text-white">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-white mx-auto mb-4"></div>
          <p className="text-lg">Initializing video player...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="relative w-full h-screen bg-black">
      {/* Cross Icon - Leave Session */}
      <div className="absolute top-4 left-4 text-whiterounded-lg z-10">
        <button 
          onClick={handleLeaveSession}
          className="text-white transition-colors cursor-pointer flex items-center justify-center hover:bg-opacity-70"
          title="Leave Session"
        >
          <svg 
            className="w-6 h-6" 
            fill="none" 
            stroke="currentColor" 
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>

      <div className="absolute top-4 right-4 flex flex-col gap-2 z-10">
        <button
          onClick={() => setAudioEnabled(true)}
          className="bg-[#FF4242] hover:bg-red-600 text-white px-3 py-2 rounded-lg flex items-center gap-2 transition-colors"
        >
          <svg
            width="19"
            height="19"
            viewBox="0 0 19 19"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M0.935547 9.5C1.68012 5.44648 5.23151 2.375 9.50032 2.375C13.7691 2.375 17.3205 5.44648 18.065 9.5C17.3205 13.5535 13.7691 16.625 9.50032 16.625C5.23151 16.625 1.68012 13.5535 0.935547 9.5ZM9.50032 13.4583C11.6864 13.4583 13.4587 11.6861 13.4587 9.5C13.4587 7.31388 11.6864 5.54167 9.50032 5.54167C7.31416 5.54167 5.54195 7.31388 5.54195 9.5C5.54195 11.6861 7.31416 13.4583 9.50032 13.4583ZM9.50032 11.875C8.18861 11.875 7.12529 10.8117 7.12529 9.5C7.12529 8.18829 8.18861 7.125 9.50032 7.125C10.812 7.125 11.8753 8.18829 11.8753 9.5C11.8753 10.8117 10.812 11.875 9.50032 11.875Z"
              fill="white"
            />
          </svg>

          <span className="text-sm">{count}</span>
        </button>
      </div>

      {/* Main Video Display */}
      <div className="w-full h-full flex items-center justify-center">
        {role === UserRole.HOST ? (
          // Host view - show local video
          localVideoTrack && isVideoEnabled ? (
            <div
              key={`video-${isVideoEnabled}`}
              ref={localVideoRef}
              id="local-video"
              className="w-full h-full bg-gray-900"
              style={{
                position: "relative",
                minHeight: "100%",
                minWidth: "100%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            />
          ) : (
            <div className="w-full h-full bg-gray-900 flex items-center justify-center">
              <div className="text-center text-white">
                {localVideoTrack && !isVideoEnabled && (
                  <>
                    <div className="relative mb-6">
                      {/* Camera off icon with animation */}
                      <div className="w-24 h-24 mx-auto bg-gray-700 rounded-full flex items-center justify-center mb-4 relative">
                        <svg
                          className="w-12 h-12 text-gray-400"
                          fill="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path d="M17 10.5V7c0-.55-.45-1-1-1H4c-.55 0-1 .45-1 1v10c0 .55.45 1 1 1h12c.55 0 1-.45 1-1v-3.5l4 4v-11l-4 4zM14 13h-3v3H9v-3H6v-2h3V8h2v3h3v2z" />
                        </svg>
                        {/* Red slash overlay */}
                        <div className="absolute inset-0 flex items-center justify-center">
                          <div className="w-16 h-1 bg-red-500 transform rotate-45"></div>
                        </div>
                      </div>
                    </div>
                    <p className="text-lg font-medium">Camera is off</p>
                    <p className="text-sm text-gray-400">
                      Click the camera button to turn it on
                    </p>
                  </>
                )}
              </div>
            </div>
          )
        ) : (
          // Audience view - show instructor's video
          (() => {
            const instructorWithVideo = remoteUsers.find(
              (user) => user.videoTrack
            );

            if (instructorWithVideo) {
              return (
                <div className="w-full h-full relative">
                  <div
                    key={`remote-video-${instructorWithVideo.uid}`}
                    ref={(el) => {
                      if (el) {
                        remoteVideoRefs.current.set(
                          `video-${instructorWithVideo.uid}`,
                          el
                        );
                      }
                    }}
                    id={`remote-video-${instructorWithVideo.uid}`}
                    className="w-full h-full bg-gray-900"
                    style={{
                      position: "relative",
                      minHeight: "100%",
                      minWidth: "100%",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      overflow: "hidden",
                    }}
                  />

                  {/* Control Buttons */}
                  <div className="absolute top-4 right-20 flex flex-col gap-2">
                    {/* Enable Audio Button */}
                    {!audioEnabled && (
                      <button
                        onClick={() => setAudioEnabled(true)}
                        className="bg-primary hover:bg-red-600 text-white px-3 py-2 rounded-lg flex items-center gap-2 transition-colors"
                      >
                        <svg
                          className="w-4 h-4"
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <path
                            fillRule="evenodd"
                            d="M9.383 3.076A1 1 0 0110 4v12a1 1 0 01-1.707.707L4.586 13H2a1 1 0 01-1-1V8a1 1 0 011-1h2.586l3.707-3.707a1 1 0 011.09-.217zM14.657 2.929a1 1 0 011.414 0A9.972 9.972 0 0119 10a9.972 9.972 0 01-2.929 7.071 1 1 0 01-1.414-1.414A7.971 7.971 0 0017 10c0-2.21-.894-4.208-2.343-5.657a1 1 0 010-1.414zm-2.829 2.828a1 1 0 011.415 0A5.983 5.983 0 0115 10a5.984 5.984 0 01-1.757 4.243 1 1 0 01-1.415-1.415A3.984 3.984 0 0013 10a3.983 3.983 0 00-1.172-2.828 1 1 0 010-1.415z"
                            clipRule="evenodd"
                          />
                        </svg>
                        <span className="text-sm">Audio</span>
                      </button>
                    )}
                  </div>
                </div>
              );
            } else {
              // Check if instructor is connected but camera is off
              const instructor = remoteUsers.find((user) => user.uid);

              if (instructor) {
                // Instructor is connected but camera is off
                return (
                  <div className="w-full h-full bg-gradient-to-br from-gray-800 to-gray-900 flex items-center justify-center relative">
                    <div className="text-center text-white">
                      <div className="relative mb-6">
                        {/* Camera off icon with animation */}
                        <div className="w-24 h-24 mx-auto bg-gray-700 rounded-full flex items-center justify-center mb-4 relative">
                          <svg
                            className="w-12 h-12 text-gray-400"
                            fill="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path d="M17 10.5V7c0-.55-.45-1-1-1H4c-.55 0-1 .45-1 1v10c0 .55.45 1 1 1h12c.55 0 1-.45 1-1v-3.5l4 4v-11l-4 4zM14 13h-3v3H9v-3H6v-2h3V8h2v3h3v2z" />
                          </svg>
                          {/* Red slash overlay */}
                          <div className="absolute inset-0 flex items-center justify-center">
                            <div className="w-16 h-1 bg-red-500 transform rotate-45"></div>
                          </div>
                        </div>
                      </div>

                      <h3 className="text-2xl font-semibold mb-2">
                        Instructor Camera Off
                      </h3>
                      <p className="text-gray-300 mb-4">
                        The instructor has turned off their camera
                      </p>
                      <div className="flex items-center justify-center gap-2 text-sm text-gray-400">
                        <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                        <span>Instructor is online</span>
                      </div>
                    </div>

                    {/* Enable Audio Button */}
                    {!audioEnabled && (
                      <div className="absolute top-4 right-20">
                        <button
                          onClick={() => setAudioEnabled(true)}
                          className="bg-primary hover:bg-red-600 text-white px-3 py-2 rounded-lg flex items-center gap-2 transition-colors"
                        >
                          <svg
                            className="w-4 h-4"
                            fill="currentColor"
                            viewBox="0 0 20 20"
                          >
                            <path
                              fillRule="evenodd"
                              d="M9.383 3.076A1 1 0 0110 4v12a1 1 0 01-1.707.707L4.586 13H2a1 1 0 01-1-1V8a1 1 0 011-1h2.586l3.707-3.707a1 1 0 011.09-.217zM14.657 2.929a1 1 0 011.414 0A9.972 9.972 0 0119 10a9.972 9.972 0 01-2.929 7.071 1 1 0 01-1.414-1.414A7.971 7.971 0 0017 10c0-2.21-.894-4.208-2.343-5.657a1 1 0 010-1.414zm-2.829 2.828a1 1 0 011.415 0A5.983 5.983 0 0115 10a5.984 5.984 0 01-1.757 4.243 1 1 0 01-1.415-1.415A3.984 3.984 0 0013 10a3.983 3.983 0 00-1.172-2.828 1 1 0 010-1.415z"
                              clipRule="evenodd"
                            />
                          </svg>
                          <span className="text-sm">Audio</span>
                        </button>
                      </div>
                    )}
                  </div>
                );
              } else {
                // No instructor connected yet
                return (
                  <div className="w-full h-full bg-gray-900 flex items-center justify-center">
                    <div className="text-center text-white">
                      <div className="text-6xl mb-4 animate-pulse">📹</div>
                      <p className="text-xl mb-2">Waiting for instructor...</p>
                      <p className="text-gray-400">
                        The live stream will start soon
                      </p>
                    </div>
                  </div>
                );
              }
            }
          })()
        )}
      </div>

      {/* Remote Users - Only show for hosts */}
      {role === UserRole.HOST && remoteUsers.length > 0 && (
        <div className="absolute top-4 right-4 space-y-2 z-10">
          {remoteUsers.map((user) => (
            <div
              key={user.uid}
              className="bg-black bg-opacity-50 text-white p-2 rounded-lg"
            >
              <div className="text-sm">User {user.uid}</div>
              {user.videoTrack && (
                <div
                  id={`remote-video-${user.uid}`}
                  className="w-32 h-24 bg-gray-700 rounded mt-2"
                />
              )}
            </div>
          ))}
        </div>
      )}

      {/* Video Controls */}
      {role === UserRole.HOST && (
        <VideoControls
          isStreaming={isStreaming}
          isVideoEnabled={isVideoEnabled}
          isAudioEnabled={isAudioEnabled}
          onStartStreaming={startStreaming}
          onStopStreaming={stopStreaming}
          onToggleVideo={toggleVideo}
          onToggleAudio={toggleAudio}
          onSwitchCamera={switchCamera}
          onEndLive={handleEndLive}
        />
      )}

      {/* Loading State - only show when not joined and not streaming */}
      {!isJoined && !localVideoTrack && (
        <div className="absolute inset-0 bg-black bg-opacity-75 flex items-center justify-center z-20">
          <div className="text-center text-white">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-white mx-auto mb-4"></div>
            <p className="text-lg">Joining live stream...</p>
          </div>
        </div>
      )}

      {/* Start Streaming Button - show when joined but not streaming and no token (manual start) */}
      {role === UserRole.HOST && isJoined && !isStreaming && !token && (
        <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center z-20">
          <div className="text-center text-white">
            <div className="w-24 h-24 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
              <svg
                className="w-12 h-12 text-white"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path
                  fillRule="evenodd"
                  d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z"
                  clipRule="evenodd"
                />
              </svg>
            </div>
            <p className="text-lg font-medium mb-4">Ready to start streaming</p>
            <button
              onClick={startStreaming}
              className="bg-primary hover:bg-primary/90 text-white px-6 py-3 rounded-lg font-medium transition-colors"
            >
              Start Live Stream
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default AgoraVideoPlayerView;
