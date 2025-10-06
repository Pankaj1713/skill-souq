"use client";

import { useState, useEffect, useRef, useCallback } from 'react';
import { AGORA_CONFIG, CLIENT_CONFIG, UserRole } from '@/lib/agoraConfig';

interface UseAgoraLiveProps {
  channelName?: string;
  token?: string;
  uid?: string | number;
  role?: UserRole;
}

interface UseAgoraLiveReturn {
  // State
  isJoined: boolean;
  isStreaming: boolean;
  isVideoEnabled: boolean;
  isAudioEnabled: boolean;
  connectionState: string;
  localVideoTrack: any | null;
  localAudioTrack: any | null;
  remoteUsers: any[];
  error: string | null;
  
  // Actions
  joinChannel: () => Promise<void>;
  leaveChannel: () => Promise<void>;
  startStreaming: () => Promise<void>;
  stopStreaming: () => Promise<void>;
  toggleVideo: () => Promise<void>;
  toggleAudio: () => Promise<void>;
  switchCamera: () => Promise<void>;
}

export const useAgoraLive = ({
  channelName = AGORA_CONFIG.DEFAULT_CHANNEL,
  token,
  uid,
  role = UserRole.HOST
}: UseAgoraLiveProps = {}): UseAgoraLiveReturn => {
  // State
  const [isJoined, setIsJoined] = useState(false);
  const [isStreaming, setIsStreaming] = useState(false);
  const [isVideoEnabled, setIsVideoEnabled] = useState(true);
  const [isAudioEnabled, setIsAudioEnabled] = useState(true);
  const [connectionState, setConnectionState] = useState<string>('DISCONNECTED');
  const [localVideoTrack, setLocalVideoTrack] = useState<any | null>(null);
  const [localAudioTrack, setLocalAudioTrack] = useState<any | null>(null);
  const [remoteUsers, setRemoteUsers] = useState<any[]>([]);
  const [error, setError] = useState<string | null>(null);

  // Refs
  const clientRef = useRef<any>(null);
  const localVideoTrackRef = useRef<any>(null);
  const localAudioTrackRef = useRef<any>(null);
  const [isClient, setIsClient] = useState(false);

  // Check if we're on the client side
  useEffect(() => {
    setIsClient(typeof window !== 'undefined');
  }, []);

  // Initialize Agora client
  useEffect(() => {
    if (!isClient) return;

    const initClient = async () => {
      // Add a small delay to ensure everything is ready
      await new Promise(resolve => setTimeout(resolve, 500));
      try {
        // Dynamic import to avoid SSR issues
        const AgoraRTC = (await import('agora-rtc-sdk-ng')).default;
        
        // Validate App ID format
        const appIdPattern = /^[a-f0-9]{32}$/i;
        if (!appIdPattern.test(AGORA_CONFIG.APP_ID)) {
          setError('Invalid App ID format');
          return;
        }
        
        const client = AgoraRTC.createClient(CLIENT_CONFIG);
        clientRef.current = client;

        // Set client role
        await client.setClientRole(role === UserRole.HOST ? 'host' : 'audience');

        // Event listeners
        client.on('connection-state-change', (curState, revState) => {
          setConnectionState(curState);
        });

        client.on('user-joined', (user) => {
          setRemoteUsers(prev => [...prev, user]);
        });

        client.on('user-left', (user) => {
          setRemoteUsers(prev => prev.filter(u => u.uid !== user.uid));
        });

        client.on('user-published', async (user, mediaType) => {
          await client.subscribe(user, mediaType);
          
          if (mediaType === 'video') {
            const remoteVideoTrack = user.videoTrack;
            if (remoteVideoTrack) {
              // Update remote users state to trigger re-render
              setRemoteUsers(prev => {
                const existingUser = prev.find(u => u.uid === user.uid);
                if (existingUser) {
                  return prev.map(u => u.uid === user.uid ? { ...u, videoTrack: remoteVideoTrack } : u);
                } else {
                  return [...prev, { ...user, videoTrack: remoteVideoTrack }];
                }
              });
            }
          }
          
          if (mediaType === 'audio') {
            const remoteAudioTrack = user.audioTrack;
            if (remoteAudioTrack) {
              // Update remote users state to include audio track
              setRemoteUsers(prev => {
                const existingUser = prev.find(u => u.uid === user.uid);
                if (existingUser) {
                  return prev.map(u => u.uid === user.uid ? { ...u, audioTrack: remoteAudioTrack } : u);
                } else {
                  return [...prev, { ...user, audioTrack: remoteAudioTrack }];
                }
              });
            }
          }
        });

        client.on('user-unpublished', (user, mediaType) => {
          // Handle user unpublished
        });

        client.on('exception', (event) => {
          setError(`Agora exception: ${event.code} - ${event.msg}`);
        });

      } catch (err) {
        console.error('Failed to initialize Agora client:', err);
        setError('Failed to initialize Agora client');
      }
    };

    initClient();

    // Cleanup
    return () => {
      if (clientRef.current) {
        clientRef.current.removeAllListeners();
      }
    };
  }, [isClient, role]);

  // Join channel
  const joinChannel = useCallback(async () => {
    if (!clientRef.current || !isClient) {
      setError('Agora client not initialized');
      return;
    }

    try {
      setError(null);
      
      // Join the channel
      if (!token) {
        await clientRef.current.join(
          AGORA_CONFIG.APP_ID,
          channelName,
          null,
          uid || null
        );
      } else {
        try {
          await clientRef.current.join(
            AGORA_CONFIG.APP_ID,
            channelName,
            token,
            uid || null
          );
        } catch (tokenError) {
          await clientRef.current.join(
            AGORA_CONFIG.APP_ID,
            channelName,
            null,
            uid || null
          );
        }
      }

      setIsJoined(true);

    } catch (err) {
      console.error('Failed to join channel:', err);
      setError('Failed to join channel');
    }
  }, [channelName, token, uid, isClient]);

  // Leave channel
  const leaveChannel = useCallback(async () => {
    if (!clientRef.current) return;

    try {
      // Stop local tracks
      if (localVideoTrackRef.current) {
        localVideoTrackRef.current.stop();
        localVideoTrackRef.current.close();
        localVideoTrackRef.current = null;
        setLocalVideoTrack(null);
      }

      if (localAudioTrackRef.current) {
        localAudioTrackRef.current.stop();
        localAudioTrackRef.current.close();
        localAudioTrackRef.current = null;
        setLocalAudioTrack(null);
      }

      // Leave channel
      await clientRef.current.leave();
      
      setIsJoined(false);
      setIsStreaming(false);
      setRemoteUsers([]);

    } catch (err) {
      console.error('Failed to leave channel:', err);
      setError('Failed to leave channel');
    }
  }, []);

  // Start streaming (for hosts)
  const startStreaming = useCallback(async () => {
    if (!clientRef.current || role !== UserRole.HOST || !isClient) return;

    try {
      setError(null);

      // Dynamic import to avoid SSR issues
      const AgoraRTC = (await import('agora-rtc-sdk-ng')).default;

      // Create local tracks separately to ensure proper creation
      const videoTrack = await AgoraRTC.createCameraVideoTrack({
        encoderConfig: {
          width: AGORA_CONFIG.VIDEO_CONFIG.width,
          height: AGORA_CONFIG.VIDEO_CONFIG.height,
          frameRate: AGORA_CONFIG.VIDEO_CONFIG.frameRate,
        }
      });
      
      const audioTrack = await AgoraRTC.createMicrophoneAudioTrack({
        encoderConfig: {
          sampleRate: AGORA_CONFIG.AUDIO_CONFIG.sampleRate,
          stereo: AGORA_CONFIG.AUDIO_CONFIG.stereo,
        }
      });

      // Store tracks
      localVideoTrackRef.current = videoTrack;
      localAudioTrackRef.current = audioTrack;
      setLocalVideoTrack(videoTrack);
      setLocalAudioTrack(audioTrack);


      // Publish tracks
      await clientRef.current.publish([videoTrack, audioTrack]);

      setIsStreaming(true);

    } catch (err) {
      console.error('Failed to start streaming:', err);
      setError('Failed to start streaming');
    }
  }, [role, isClient]);

  // Stop streaming
  const stopStreaming = useCallback(async () => {
    if (!clientRef.current) return;

    try {
      // Unpublish tracks
      if (localVideoTrackRef.current && localAudioTrackRef.current) {
        await clientRef.current.unpublish([localVideoTrackRef.current, localAudioTrackRef.current]);
      }

      // Stop and close tracks
      if (localVideoTrackRef.current) {
        localVideoTrackRef.current.stop();
        localVideoTrackRef.current.close();
        localVideoTrackRef.current = null;
        setLocalVideoTrack(null);
      }

      if (localAudioTrackRef.current) {
        localAudioTrackRef.current.stop();
        localAudioTrackRef.current.close();
        localAudioTrackRef.current = null;
        setLocalAudioTrack(null);
      }

      setIsStreaming(false);

    } catch (err) {
      console.error('Failed to stop streaming:', err);
      setError('Failed to stop streaming');
    }
  }, []);

  // Toggle video
  const toggleVideo = useCallback(async () => {
    if (!localVideoTrackRef.current || !isClient) return;

    try {
      if (isVideoEnabled) {
        await localVideoTrackRef.current.setEnabled(false);
        setIsVideoEnabled(false);
      } else {
        await localVideoTrackRef.current.setEnabled(true);
        setIsVideoEnabled(true);
      }
    } catch (err) {
      console.error('Failed to toggle video:', err);
      setError('Failed to toggle video');
    }
  }, [isVideoEnabled, isClient]);

  // Toggle audio
  const toggleAudio = useCallback(async () => {
    if (!localAudioTrackRef.current || !isClient) return;

    try {
      if (isAudioEnabled) {
        await localAudioTrackRef.current.setEnabled(false);
        setIsAudioEnabled(false);
      } else {
        await localAudioTrackRef.current.setEnabled(true);
        setIsAudioEnabled(true);
      }
    } catch (err) {
      console.error('Failed to toggle audio:', err);
      setError('Failed to toggle audio');
    }
  }, [isAudioEnabled, isClient]);

  // Switch camera
  const switchCamera = useCallback(async () => {
    if (!localVideoTrackRef.current || !isClient) return;

    try {
      await localVideoTrackRef.current.switchDevice();
    } catch (err) {
      console.error('Failed to switch camera:', err);
      setError('Failed to switch camera');
    }
  }, [isClient]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      leaveChannel();
    };
  }, [leaveChannel]);

  return {
    // State
    isJoined,
    isStreaming,
    isVideoEnabled,
    isAudioEnabled,
    connectionState,
    localVideoTrack,
    localAudioTrack,
    remoteUsers,
    error,
    
    // Actions
    joinChannel,
    leaveChannel,
    startStreaming,
    stopStreaming,
    toggleVideo,
    toggleAudio,
    switchCamera,
  };
};
