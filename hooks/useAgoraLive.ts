"use client";

import { useState, useEffect, useRef, useCallback } from 'react';
import { AGORA_CONFIG, CLIENT_CONFIG, UserRole } from '@/lib/agoraConfig';

interface UseAgoraLiveProps {
  channelName?: string;
  token?: string;
  uid?: string | number;
  role?: UserRole;
  generateUID?: boolean; // Flag to enable automatic UID generation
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
  role = UserRole.HOST,
  generateUID = false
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
  const [currentUID, setCurrentUID] = useState<string | number | null>(uid || null);

  // Refs
  const clientRef = useRef<any>(null);
  const localVideoTrackRef = useRef<any>(null);
  const localAudioTrackRef = useRef<any>(null);
  const [isClient, setIsClient] = useState(false);

  // Generate a unique UID
  const generateUniqueUID = useCallback(() => {
    return Math.floor(Math.random() * 90000) + 10000;
  }, []);

  // Validate token format (basic validation)
  const isValidToken = useCallback((token: string) => {
    if (!token || token.trim() === '') return false;
    
    // Basic token format validation - Agora tokens are typically base64 encoded
    // and should be reasonably long
    if (token.length < 10) return false;
    
    // Check if token contains only valid characters (base64 + some special chars)
    const validTokenPattern = /^[A-Za-z0-9+/=_-]+$/;
    return validTokenPattern.test(token);
  }, []);

  // Check if we're on the client side
  useEffect(() => {
    setIsClient(typeof window !== 'undefined');
  }, []);

