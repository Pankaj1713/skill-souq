"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { useParams, useRouter } from "next/navigation";

import { UserRole } from "@/lib/agoraConfig";
import { useLocalGetItem } from "@/lib/localStorage";
import { useAgoraSubscriber } from "@/hooks/useAgoraSubscriber";
import { useViewerLiveStreamChat } from "@/hooks/useViewerLiveStreamChat";
import socketServices from "@/lib/services/SocketServices";
import LiveStreamChatInput from "@/components/live-streaming/LiveStreamChatInput";
import LiveStreamQuiz from "@/components/live-streaming/LiveStreamQuiz";
import LiveStreamPoll from "@/components/live-streaming/LiveStreamPoll";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import enterChatIcon from "../../../public/enter-chat-icon.svg";
import ViewEyeIcon from "../../../public/view-eye-icon.svg";
import ChatFillIcon from "../../../public/chat-fill-icon.svg";
import ChatFillIcon2 from "../../../public/chat-fill-icon-2.svg";
import HelpFillIcon from "../../../public/help-fill-icon.svg";
import HelpFillIcon2 from "../../../public/help-fill-icon-2.svg";
import StatFillIcon from "../../../public/stat-fill-icon.svg";
import StatFillIcon2 from "../../../public/stat-fill-icon-2.svg";
import LiveStreamChatMessagesView from "@/components/live-streaming/LiveStreamChatMessagesView";
import AgoraVideoPlayerWrapperView from "@/components/live-streaming/AgoraVideoPlayerWrapperView";

// Type definitions for viewer-only functionality
interface ChatMessage {
  id: string;
  username: string;
  message: string;
  timestamp: Date;
}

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

