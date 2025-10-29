"use client";

import React, { useEffect, useLayoutEffect, useState } from "react";

import ConversationList from "./ConversationList";
import MessageScrollList from "./MessageScrollList";
import ChatHeader from "./ChatHeader";
import { RootState, useAppSelector } from "@/store/store";
import socketServices from "@/lib/services/SocketServices";
import NoMessageScreen from "./NoMessageScreen";
import { useLocalGetItem } from "@/lib/localStorage";
import useTranslation from "@/hooks/useTranslation";


const Chat = () => {
  const { t } = useTranslation();

  const [userId, setUserId] = useState<any>(null);
  const [messageList, setMessageList] = useState<any>([]);
  const selectedConversation = useAppSelector(
    (state: RootState) => state.chatHandler.selectedConversationDetails
  );
  const [isChatFetching, setIsChatFetching] = useState(true);
  const [isMobile, setIsMobile] = useState(false);
  const getItem = useLocalGetItem();

  useEffect(() => {
    const userDetails = (getItem("userDetails") as {
      id: string;
    }) || { id: " " };
    setUserId(userDetails.id);
  }, []);

  useEffect(() => {
    if (selectedConversation) {
      // reset local state when switching to a new conversation
      setIsChatFetching(true);
      setMessageList([]);
      socketServices.emit("join_connection", {
        connection_id: selectedConversation?.conversationId,
      });
      const userDetails = (getItem("userDetails") as {
        id: string;
      }) || { id: " " };
      const payload = {
        connection_id: selectedConversation?.conversationId,
        userId: userDetails.id,
        page: 0,
        limit: 100,
        order: "desc",
      };
      socketServices.emit("chat_details", payload);
      socketServices.on("chat_details_response", (data: any) => {
        setIsChatFetching(false);
        setMessageList(data.data.data);
      });

      // listen for new incoming messages
      socketServices.on("receive_message", (data: any) => {
          setMessageList((prev: any) => [data.data, ...prev]);
        // }
      });
    }

    return () => {
      socketServices.emit("leave_connection", {
        connection_id: selectedConversation?.conversationId,
      });
      socketServices.removeListener("receive_message");
      socketServices.removeListener("room_joined");
      socketServices.removeListener("chat_details_response");
    };
  }, [selectedConversation]);

  useLayoutEffect(() => {
    const isMobile = typeof window !== "undefined" && window.innerWidth < 768;
    setIsMobile(isMobile);
    document.body.classList.add("no-scroll");
    return () => document.body.classList.remove("no-scroll");
  }, []);

  return !isMobile ? (
    <main className="chat-screen flex w-full bg-[#ffffff] pt-2 mt-1">
      <ConversationList />

      <div className="w-full overflow-hidden transition-all duration-150 user-chat user-chat-show mt-16 border-t border-[#E5E5E5] ">
        <div className="lg:flex">
          <div className="relative w-full">
            {selectedConversation && (
              <ChatHeader selectedConversation={selectedConversation} />
            )}
            {selectedConversation && (
              <MessageScrollList
                isChatFetching={isChatFetching}
                messageList={messageList}
                selectedConversation={selectedConversation}
                userId={userId}
              />
            )}
            {!selectedConversation && <NoMessageScreen />}
          </div>
        </div>
      </div>
    </main>
  ) : (
    <main className={"chat-screen w-full bg-[#ffffff] border-t border-[#E5E5E5] "}>
      {!selectedConversation && <ConversationList />}

      <div className="w-full overflow-hidden transition-all duration-150 user-chat user-chat-show">
        <div className="lg:flex ">
          {/*start chat conversation section*/}
          <div className=" w-full ">
            {selectedConversation && (
              <div className="mobile-chat-header-container">
                {selectedConversation && (
                  <ChatHeader selectedConversation={selectedConversation} />
                )}
              </div>
            )}

            {selectedConversation && (
              <MessageScrollList
                isChatFetching={isChatFetching}
                messageList={messageList}
                selectedConversation={selectedConversation}
                userId={userId}
              />
            )}
            {!selectedConversation && <NoMessageScreen />}
          </div>
        </div>
      </div>
    </main>
  );
};

export default Chat;
