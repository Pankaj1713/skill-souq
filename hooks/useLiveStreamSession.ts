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
      setSessionEnded(false);
    }
  }, [liveStreamData, sessionEnded]);

  useEffect(() => {
    // Only run on client side
    if (typeof window === 'undefined') return;

    // Create new live stream if no data exists after restoration AND session hasn't been ended
    if (!loading && !liveStreamData && !error && !sessionEnded) {
      const params = createDefaultLiveStreamParams();
      dispatch(goLiveAsync(params));
    }
  }, [dispatch, loading, liveStreamData, error, sessionEnded]);

  const endLiveStream = () => {
    setSessionEnded(true);
    dispatch(clearLiveStreamData());
  };

  const resetSession = () => {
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