const page = () => {
  const router = useRouter();
  const params = useParams();
  const getLocalItem = useLocalGetItem();
  
  // Get channel name from URL params
  const channelName = params.slug as string;
  
  // Use the subscriber hook to get Agora connection details
  const {
    subscriberData,
    loading: subscriberLoading,
    error: subscriberError,
    isJoined,
    connectionState,
    remoteUsers,
    joinChannel,
    leaveChannel
  } = useAgoraSubscriber({
    channelName,
    expireTime: 3600,
    role: UserRole.AUDIENCE,
    autoJoin: true
  });
  
  // Live stream state
  const [isLiveEnded, setIsLiveEnded] = useState(false);
  const [streamData, setStreamData] = useState<LiveStreamData | null>(null);
  const [userId, setUserId] = useState<string>("");
  const [sessionId, setSessionId] = useState<string>("");

  // Chat functionality
  const {
    messages,
    count,
    currentQuiz,
    currentPoll,
    isLoadingMessages,
    sendMessage,
    submitQuizAnswer,
    votePoll,
    joinSession,
    leaveSession,
    clearCurrentQuiz,
    clearCurrentPoll,
  } = useViewerLiveStreamChat({
    sessionId: sessionId, // Using actual session ID from localStorage
    userId: userId,
    isLive: !!subscriberData,
  });

  // Initialize user ID and session ID
  useEffect(() => {
    const userDetails = getLocalItem("userDetails") as { id: string } || { id: "" };
    const currentSessionId = getLocalItem("currentSessionId") as string || "";
    
    setUserId(userDetails.id || `viewer-${Date.now()}`);
    setSessionId(currentSessionId);
  }, [getLocalItem]);

  // Auto join session when subscriber data and session ID are available
  useEffect(() => {
    if (subscriberData && userId && sessionId) {
      joinSession();
    }
  }, [subscriberData, userId, sessionId, joinSession]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (userId) {
        leaveSession();
      }
    };
  }, [userId, leaveSession]);

  // Handle end live stream
  const handleEndLive = () => {
    setIsLiveEnded(true);
  };

  // Handle leave session
  const handleLeaveSession = () => {
    if (sessionId) {
      socketServices.emit("leave_session", { sessionId });
    }
    
    // Leave the chat session
    leaveSession();
    
    // Leave the Agora channel
    leaveChannel();
    
    // Navigate back to home
    router.push("/");
  };

  // Update stream data when subscriber data is available
  useEffect(() => {
    if (subscriberData) {
      setStreamData({
        _id: '',
        instructorId: {
          _id: '',
          name: 'Instructor',
          image: null,
          bio: null
        },
        channelName: subscriberData.channelName,
        isLive: true,
        isScheduled: false,
        rtcToken: subscriberData.token,
        appId: subscriberData.appId,
        expireAt: subscriberData.expireAt,
        uid: subscriberData.uidNum,
        agoraRole: subscriberData.agoraRole,
        expire: false,
        notifiedBeforeStart: false,
        users: remoteUsers,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        __v: 0
      });
    }
  }, [subscriberData, remoteUsers]);


  // Show loading state while subscriber data is being loaded
  if (subscriberLoading || !subscriberData) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">
            {subscriberLoading ? 'Connecting to live stream...' : 'Loading live stream...'}
          </p>
          <div className="mt-4 text-sm text-gray-500">
            <p>Channel: {channelName}</p>
            <p>Status: {subscriberLoading ? 'Fetching data...' : 'Initializing...'}</p>
          </div>
        </div>
      </div>
    );
  }

  // Show error state if subscriber request failed
  if (subscriberError) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center max-w-md mx-auto p-6">
          <div className="text-red-500 text-xl mb-4">❌ Connection Error</div>
          <p className="text-lg mb-4 text-gray-600">{subscriberError}</p>
          <div className="space-y-3">
            <button 
              onClick={() => window.location.reload()} 
              className="w-full px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              🔄 Refresh Page
            </button>
            <button 
              onClick={() => router.back()} 
              className="w-full px-6 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition-colors"
            >
              ← Go Back
            </button>
          </div>
          <div className="mt-4 text-sm text-gray-500">
            <p>If the problem persists:</p>
            <ul className="text-left mt-2 space-y-1">
              <li>• Check your internet connection</li>
              <li>• Try refreshing the page</li>
              <li>• Contact support if issue continues</li>
            </ul>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div>
        <div className="grid grid-cols-1 lg:grid-cols-[70%_30%]">
          <div className="left-section relative">
            <div className="grid grid-cols-2 gap-4 absolute top-0 right-0 left-0">
              <div className="p-4">
                <button 
                  onClick={handleLeaveSession}
                  className="text-[30px] text-white hover:text-gray-300 transition-colors cursor-pointer bg-black bg-opacity-30 rounded-full w-10 h-10 flex items-center justify-center hover:bg-opacity-50"
                  title="Leave Session"
                >
                  &times;
                </button>
              </div>
              <div className="p-6 flex justify-end">
                <div className="inline-flex items-center justify-center rounded-[4px] bg-[#FF4242] h-[24px] w-auto p-2">
                  <Image src={ViewEyeIcon} alt="View Eye Icon" />
                  <span className="text-sm text-white pl-1">{remoteUsers?.length || 0}</span>
                </div>
              </div>
            </div>
            <AgoraVideoPlayerWrapperView
              channelName={subscriberData?.channelName || channelName}
              token={subscriberData?.token}
              uid={subscriberData?.uidNum}
              role={UserRole.AUDIENCE}
              onEndLive={handleEndLive}
              count={count}
                />
          </div>
          <div className="right-section h-screen flex flex-col">
            {/* tabs start */}
            <div className="flex-1 flex flex-col overflow-hidden">
              <Tabs defaultValue="chat" className="w-full flex flex-col h-full">
                <div className="custom-tab-2">
                  <TabsList className="border flex">
                    <TabsTrigger
                      value="chat"
                      className="group flex-1 flex items-center justify-center gap-2 data-[state=active]:bg-[#0F431F] data-[state=active]:text-white text-[#848D9B] bg-transparent px-6 py-2 transition-colors"
                    >
                      {/* White icon: only shown when active */}
                      <Image
                        className="hidden group-data-[state=active]:block"
                        src={ChatFillIcon}
                        alt="Chat Fill Icon"
                      />
                      {/* Black icon: only shown when inactive */}
                      <Image
                        className="block group-data-[state=active]:hidden"
                        src={ChatFillIcon2}
                        alt="Chat Fill Icon"
                      />
                    </TabsTrigger>

                    <TabsTrigger
                      value="quiz"
                      className="group flex-1 flex items-center justify-center gap-2 data-[state=active]:bg-[#0F431F] data-[state=active]:text-white text-[#848D9B] bg-transparent px-6 py-2 transition-colors"
                    >
                      <Image
                        className="hidden group-data-[state=active]:block"
                        src={HelpFillIcon}
                        alt="Help Fill Icon"
                      />
                      <Image
                        className="block group-data-[state=active]:hidden"
                        src={HelpFillIcon2}
                        alt="Help Fill Icon"
                      />
                    </TabsTrigger>

                    <TabsTrigger
                      value="poll"
                      className="group flex-1 flex items-center justify-center gap-2 data-[state=active]:bg-[#0F431F] data-[state=active]:text-white text-[#848D9B] bg-transparent px-6 py-2 transition-colors"
                    >
                      <Image
                        className="hidden group-data-[state=active]:block"
                        src={StatFillIcon}
                        alt="Stat Fill Icon"
                      />
                      <Image
                        className="block group-data-[state=active]:hidden"
                        src={StatFillIcon2}
                        alt="Stat Fill Icon"
                      />
                    </TabsTrigger>
                  </TabsList>
                </div>
                <>
                  <TabsContent value="chat" className="flex-1 overflow-y-auto">
                    <div className="px-4 py-3">
                      <h4 className="text-xl text-[#111111] font-pepi mb-4">
                        Chat
                      </h4>

                      {/* Chat Messages */}
                      <div className="space-y-4 mb-4">
                        <LiveStreamChatMessagesView
                          messages={messages}
                          currentUserId={userId}
                          isLoading={isLoadingMessages}
                        />
                      </div>

                      {/* Chat Input */}
                      <div className="space-y-3">
                        <LiveStreamChatInput
                          onSendMessage={sendMessage}
                          disabled={!subscriberData}
                        />
                      </div>
                    </div>
                  </TabsContent>

                  <TabsContent value="quiz" className="flex-1 overflow-y-auto">
                    <div className="px-4 py-3">
                      <h4 className="text-xl text-[#111111] font-pepi mb-4">
                        Quiz
                      </h4>
                      <div className="text-center text-gray-500">
                        <p>Quizzes will appear here when the instructor creates them</p>
                      </div>
                    </div>
                  </TabsContent>

                  <TabsContent value="poll" className="flex-1 overflow-y-auto">
                    <div className="px-4 py-3">
                      <h4 className="text-xl text-[#111111] font-pepi mb-4">
                        Poll
                      </h4>
                      <div className="text-center text-gray-500">
                        <p>Polls will appear here when the instructor creates them</p>
                      </div>
                    </div>
                  </TabsContent>
                </>
              </Tabs>
            </div>
            {/* tabs end */}
          </div>
        </div>
      </div>

      {/* Quiz Modal */}
      {currentQuiz && (
        <LiveStreamQuiz
          quiz={currentQuiz}
          onClose={clearCurrentQuiz}
          onAnswer={(optionIndex) => {
            submitQuizAnswer(currentQuiz.id, optionIndex);
          }}
        />
      )}

      {/* Poll Modal */}
      {currentPoll && (
        <LiveStreamPoll
          poll={currentPoll}
          onClose={clearCurrentPoll}
          onVote={(optionIndex) => {
            votePoll(currentPoll.id, optionIndex);
          }}
        />
      )}
    </div>
  );
};

export default page;