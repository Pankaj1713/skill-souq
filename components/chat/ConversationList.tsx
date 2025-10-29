"use client";

import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import { debounce } from "lodash";
import ConversationCard from "./ConversationCard";
import socketServices from "@/lib/services/SocketServices";
import { useLocalGetItem } from "@/lib/localStorage";
import { LoadingSpinner } from "@/lib/LoadingSpinner";
import useTranslation from "@/hooks/useTranslation";


function ConversationList() {
  const { t } = useTranslation();

  const scrollContainerRef = useRef<any>();

  const bottomRef = useRef<any>(null);
  const [messageList, setMessageList] = useState([]);
  const [searchText, setSearchText] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [chatList, setChatList] = useState([]);
  const getItem = useLocalGetItem();

  useLayoutEffect(() => {
    document.body.classList.add("no-scroll");
    return () => document.body.classList.remove("no-scroll");
  }, []);

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      bottomRef?.current?.scrollIntoView({ behavior: "smooth", block: "end" });
    }, 0);

    return () => clearTimeout(timeoutId);
  }, [messageList]);

  const [data, setData] = useState([]);
  const [search, setSearch] = useState("");
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  // debounced fetch
  const debouncedFetchData = useRef(
    debounce((searchValue) => {
      fetchData(searchValue);
    }, 500)
  ).current;

  const fetchData = (searchValue = "") => {
    const userDetails = (getItem("userDetails") as {
      id: string;
    }) || { id: " " };
    
    // Check if user is logged in
    if (!userDetails.id || userDetails.id === " ") {
      setIsLoading(false);
      return;
    }
    
    const payload: any = {
      page: 0,
      limit: 10,
      order: "desc",
      userId: userDetails.id,
    };

    if (searchValue) {
      payload.search = searchValue;
    }

    // Always set up listener for each request to ensure it's active
    socketServices.on("conversations_response", (msg: any) => {
      const list = msg?.data || [];
      setData(list);
      setChatList(list);
      setIsLoading(false);
    });

    // Emit the request
    socketServices.emit("conversations", payload);

    // Set a timeout to handle cases where no response is received
    const timeoutId = setTimeout(() => {
      if (isLoading) {
        setIsLoading(false);
      }
    }, 10000); // 10 second timeout
    
    // Store timeout ID for cleanup if needed
    return timeoutId;
  };
  // handle search change
  useEffect(() => {
    setSearch(searchText);
    
    // Cancel any pending debounced calls
    debouncedFetchData.cancel();
    
    if (searchText.trim()) {
      // Use debounced search for non-empty text
      debouncedFetchData(searchText);
    } else {
      // Immediate fetch for empty search (show all conversations)
      fetchData("");
    }
  }, [searchText]);

  // socket + interval setup
  useEffect(() => {
    setIsLoading(true);
    
    // Try to fetch data immediately, then retry if needed
    const attemptFetch = () => {
      fetchData("");
    };
    
    // Initial attempt
    attemptFetch();
    
    // Retry after 2 seconds if still loading (in case socket wasn't ready)
    const retryTimeout = setTimeout(() => {
      if (isLoading) {
        attemptFetch();
      }
    }, 2000);

    // periodic refresh only when no search text
    // if (!searchText) {
    //   intervalRef.current = setInterval(() => {
    //     fetchData("");
    //   }, 5000);
    // }

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current as any);
      clearTimeout(retryTimeout);
      // Cancel any pending debounced calls
      debouncedFetchData.cancel();
    };
  }, []);

  return (
    <div className="conversationList relative overflow-hidden w-full lg:w-[380px] lg:flex-shrink-0 lg:border-r border-[#E5E5E5] pb-24 sm:pb-[130px] mt-16 border-t border-[#E5E5E5] bg-[#ffffff]">
      <div className=" px-5 py-5 md:mt-0">
        <div className="flex flex-row gap-4 justify-between border border-[#E5E5E5] rounded-lg flex-wrap">
          <div className=" w-full">
            <div className="relative">
              <div className="absolute inset-y-0 start-0 flex items-center ps-3 pointer-events-none">
                <svg
                  width="21"
                  height="21"
                  viewBox="0 0 21 21"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M15.7771 14.5397L19.5245 18.2871L18.2871 19.5245L14.5397 15.7771C13.1923 16.8551 11.4835 17.5 9.625 17.5C5.278 17.5 1.75 13.972 1.75 9.625C1.75 5.278 5.278 1.75 9.625 1.75C13.972 1.75 17.5 5.278 17.5 9.625C17.5 11.4835 16.8551 13.1923 15.7771 14.5397ZM14.0216 13.8904C15.0916 12.7878 15.75 11.2836 15.75 9.625C15.75 6.24094 13.0091 3.5 9.625 3.5C6.24094 3.5 3.5 6.24094 3.5 9.625C3.5 13.0091 6.24094 15.75 9.625 15.75C11.2836 15.75 12.7878 15.0916 13.8904 14.0216L14.0216 13.8904Z"
                    fill="#23262F"
                  />
                </svg>
              </div>

              <input
                type="search"
                id="default-search"
                value={searchText}
                className="block w-full p-3 ps-10 text-sm text-[#5E5E5E] border-0 rounded-lg focus:outline-0 placeholder:text-[#5E5E5E]"
                placeholder={t('UPDATE.CHAT_CONVERSATION_LIST.SEARCH_PLACEHOLDER')}
                onChange={(e) => setSearchText(e.target.value)}
              ></input>
            </div>
          </div>
        </div>
      </div>
      {/*Start Chat Message List*/}
      <div
        ref={scrollContainerRef}
        className="px-2 overflow-y-auto overflow-x-hidden max-h-full no-scroll scroll-smooth conversationList-scrollable-area"
      >
        <ul className="chat-user-list">
          <ConversationCard chatList={chatList} isLoading={isLoading} setChatList={setChatList} />
        </ul>

        {(!chatList || chatList.length == 0) && !isLoading && (
          <h5 className="text-center text-primary font-semibold text-[20px]">
            {t('UPDATE.CHAT_CONVERSATION_LIST.NO_CHATS_FOUND')}
          </h5>
        )}

        {isLoading && (
          <div className="flex items-center justify-center w-full ">
            <LoadingSpinner size={30} color="white" />
          </div>
        )}
      </div>
      {/*END Chat Message List*/}
    </div>
  );
}

export default ConversationList;
