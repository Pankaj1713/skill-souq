import { useEffect, useRef, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import socketServices from '@/lib/services/SocketServices';

interface UseLiveStreamSocketProps {
  sessionId?: string;
  isLive?: boolean;
  onSessionEnded?: () => void;
  onEndStream?: () => void; // New callback to trigger stream end
}

/**
 * Custom hook to manage live stream session with socket events
 * Handles end_session emission and end_session_response listening
 * Triggers session end only on: manual end button, tab close, window close
 * Does NOT trigger on: tab switching, page refresh
 */
export const useLiveStreamSocket = ({
  sessionId,
  isLive = false,
  onSessionEnded,
  onEndStream,
}: UseLiveStreamSocketProps) => {
  const router = useRouter();
  const hasEndedSession = useRef(false);

  // End session function
  const endSession = useCallback(async () => {
    if (!sessionId || hasEndedSession.current) return;
    
    hasEndedSession.current = true;

    console.log("gfghffhfhgfghfghffhjf", sessionId);
    
    try {
      console.log('🛑 Ending live stream session:', sessionId);
      
      // Show loading toast
      toast.loading('Ending live stream session...', {
        id: 'end-session',
      });
      
      // First, trigger stream end to stop Agora
      onEndStream?.();
      
      // Wait a bit for Agora to properly stop
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Emit end_session event with sessionId
      socketServices.emit('end_session', { sessionId });
      
      // Call the callback if provided
      onSessionEnded?.();
      
      // Show success toast
      toast.success('Live stream session ended successfully!', {
        id: 'end-session',
      });
      
      // Redirect to dashboard after a short delay
      setTimeout(() => {
        router.push('/instructor/dashboard');
      }, 1000);
      
    } catch (error) {
      console.error('Failed to end session:', error);
      
      // Show error toast
      toast.error('Failed to end session. Redirecting...', {
        id: 'end-session',
      });
      
      // Still redirect even if socket fails
      setTimeout(() => {
        router.push('/instructor/dashboard');
      }, 1000);
    }
  }, [sessionId, onSessionEnded, router]);

  // Listen for end_session_response
  useEffect(() => {
    if (!isLive || !sessionId) return;

    const handleEndSessionResponse = (data: any) => {
      console.log('📨 Received end_session_response:', data);
      
      // Handle the response if needed
      if (data.sessionId === sessionId) {
        console.log('✅ Session ended successfully');
        toast.success('Session ended successfully!', {
          id: 'end-session-response',
        });
      }
    };

    // Set up socket listener
    socketServices.on('end_session_response', handleEndSessionResponse);

    // Cleanup listener on unmount
    return () => {
      socketServices.removeListener('end_session_response');
    };
  }, [isLive, sessionId]);

  // Handle tab/window close (only when tab is actually closed, not when switching tabs)
  useEffect(() => {
    if (!isLive || !sessionId) return;

    const handleBeforeUnload = (event: BeforeUnloadEvent) => {
      // End session when tab/window is actually closing
      endSession();
      
      // Show confirmation dialog (optional)
      event.preventDefault();
      event.returnValue = '';
    };

    // Only add beforeunload listener (removed visibilitychange)
    window.addEventListener('beforeunload', handleBeforeUnload);

    // Cleanup event listener
    return () => {
      window.removeEventListener('beforeunload', handleBeforeUnload);
    };
  }, [isLive, sessionId, endSession]);

  return {
    endSession,
  };
};
