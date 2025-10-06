"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";

import AgoraVideoPlayerWrapper from "@/components/live-streaming/AgoraVideoPlayerWrapper";
import { UserRole } from "@/lib/agoraConfig";
import enterChatIcon from "../../public/enter-chat-icon.svg";
import ViewEyeIcon from "../../public/view-eye-icon.svg";

// Type definitions for viewer-only functionality
interface ChatMessage {
  id: string;
  username: string;
  message: string;
  timestamp: Date;
}

const page = () => {
  // Live stream state
  const [isLiveEnded, setIsLiveEnded] = useState(false);

  // Chat state
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([]);
  const [newMessage, setNewMessage] = useState("");

  // Chat handlers
  const handleSendMessage = () => {
    if (newMessage.trim()) {
      const message: ChatMessage = {
        id: Date.now().toString(),
        username: "You", // In a real app, this would be the actual username
        message: newMessage.trim(),
        timestamp: new Date(),
      };
      setChatMessages(prev => [...prev, message]);
      setNewMessage("");
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  // Handle end live stream
  const handleEndLive = () => {
    setIsLiveEnded(true);
    // You can add navigation or other logic here
    console.log("Live stream ended by instructor");
  };

  const [token, setToken] = useState<string | null>(null);

      const fetchToken = async () => {
        try {
          const channelName = "skillsouq-live";
          const tokenServer = "http://192.168.1.93:8080";
          const role = 'subscriber';
          const uid = 2001;
          const url = `${tokenServer}/rtc/${channelName}/${role}/uid/${uid}`;
          
          const res = await fetch(url);
          
          if (!res.ok) {
            return null;
          }
          
          const json = await res.json();
          return json?.rtcToken || json?.token || null;
        } catch (e) {
          return null;
        }
      };

  useEffect(() => {
    const getToken = async () => {
      const fetchedToken = await fetchToken();
      setToken(fetchedToken);
    };

    getToken();
  }, []);

  return (
    <div>
      <div>
        <div className="grid grid-cols-1 lg:grid-cols-[70%_30%]">
          <div className="left-section relative">
            <div className="grid grid-cols-2 gap-4 absolute top-0 right-0 left-0">
              <div className="p-4">
                <button className="text-[30px] text-white">&times;</button>
              </div>
              <div className="p-6 flex justify-end">
                <div className="inline-flex items-center justify-center rounded-[4px] bg-[#FF4242] h-[24px] w-auto p-2">
                  <Image src={ViewEyeIcon} alt="View Eye Icon" />
                  <span className="text-sm text-white pl-1">10</span>
                </div>
              </div>
            </div>
            <AgoraVideoPlayerWrapper
              channelName="skillsouq-live"
              token={token || undefined}
              uid={2001}
              role={UserRole.AUDIENCE}
              onEndLive={handleEndLive}
                />
          </div>
          <div className="right-section h-screen flex flex-col">
            <div className="px-4">
              {/* <div className="mb-3">
                <h5 className="text-lg font-semibold mb-2">
                  Learn Project Management
                </h5>
                <p className="text-base text-[#696E6A]">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                  Quisque vitae magna feugiat lectus accumsan lacinia. Morbi
                  dictum tortor id placerat consequat.
                </p>
              </div> */}
            </div>

            {/* Chat Section */}
            <div className="flex-1 flex flex-col overflow-hidden">
              <div className="px-4 py-3">
                <h4 className="text-xl text-[#111111] font-pepi mb-4">
                  Live Chat
                </h4>

                {/* Chat Messages */}
                <div className="space-y-4 mb-4">
                  <div className="h-[60vh] overflow-y-auto border rounded-lg p-4 bg-gray-50">
                    <div className="space-y-3">
                      {/* Sample messages */}
                      {[...Array(10)].map((_, i) => (
                        <div key={i} className="flex space-x-3">
                          <img
                            src="https://ui-avatars.com/api/?name=User&size=32"
                            className="w-8 h-8 rounded-full"
                          />
                          <div className="flex flex-col">
                            <span className="text-base font-semibold text-[#0F431F] pt-[2px] pb-1">
                              User {i + 1}
                            </span>
                            <span className="text-sm font-medium text-[#111111]">
                              {i === 0 ? "Great session!" : 
                               i === 1 ? "Thanks for the explanation" :
                               i === 2 ? "Can you repeat that?" :
                               "Awesome content!"}
                            </span>
                          </div>
                        </div>
                      ))}
                      
                      {/* User's own messages */}
                      {chatMessages.map((message) => (
                        <div key={message.id} className="flex space-x-3">
                          <img
                            src="https://ui-avatars.com/api/?name=You&size=32"
                            className="w-8 h-8 rounded-full"
                          />
                          <div className="flex flex-col">
                            <span className="text-base font-semibold text-[#0F431F] pt-[2px] pb-1">
                              {message.username}
                            </span>
                            <span className="text-sm font-medium text-[#111111]">
                              {message.message}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Chat Input */}
                <div className="space-y-3">
                  <div className="flex space-x-2">
                    <input
                      value={newMessage}
                      onChange={(e) => setNewMessage(e.target.value)}
                      onKeyPress={handleKeyPress}
                      className="flex-1 border border-[#D6DCD8] rounded-lg p-3 h-[50px] placeholder:text-[14px] placeholder:text-[#696E6A] focus:outline-none focus:ring-2 focus:ring-[#0F431F] focus:border-transparent"
                      type="text"
                      placeholder="Write a comment..."
                    />
                    <button 
                      onClick={handleSendMessage}
                      className="bg-[#0F431F] rounded-lg w-[50px] h-[50px] flex justify-center items-center hover:bg-[#0a2f15] transition-colors"
                    >
                      <Image src={enterChatIcon} alt="Enter Chat Icon" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default page;