  // Initialize Agora client
  useEffect(() => {
    if (!isClient) return;

    const initClient = async () => {
      try {
        console.log('🚀 Initializing Agora client...');
        setConnectionState('CONNECTING');
        
        // Dynamic import to avoid SSR issues
        const AgoraRTC = (await import('agora-rtc-sdk-ng')).default;
        
        // Validate App ID format
        const appIdPattern = /^[a-f0-9]{32}$/i;
        if (!appIdPattern.test(AGORA_CONFIG.APP_ID)) {
          const errorMsg = 'Invalid App ID format';
          console.error('❌', errorMsg);
          setError(errorMsg);
          setConnectionState('DISCONNECTED');
          return;
        }
        
        console.log('✅ Creating Agora client with config:', CLIENT_CONFIG);
        const client = AgoraRTC.createClient(CLIENT_CONFIG);
        clientRef.current = client;

        // Set client role
        console.log('🔧 Setting client role:', role === UserRole.HOST ? 'host' : 'audience');
        await client.setClientRole(role === UserRole.HOST ? 'host' : 'audience');

        // Event listeners
        client.on('connection-state-change', (curState, revState) => {
          console.log('🔄 Connection state changed:', { from: revState, to: curState });
          setConnectionState(curState);
          
          // Handle specific connection states
          if (curState === 'CONNECTED') {
            console.log('✅ Successfully connected to Agora');
            setError(null);
          } else if (curState === 'DISCONNECTED') {
            console.log('❌ Disconnected from Agora');
            if (revState === 'CONNECTING') {
              setError('Failed to connect to Agora. Please check your internet connection and try again.');
            }
          } else if (curState === 'CONNECTING') {
            console.log('🔄 Connecting to Agora...');
            setError(null);
          }
        });

        client.on('user-joined', (user) => {
          setRemoteUsers(prev => [...prev, user]);
        });

        client.on('user-left', (user) => {
          setRemoteUsers(prev => prev.filter(u => u.uid !== user.uid));
        });

        client.on('user-published', async (user, mediaType) => {
          console.log('📡 User published:', user.uid, mediaType);
          await client.subscribe(user, mediaType);
          
          if (mediaType === 'video') {
            const remoteVideoTrack = user.videoTrack;
            console.log('🎥 Video track received:', {
              uid: user.uid,
              hasVideoTrack: !!remoteVideoTrack,
              trackType: remoteVideoTrack?.trackMediaType
            });
            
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
          console.log('User unpublished:', user.uid, mediaType);
          
          if (mediaType === 'video') {
            // Remove video track from remote users
            setRemoteUsers(prev => {
              const existingUser = prev.find(u => u.uid === user.uid);
              if (existingUser) {
                return prev.map(u => 
                  u.uid === user.uid 
                    ? { ...u, videoTrack: null } 
                    : u
                );
              }
              return prev;
            });
          }
          
          if (mediaType === 'audio') {
            // Remove audio track from remote users
            setRemoteUsers(prev => {
              const existingUser = prev.find(u => u.uid === user.uid);
              if (existingUser) {
                return prev.map(u => 
                  u.uid === user.uid 
                    ? { ...u, audioTrack: null } 
                    : u
                );
              }
              return prev;
            });
          }
        });

        client.on('user-left', (user) => {
          console.log('User left:', user.uid);
          // Remove user from remote users list
          setRemoteUsers(prev => prev.filter(u => u.uid !== user.uid));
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

  // Join channel with retry mechanism
  const joinChannel = useCallback(async (retryCount = 0) => {
    if (!clientRef.current || !isClient) {
      const errorMsg = 'Agora client not initialized. Please wait for initialization to complete.';
      console.error('❌', errorMsg);
      setError(errorMsg);
      return;
    }

    if (!channelName) {
      const errorMsg = 'Channel name is required to join';
      console.error('❌', errorMsg);
      setError(errorMsg);
      return;
    }

    try {
      setError(null);
      setConnectionState('CONNECTING');
      console.log(`🚪 Attempting to join channel (attempt ${retryCount + 1}):`, { 
        channelName, 
        uid, 
        hasToken: !!token,
        appId: AGORA_CONFIG.APP_ID,
        clientReady: !!clientRef.current
      });
      
      // Validate App ID format
      const appIdPattern = /^[a-f0-9]{32}$/i;
      if (!appIdPattern.test(AGORA_CONFIG.APP_ID)) {
        throw new Error(`Invalid App ID format: ${AGORA_CONFIG.APP_ID}`);
      }

      // Wait a bit to ensure client is fully ready
      await new Promise(resolve => setTimeout(resolve, 100));

      // Determine the UID to use
      const uidToUse = currentUID || (generateUID ? generateUniqueUID() : null);
      
      // Join the channel with improved token handling
      if (!token || token.trim() === '' || !isValidToken(token)) {
        console.log('🔓 Joining without token (no token provided or invalid format)');
        await clientRef.current.join(
          AGORA_CONFIG.APP_ID,
          channelName,
          null,
          uidToUse
        );
      } else {
        console.log('🔐 Joining with token');
        try {
          await clientRef.current.join(
            AGORA_CONFIG.APP_ID,
            channelName,
            token,
            uidToUse
          );
        } catch (tokenError) {
          console.warn('⚠️ Token join failed:', tokenError);
          
          // Check if it's a token-related error
          const errorMessage = tokenError instanceof Error ? tokenError.message : String(tokenError);
          
          if (errorMessage.includes('CAN_NOT_GET_GATEWAY_SERVER') || 
              errorMessage.includes('invalid token') || 
              errorMessage.includes('authorized failed') ||
              errorMessage.includes('INVALID_TOKEN') ||
              errorMessage.includes('TOKEN_EXPIRED')) {
            
            console.log('🔄 Token appears to be invalid/expired, trying without token as fallback...');
            
            // Try without token as fallback
            await clientRef.current.join(
              AGORA_CONFIG.APP_ID,
              channelName,
              null,
              uidToUse
            );
          } else {
            // Re-throw non-token related errors
            throw tokenError;
          }
        }
      }

      console.log('✅ Successfully joined channel');
      setIsJoined(true);

    } catch (err) {
      console.error('❌ Failed to join channel:', err);
      const errorMessage = err instanceof Error ? err.message : 'Failed to join channel';
      setConnectionState('DISCONNECTED');
      
      // Handle specific Agora errors with retry logic
      if (errorMessage.includes('CAN_NOT_GET_GATEWAY_SERVER') || 
          errorMessage.includes('NETWORK_ERROR') ||
          errorMessage.includes('TIMEOUT')) {
        if (retryCount < 3) {
          const delay = Math.pow(2, retryCount) * 1000; // Exponential backoff: 1s, 2s, 4s
          console.log(`🔄 Network error, retrying in ${delay}ms (attempt ${retryCount + 1}/3)...`);
          setError(`Connection failed, retrying... (${retryCount + 1}/3)`);
          
          setTimeout(() => {
            joinChannel(retryCount + 1);
          }, delay);
        } else {
          console.error('❌ Max retries reached for network error');
          setError('Connection failed after multiple attempts. Please check your internet connection and refresh the page.');
        }
      } else if (errorMessage.includes('INVALID_TOKEN') || 
                 errorMessage.includes('CAN_NOT_GET_GATEWAY_SERVER') ||
                 errorMessage.includes('invalid token') ||
                 errorMessage.includes('authorized failed')) {
        setError('Token authentication failed. The system will try to connect without authentication.');
      } else if (errorMessage.includes('TOKEN_EXPIRED')) {
        setError('Token expired. The system will try to connect without authentication.');
      } else if (errorMessage.includes('INVALID_CHANNEL_NAME')) {
        setError('Invalid channel name. Please check the channel name and try again.');
      } else if (errorMessage.includes('ALREADY_IN_USE')) {
        setError('Channel is already in use. Please try a different channel name.');
      } else if (errorMessage.includes('UID_CONFLICT')) {
        // Handle UID conflict by generating a new UID and retrying
        if (retryCount < 3) {
          const newUID = generateUniqueUID();
          console.log(`🔄 UID conflict detected, retrying with new UID: ${newUID} (attempt ${retryCount + 1}/3)...`);
          setError(`UID conflict, retrying with new UID... (${retryCount + 1}/3)`);
          
          // Update the current UID
          setCurrentUID(newUID);
          
          setTimeout(() => {
            // Retry with a new UID
            joinChannel(retryCount + 1);
          }, 1000);
        } else {
          console.error('❌ Max retries reached for UID conflict');
          setError('Unable to join channel due to UID conflicts. Please refresh the page to try again.');
        }
      } else {
        setError(`Failed to join channel: ${errorMessage}`);
      }
    }
  }, [channelName, token, currentUID, isClient, generateUID, generateUniqueUID, isValidToken]);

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
