import React, { Fragment, useEffect, useRef } from "react";
import moment from 'moment'

import ChatInput from "./ChatInput";
import { LoadingSpinner } from "@/lib/LoadingSpinner";

function MessageScrollList({
  isChatFetching,
  messageList,
  selectedConversation,
  userId
}: any) {
  const bottomRef = useRef<any>();
  const chatScrollRef = useRef<any>(null);

  useEffect(() => {
    if (bottomRef.current) {
      bottomRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messageList]);

  function getChatInputConditionally() {
    return <ChatInput userId={userId} />;
  }

  const getInitial = (name: string) => name?.charAt(0)?.toUpperCase() || "?";
  const orderedMessages = React.useMemo(() => [...(messageList || [])].reverse(), [messageList]);
  const nameColorPalette = [
    "#E53935", // red
    "#8E24AA", // purple
    "#3949AB", // indigo
    "#1E88E5", // blue
    "#00897B", // teal
    "#43A047", // green
    "#FDD835", // yellow
    "#FB8C00", // orange
    "#6D4C41", // brown
    "#546E7A"  // blue gray
  ];
  const getNameColorById = (id: string) => {
    if (!id) return nameColorPalette[0];
    let hash = 0;
    for (let i = 0; i < id.length; i++) {
      hash = (hash * 31 + id.charCodeAt(i)) >>> 0;
    }
    const idx = hash % nameColorPalette.length;
    return nameColorPalette[idx];
  };

  return (
    <>
      <div className="flex flex-col chat-message-section pt-8">
        <div
          ref={chatScrollRef}
          className="h-full nk-chat-panel p-4 md:px-8 md:py-4 pb-5 simplebar-scrollable-y lg:mb-5 flex-1 overflow-y-auto overflow-x-hidden no-scroll"
        >
          <div className="simplebar-content">
            <ul className="mb-0">
              {isChatFetching && (
                <div className="w-full flex items-center justify-center">
                  <LoadingSpinner color={"#0F431F"} />
                </div>
              )}

              {orderedMessages.map((item: any, i: number) => {
                const isMyMessage = item.send_by._id === userId;
                const messageType = item.type;
                const senderImage = item?.send_by?.image;
                const senderName = item?.send_by?.name || "";
                const prevItem = orderedMessages[i - 1];
                const isPrevSameSender = prevItem && prevItem?.send_by?._id === item?.send_by?._id;
                const isNextSameSender = (orderedMessages[i + 1] && orderedMessages[i + 1]?.send_by?._id === item?.send_by?._id);
                const isFirstInBlock = !isPrevSameSender;
                const isWithinBlock = isPrevSameSender;
                const isLastInBlock = !isNextSameSender;
                // Show avatar only for the first message in a block (both my and others)
                const shouldShowLeftAvatar = !isMyMessage && isFirstInBlock;
                const shouldShowRightAvatar = isMyMessage && isFirstInBlock;
                return (
                  <div
                    className={`flex ${
                      isMyMessage ? "justify-end" : "justify-start"
                    } ${isWithinBlock ? "mb-1" : "mb-3"}`}
                    key={i}
                  >
                    {/* Left avatar spacer (always reserves space) */}
                    <div className="mr-2 self-start w-8 flex-shrink-0">
                      {shouldShowLeftAvatar ? (
                        senderImage ? (
                          <img src={senderImage} alt={senderName} className="w-8 h-8 rounded-full object-cover" />
                        ) : (
                          <div className="w-8 h-8 rounded-full bg-[#E5E5E5] text-[#1D1E1C] flex items-center justify-center text-xs font-semibold">
                            {getInitial(senderName)}
                          </div>
                        )
                      ) : (
                        <div className="w-8 h-8" />
                      )}
                    </div>

                    <div className="max-w-[85%] md:max-w-[65%] lg:max-w-[45%]">
                      {isFirstInBlock && senderName && (
                        <div
                          className={`text-[14px] font-semibold mb-1 ${isMyMessage ? 'text-right' : 'text-left'}`}
                          style={{ color: isMyMessage ? '#5E5E5E' : getNameColorById(item?.send_by?._id) }}
                        >
                          {senderName}
                        </div>
                      )}
                      {messageType === "image" ? (
                        <div className={`relative rounded-xl min-w-[120px] ${
                          isMyMessage
                            ? (isFirstInBlock ? "rounded-tr-none" : "")
                            : (isFirstInBlock ? "rounded-tl-none" : "")
                        }`}>
                          <img src={item.message} alt="image" className="max-w-full h-48 object-cover rounded-inherit" />
                          <div className="absolute bottom-1 right-2 text-[10px] text-white/90 bg-black/30 px-1 py-[2px] rounded">
                            {moment(item?.createdAt).format("hh:mm A")}
                          </div>
                        </div>
                      ) : (
                        <div
                          className={`rounded-xl px-4 py-3 text-sm md:text-base break-words whitespace-pre-line min-w-[120px] inline-block max-w-full
                          ${
                            isMyMessage
                              ? `bg-primary text-white ${isFirstInBlock ? 'rounded-tr-none' : ''}`
                              : `bg-[#F2F2F2] text-black ${isFirstInBlock ? 'rounded-tl-none' : ''}`
                          }`}
                        >
                          <div dangerouslySetInnerHTML={{ __html: item.message }} />
                          <div className={`mt-1 w-full text-right text-[10px] ${isMyMessage ? "text-white/80" : "text-[#5E5E5E]"}`}>
                            {moment(item?.createdAt).format("hh:mm A")}
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Right avatar spacer (always reserves space) */}
                    <div className="ml-2 self-start w-8 flex-shrink-0">
                      {shouldShowRightAvatar ? (
                        senderImage ? (
                          <img src={senderImage} alt={senderName} className="w-8 h-8 rounded-full object-cover" />
                        ) : (
                          <div className="w-8 h-8 rounded-full bg-[#E5E5E5] text-[#1D1E1C] flex items-center justify-center text-xs font-semibold">
                            {getInitial(senderName)}
                          </div>
                        )
                      ) : (
                        <div className="w-8 h-8" />
                      )}
                    </div>
                  </div>
                );
              })}
            </ul>
          </div>
          <div ref={bottomRef} className="pb-2"></div>
        </div>
        {getChatInputConditionally()}
      </div>
    </>
  );
}

export default MessageScrollList;
