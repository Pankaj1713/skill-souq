import { useEffect, useState } from 'react';
import { useAppDispatch, useAppSelector } from '@/store/store';
import { goLiveAsync, restoreLiveStreamData, clearLiveStreamData } from '@/store/slice/liveStreamSlice';
import { createDefaultLiveStreamParams } from '@/lib/liveStreamUtils';

/**
 * Custom hook to manage live stream session persistence
 * Handles restoring session on page refresh and creating new sessions when needed
 */
export const useLiveStreamSession = () => {
  const dispatch = useAppDispatch();
  const { data: liveStreamData, loading, error } = useAppSelector((state) => state.liveStream);
  const [isRestoring, setIsRestoring] = useState(false);
  const [sessionEnded, setSessionEnded] = useState(false);

  useEffect(() => {
    // Only run on client side
    if (typeof window === 'undefined') return;

    console.log('🔄 Initializing live stream session...');
    setIsRestoring(true);
    
    // First, try to restore existing live stream data from localStorage
    dispatch(restoreLiveStreamData());
  }, [dispatch]);

  // Set restoring to false when we have data or when loading starts
  useEffect(() => {
    if (liveStreamData || loading) {
      setIsRestoring(false);
    }
  }, [liveStreamData, loading]);

  // Reset sessionEnded flag when new session data is available
  useEffect(() => {
    if (liveStreamData && sessionEnded) {
      console.log('🔄 New session created, resetting sessionEnded flag');
      setSessionEnded(false);
    }
  }, [liveStreamData, sessionEnded]);

  useEffect(() => {
    // Only run on client side
    if (typeof window === 'undefined') return;

    // Create new live stream if no data exists after restoration AND session hasn't been ended
    if (!loading && !liveStreamData && !error && !sessionEnded) {
      console.log('🆕 No existing session found, creating new live stream...');
      const params = createDefaultLiveStreamParams();
      dispatch(goLiveAsync(params));
    } else if (liveStreamData) {
      console.log('✅ Restored existing live stream session:', {
        channelName: liveStreamData.channelName,
        isLive: liveStreamData.isLive,
        expireAt: liveStreamData.expireAt
      });
    } else if (sessionEnded) {
      console.log('🛑 Session was ended, not creating new session');
    }
  }, [dispatch, loading, liveStreamData, error, sessionEnded]);

  const endLiveStream = () => {
    console.log('🛑 Ending live stream session...');
    setSessionEnded(true); // Mark session as ended
    dispatch(clearLiveStreamData());
  };

  const resetSession = () => {
    console.log('🔄 Resetting session state...');
    setSessionEnded(false);
    setIsRestoring(false);
  };

  // Prevent browser reload popup
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const handleBeforeUnload = (e: BeforeUnloadEvent) => {
      // Prevent the reload popup by not setting returnValue
      e.preventDefault();
      // Don't set e.returnValue to prevent the popup
    };

    window.addEventListener('beforeunload', handleBeforeUnload);

    return () => {
      window.removeEventListener('beforeunload', handleBeforeUnload);
    };
  }, []);

  return {
    liveStreamData,
    loading,
    error,
    isRestoring,
    sessionEnded,
    endLiveStream,
    resetSession,
  };
};
