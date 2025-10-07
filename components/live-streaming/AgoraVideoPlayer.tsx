"use client";

import React, { useState, useEffect, useRef } from 'react';
import { useAgoraLive } from '@/hooks/useAgoraLive';
import { UserRole } from '@/lib/agoraConfig';
import VideoControls from './VideoControls';

interface AgoraVideoPlayerProps {
  channelName?: string;
  token?: string;
  uid?: string | number;
  role?: UserRole;
  onEndLive?: () => void;
  shouldEndStream?: boolean; // New prop to trigger stream end
}

const AgoraVideoPlayer: React.FC<AgoraVideoPlayerProps> = ({
  channelName = 'skillsouq-live',
  token,
  uid,
  role = UserRole.HOST,
  onEndLive,
  shouldEndStream = false,
}) => {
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
    setIsClient(typeof window !== 'undefined');
  }, []);

  // Handle remote video playback for audience
  useEffect(() => {
    if (role === UserRole.AUDIENCE && remoteUsers.length > 0 && isClient) {
      const instructor = remoteUsers.find(user => user.videoTrack);
      
      if (instructor && instructor.videoTrack) {
        const videoKey = `video-${instructor.uid}`;
        const videoElement = remoteVideoRefs.current.get(videoKey);
        
        if (videoElement && !videoPlayedRef.current.has(videoKey)) {
          try {
            instructor.videoTrack.play(videoElement);
            videoPlayedRef.current.add(videoKey);
          } catch (error) {
            console.error('Failed to play remote video:', error);
          }
        }
      }
    }
  }, [remoteUsers, role, isClient]);

  // Handle remote audio playback for audience
  useEffect(() => {
    if (role === UserRole.AUDIENCE && remoteUsers.length > 0 && isClient && audioEnabled) {
      const instructor = remoteUsers.find(user => user.audioTrack) || remoteUsers[0];
      
      if (instructor && instructor.audioTrack) {
        try {
          instructor.audioTrack.play();
        } catch (error) {
          console.error('Failed to play remote audio:', error);
        }
      }
    }
  }, [remoteUsers, role, isClient, audioEnabled]);

  // Auto-join channel when component mounts and client is ready
  useEffect(() => {
    if (isClient && !isJoined) {
      // Add a small delay to ensure client is fully initialized
      const timer = setTimeout(() => {
        joinChannel();
      }, 1000);
      
      return () => clearTimeout(timer);
    }
  }, [isClient, isJoined, joinChannel]);

  // Auto-start streaming when joined with valid token (for hosts)
  useEffect(() => {
    if (isClient && isJoined && !isStreaming && role === UserRole.HOST && token) {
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
      console.log('🛑 External trigger to end stream');
      handleEndLive();
    }
  }, [shouldEndStream, isStreaming]);

  // Handle video playback when track is available and enabled
  useEffect(() => {
    if (localVideoTrack && localVideoRef.current && isClient && isVideoEnabled) {
      try {
        localVideoTrack.play(localVideoRef.current);
      } catch (error) {
        console.error('Failed to play local video:', error);
      }
    } else if (localVideoTrack && !isVideoEnabled) {
      // Stop the video track when camera is disabled
      try {
        localVideoTrack.stop();
      } catch (error) {
        console.error('Failed to stop local video:', error);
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
          console.error('Error stopping video track:', error);
        }
      }
      
      // Cleanup remote video refs
      remoteVideoRefs.current.clear();
      videoPlayedRef.current.clear();
    };
  }, [localVideoTrack]);

  // Handle end live
  const handleEndLive = async () => {
    console.log('🛑 AgoraVideoPlayer: Ending live stream...');
    try {
      await stopStreaming();
      console.log('✅ AgoraVideoPlayer: Streaming stopped');
      await leaveChannel();
      console.log('✅ AgoraVideoPlayer: Left channel');
      if (onEndLive) {
        onEndLive();
      }
    } catch (error) {
      console.error('❌ AgoraVideoPlayer: Error ending live stream:', error);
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
      {/* Error Display */}
      {error && (
        <div className="absolute top-4 left-4 right-4 bg-red-600 text-white p-3 rounded-lg z-10">
          <p className="text-sm">{error}</p>
        </div>
      )}

      {/* Connection Status */}
      <div className="absolute top-4 left-4 bg-black bg-opacity-50 text-white p-2 rounded-lg z-10">
        <div className="flex items-center space-x-2">
          <div className={`w-2 h-2 rounded-full ${
            connectionState === 'CONNECTED' ? 'bg-green-500' : 
            connectionState === 'CONNECTING' ? 'bg-yellow-500' : 'bg-red-500'
          }`}></div>
          <span className="text-sm">
            {connectionState === 'CONNECTED' ? 'Connected' :
             connectionState === 'CONNECTING' ? 'Connecting...' : 'Disconnected'}
          </span>
        </div>
        {/* {isJoined && (
          <div className="text-xs mt-1">
            Channel: {channelName} | Role: {role}
          </div>
        )} */}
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
                position: 'relative',
                minHeight: '100%',
                minWidth: '100%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}
            />
          ) : (
            <div className="w-full h-full bg-gray-900 flex items-center justify-center">
                <div className="text-center text-white">
                  {localVideoTrack && !isVideoEnabled && (
                    <>
                      <div className="w-24 h-24 bg-gray-700 rounded-full flex items-center justify-center mx-auto mb-4">
                        <svg className="w-12 h-12" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
                        </svg>
                      </div>
                      <p className="text-lg font-medium">Camera is off</p>
                      <p className="text-sm text-gray-400">Click the camera button to turn it on</p>
                    </>
                  )}
                </div>
            </div>
          )
        ) : (
          // Audience view - show instructor's video
          (() => {
            const instructorWithVideo = remoteUsers.find(user => user.videoTrack);
            
            if (instructorWithVideo) {
              return (
                <div className="w-full h-full relative">
                  <div
                    key={`remote-video-${instructorWithVideo.uid}`}
                    ref={(el) => {
                      if (el) {
                        remoteVideoRefs.current.set(`video-${instructorWithVideo.uid}`, el);
                      }
                    }}
                    id={`remote-video-${instructorWithVideo.uid}`}
                    className="w-full h-full bg-gray-900"
                    style={{ 
                      position: 'relative',
                      minHeight: '100%',
                      minWidth: '100%',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}
                  />
                  
                  {/* Enable Audio Button */}
                  {!audioEnabled && (
                    <div className="absolute top-4 right-4">
                      <button
                        onClick={() => setAudioEnabled(true)}
                        className="bg-primary hover:bg-primary/90 text-white px-4 py-2 rounded-lg flex items-center space-x-2"
                      >
                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M9.383 3.076A1 1 0 0110 4v12a1 1 0 01-1.707.707L4.586 13H2a1 1 0 01-1-1V8a1 1 0 011-1h2.586l3.707-3.707a1 1 0 011.09-.217zM14.657 2.929a1 1 0 011.414 0A9.972 9.972 0 0119 10a9.972 9.972 0 01-2.929 7.071 1 1 0 01-1.414-1.414A7.971 7.971 0 0017 10c0-2.21-.894-4.208-2.343-5.657a1 1 0 010-1.414zm-2.829 2.828a1 1 0 011.415 0A5.983 5.983 0 0115 10a5.984 5.984 0 01-1.757 4.243 1 1 0 01-1.415-1.415A3.984 3.984 0 0013 10a3.983 3.983 0 00-1.172-2.828 1 1 0 010-1.415z" clipRule="evenodd" />
                        </svg>
                        <span>Enable Audio</span>
                      </button>
                    </div>
                  )}
                </div>
              );
            } else {
              return (
                <div className="w-full h-full bg-gray-900 flex items-center justify-center">
                  <div className="text-center text-white">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-white mx-auto mb-4"></div>
                    <p className="text-lg">Waiting for instructor to start streaming...</p>
                  </div>
                </div>
              );
            }
          })()
        )}
      </div>

      {/* Remote Users - Only show for hosts */}
      {role === UserRole.HOST && remoteUsers.length > 0 && (
        <div className="absolute top-4 right-4 space-y-2 z-10">
          {remoteUsers.map((user) => (
            <div key={user.uid} className="bg-black bg-opacity-50 text-white p-2 rounded-lg">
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
              <svg className="w-12 h-12 text-white" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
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

export default AgoraVideoPlayer;
