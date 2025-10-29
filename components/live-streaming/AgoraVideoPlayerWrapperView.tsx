"use client";

import dynamic from 'next/dynamic';
import { UserRole } from '@/lib/agoraConfig';

// Dynamic import to avoid SSR issues
const AgoraVideoPlayerView = dynamic(
  () => import('./AgoraVideoPlayerView'),
  {
    ssr: false,
    loading: () => (
      <div className="w-full h-screen bg-black flex items-center justify-center">
        <div className="text-center text-white">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-white mx-auto mb-4"></div>
          <p className="text-lg">Loading video player...</p>
        </div>
      </div>
    ),
  }
);

interface AgoraVideoPlayerWrapperProps {
  channelName?: string;
  token?: string;
  uid?: string | number;
  role?: UserRole;
  onEndLive?: () => void;
  shouldEndStream?: boolean;
  count?: number;
}

const AgoraVideoPlayerWrapperView: React.FC<AgoraVideoPlayerWrapperProps> = (props) => {
  return <AgoraVideoPlayerView {...props} />;
};

export default AgoraVideoPlayerWrapperView;
