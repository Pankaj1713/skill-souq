"use client";

import { useState, useEffect, useCallback } from 'react';
import { makeSubscriberRequest } from '@/api/instructor/ApiService';
import { useAgoraLive } from './useAgoraLive';
import { UserRole } from '@/lib/agoraConfig';

interface SubscriberData {
  channelName: string;
  token: string;
  uidNum: number;
  appId: string;
  expireAt: string;
  agoraRole: number;
}

interface UseAgoraSubscriberProps {
  channelName: string;
  expireTime?: number;
  role?: UserRole;
  autoJoin?: boolean;
}

interface UseAgoraSubscriberReturn {
  // Subscriber data
  subscriberData: SubscriberData | null;
  loading: boolean;
  error: string | null;
  
  // Agora connection
  isJoined: boolean;
  isStreaming: boolean;
  connectionState: string;
  remoteUsers: any[];
  
  // Actions
  fetchSubscriberData: () => Promise<void>;
  joinChannel: () => Promise<void>;
  leaveChannel: () => Promise<void>;
  startStreaming: () => Promise<void>;
  stopStreaming: () => Promise<void>;
  toggleVideo: () => Promise<void>;
  toggleAudio: () => Promise<void>;
  retryConnection: () => void;
  handleTokenError: () => void;
}

export const useAgoraSubscriber = ({
  channelName,
  expireTime = 3600,
  role = UserRole.AUDIENCE,
  autoJoin = true
}: UseAgoraSubscriberProps): UseAgoraSubscriberReturn => {
  const [subscriberData, setSubscriberData] = useState<SubscriberData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Generate a unique UID for this viewer to prevent conflicts
  const generateUniqueUID = useCallback(() => {
    // Generate a random UID between 10000-99999 to avoid conflicts with server-assigned UIDs
    return Math.floor(Math.random() * 90000) + 10000;
  }, []);

  // Use the Agora hook with subscriber data
  const agoraHook = useAgoraLive({
    channelName: subscriberData?.channelName,
    token: subscriberData?.token,
    uid: subscriberData?.uidNum, // Use server UID if available
    role: role,
    generateUID: true // Enable automatic UID generation for viewers
  });

  // Fetch subscriber data from API
  const fetchSubscriberData = useCallback(async (retryCount = 0) => {
    if (!channelName) {
      setError('Channel name is required');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      console.log('🔄 Fetching subscriber data for channel:', channelName);
      
      const response = await makeSubscriberRequest({
        channelName,
        expireTime
      });

      console.log('✅ Subscriber data received:', response.data);
      
      const data = response.data.data;
      
      // Validate the response data
      if (!data.token || !data.uidNum || !data.appId) {
        throw new Error('Invalid subscriber data received from server');
      }

      setSubscriberData({
        channelName: data.channelName || channelName,
        token: data.token,
        uidNum: data.uidNum,
        appId: data.appId,
        expireAt: data.expireAt || "",
        agoraRole: data.agoraRole
      });

    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to fetch subscriber data';
      console.error('❌ Error fetching subscriber data:', errorMessage);
      
      // Retry up to 3 times for network errors
      if (retryCount < 3 && (errorMessage.includes('network') || errorMessage.includes('timeout'))) {
        console.log(`🔄 Retrying subscriber data fetch (${retryCount + 1}/3)...`);
        setTimeout(() => {
          fetchSubscriberData(retryCount + 1);
        }, 1000 * (retryCount + 1));
      } else {
        setError(errorMessage);
      }
    } finally {
      setLoading(false);
    }
  }, [channelName, expireTime]);

  // Auto-fetch subscriber data when channel name changes
  useEffect(() => {
    if (channelName && autoJoin) {
      fetchSubscriberData();
    }
  }, [channelName, autoJoin, fetchSubscriberData]);

  // Retry mechanism for connection failures
  const retryConnection = useCallback(() => {
    console.log('🔄 Retrying connection with fresh token...');
    fetchSubscriberData();
  }, [fetchSubscriberData]);

  // Handle token-related errors by refreshing subscriber data
  const handleTokenError = useCallback(() => {
    console.log('🔄 Token error detected, refreshing subscriber data...');
    setSubscriberData(null); // Clear current data
    fetchSubscriberData(); // Fetch fresh data
  }, [fetchSubscriberData]);

  // Auto-join channel when subscriber data is available
  useEffect(() => {
    if (subscriberData && autoJoin && !agoraHook.isJoined) {
      console.log('🚀 Auto-joining channel with subscriber data:', {
        channelName: subscriberData.channelName,
        hasToken: !!subscriberData.token,
        uid: subscriberData.uidNum
      });
      
      // Add a small delay to ensure everything is ready
      const timer = setTimeout(() => {
        agoraHook.joinChannel();
      }, 500);
      
      return () => clearTimeout(timer);
    }
  }, [subscriberData, autoJoin, agoraHook.isJoined, agoraHook.joinChannel]);

  // Enhanced join channel function
  const joinChannel = useCallback(async () => {
    if (!subscriberData) {
      await fetchSubscriberData();
    }
    
    if (subscriberData) {
      await agoraHook.joinChannel();
    }
  }, [subscriberData, fetchSubscriberData, agoraHook.joinChannel]);

  return {
    // Subscriber data
    subscriberData,
    loading,
    error,
    
    // Agora connection
    isJoined: agoraHook.isJoined,
    isStreaming: agoraHook.isStreaming,
    connectionState: agoraHook.connectionState,
    remoteUsers: agoraHook.remoteUsers,
    
    // Actions
    fetchSubscriberData,
    joinChannel,
    leaveChannel: agoraHook.leaveChannel,
    startStreaming: agoraHook.startStreaming,
    stopStreaming: agoraHook.stopStreaming,
    toggleVideo: agoraHook.toggleVideo,
    toggleAudio: agoraHook.toggleAudio,
    retryConnection,
    handleTokenError,
  };
};
