"use client";

import React from "react";
import Link from "next/link";

import { formatMessageTime } from "@/lib/validationUtils";
import { RootState, useAppDispatch, useAppSelector } from "@/store/store";
import { selectConversationForChat } from "@/store/slice/chat.slice";
import { LoadingSpinner } from "@/lib/LoadingSpinner";
import socketServices from "@/lib/services/SocketServices";
import { useLocalGetItem } from "@/lib/localStorage";
import useTranslation from "@/hooks/useTranslation";


const ConversationCard = ({ chatList, isLoading, setChatList }: any) => {
  const { t } = useTranslation();

  const dispatch = useAppDispatch();
  const getItem = useLocalGetItem();

  const selectedConversation = useAppSelector(
    (state: RootState) => state.chatHandler.selectedConversationDetails
  );

  function handleSelectConversation(data: any) {
    console.log(data, "data");
    const userDetails = (getItem("userDetails") as {
      id: string;
    }) || { id: " " };
    dispatch(
      selectConversationForChat({
        conversationId: data?._id,
        name: data?.courseId?.title,
        Id: data?.courseId?._id,
        image: data?.courseId?.courseImages[0],
        member: data?.members,
      })
    );
    const payload = {
      messageId: data?.retrive_last_message?._id,
      userId: userDetails.id,
    };
    socketServices.emit("read_message", payload);

    try {
      setChatList((prev: any[]) =>
        (prev || []).map((c: any) =>
          c?._id === data?._id ? { ...c, unread_count: 0 } : c
        )
      );
    } catch (e) {}
  }

  return (
    <>
      <ul>
        {chatList?.length > 0 &&
          chatList.map((item: any) => {
            return (
              <li
                className={`conversation-card px-4 py-[15px] w-full group hover:bg-primary bg-[#ffff] transition-all ease-in-out border-b  border-white/5 ${
                  selectedConversation?.conversationId == item?._id
                    ? "bg-primary"
                    : ""
                }`}
                key={item._id}
                onClick={() => handleSelectConversation(item)}
              >
                <Link href={""} className="cursor-pointer">
                  <div className="flex relative">
                    <div className="relative self-center me-3 shrink-0">
                      <img
                        src={
                          item?.courseId?.courseImages[0]
                            ? item?.courseId?.courseImages[0]
                            : "/image.png"
                        }
                        className={`rounded-full w-9 h-9 lg:w-[50px] lg:h-[50px] object-cover`}
                        alt=""
                      />
                      {/* <span
                        className={`absolute w-3.5 h-3.5 ${
                          true ? "bg-[#7EF269]" : "bg-slate-500"
                        } border-[1px] border-white rounded-full top-7 -right-1`}
                      ></span> */}
                    </div>

                    <div className="flex-grow overflow-hidden">
                      <div className="flex items-center gap-1">
                        <h5
                          className={`conversation-username font-semibold mb-0 text-[#1D1E1C] truncate lato-bold group-hover:text-white ${
                            selectedConversation?.conversationId == item?._id
                              ? "text-white"
                              : ""
                          }`}
                        >
                          {item?.courseId?.title}
                        </h5>
                      </div>
                      <p
                        className={`conversation-lastmessage mb-0 mt-0 max-w-[80%] ${
                          3 > 0 ? "text-[#1D1E1C]" : "text-gray-400"
                        } lato-regular text-[14px] truncate group-hover:text-white ${
                          selectedConversation?.conversationId == item?._id
                            ? "text-white"
                            : ""
                        }`}
                      >
                        {item?.retrive_last_message?.message?.length > 30
                          ? item?.retrive_last_message?.message?.substring(
                              0,
                              30
                            ) + "..."
                          : item?.retrive_last_message?.message}
                      </p>
                    </div>
                    <div className="flex flex-col items-center gap-2  min-w-[50px]">
                      <div
                        className={`${
                          3 > 0 ? "text-[#1D1E1C]" : "text-white"
                        } group-hover:text-white lato-regular text-[12px] shrink-0 ${
                          selectedConversation?.conversationId == item?._id
                            ? "text-white"
                            : ""
                        }`}
                      >
                        {formatMessageTime(item?.updatedAt)}
                      </div>
                      <div className="flex items-center justify-end gap-2  w-full">
                        {item?.unread_count > 0 && (
                          <div className="ml-auto rounded-full !w-5 !h-5 bg-[#FB8888] flex items-center justify-center text-white text-xs">
                            <span className="text-white text-xs">
                              {item?.unread_count}
                            </span>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </Link>
              </li>
            );
          })}
      </ul>
      {(!chatList || chatList.length == 0) && !isLoading && (
        <h5 className="text-center text-white">{t('UPDATE.CHAT_CONVERSATION_CARD.NO_CHATS_FOUND')}</h5>
      )}
      {isLoading && (
        <div className="flex items-center justify-center w-full ">
          <LoadingSpinner size={30} color={"#0F431F"} />{" "}
        </div>
      )}
    </>
  );
};

export default ConversationCard;
