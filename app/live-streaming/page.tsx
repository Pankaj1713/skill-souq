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
            <iframe
              className="w-full h-screen"
              src="https://www.youtube.com/embed/dQw4w9WgXcQ"
              title="Dummy Video"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            >
            </iframe>
           
        </div>
        <div className="right-section">
          <div className="p-4">
            <div className="mb-3">
              <h5 className="text-lg font-semibold mb-2">Learn Project Management</h5>
              <p className="text-base text-[#696E6A]">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quisque vitae magna feugiat lectus accumsan lacinia. Morbi dictum tortor id placerat consequat.
              </p>
            </div>
          </div>

          {/* tabs start */}
          <div className="pt-4">
            <Tabs defaultValue="chat" className="w-full">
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
    value="help"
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
    value="stat"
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

                <TabsContent value="chat">
                  <div className="chat-section">
                    <div className="px-4 border-b border-b-[#D6DCD8] py-3">
                      <h4 className="text-xl text-[#111111] font-pepi">Chat</h4>
                    </div>

                    <div className="chating-area">
                      <div className="p-4">
                        <div className="h-[38.5vh] overflow-y-scroll">
                          <div className="flex space-x-3 mb-3">
                            <img src="https://ui-avatars.com/api/?name=John+Doe&size=32" className="w-8 h-8 rounded-full" />
                            <div className="flex flex-col">
                              <span className="text-base font-semibold text-[#0F431F] pt-[2px] pb-1">John Doe</span>
                              <span className="text-sm font-medium text-[#111111]">Hii!</span>
                            </div>
                          </div>
                          <div className="flex space-x-3 mb-3">
                            <img src="https://ui-avatars.com/api/?name=John+Doe&size=32" className="w-8 h-8 rounded-full" />
                            <div className="flex flex-col">
                              <span className="text-base font-semibold text-[#0F431F] pt-[2px] pb-1">John Doe</span>
                              <span className="text-sm font-medium text-[#111111]">Hii!</span>
                            </div>
                          </div>
                          <div className="flex space-x-3 mb-3">
                            <img src="https://ui-avatars.com/api/?name=John+Doe&size=32" className="w-8 h-8 rounded-full" />
                            <div className="flex flex-col">
                              <span className="text-base font-semibold text-[#0F431F] pt-[2px] pb-1">John Doe</span>
                              <span className="text-sm font-medium text-[#111111]">Nice to meet you!</span>
                            </div>
                          </div>
                          <div className="flex space-x-3 mb-3">
                            <img src="https://ui-avatars.com/api/?name=John+Doe&size=32" className="w-8 h-8 rounded-full" />
                            <div className="flex flex-col">
                              <span className="text-base font-semibold text-[#0F431F] pt-[2px] pb-1">John Doe</span>
                              <span className="text-sm font-medium text-[#111111]">Can you help me?</span>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="flex space-x-2 px-4 pb-2">
                    <input className="flex-1 border border-[#D6DCD8] rounded-[5px] p-4 h-[50px] placeholder:text-[14px] placeholder:text-[#696E6A]" type="text" placeholder="Write a comment..." />
                    <button className="bg-[#0F431F] rounded-[5px] w-[50px] h-[50px] flex justify-center hover:bg-primary/90 transition-colors duration-300">
                      <Image
                        src={enterChatIcon}
                        alt="Enter Chat Icon"
                      />
                    </button>
                  </div>
                </TabsContent>

                <TabsContent value="help">
                  <div className="px-4 py-3">
                    <h4 className="text-xl text-[#111111] font-pepi">Help</h4>
                  </div>

                </TabsContent>

                <TabsContent value="stat">
                  <div className="px-4 py-3">
                    <h4 className="text-xl text-[#111111] font-pepi">Stat</h4>
                  </div>
                </TabsContent>

              </>
            </Tabs>
          </div>
          {/* tabs end */}




        </div>
      </div>
    </div>
    </div>
  )
}

export default page