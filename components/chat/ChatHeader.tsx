"use client";

import { selectConversationForChat } from "@/store/slice/chat.slice";
import { useAppDispatch } from "@/store/store";
import Link from "next/link";
import React, { useState } from "react";
import { IoChevronBackOutline } from "react-icons/io5";
import TotalFollowing from "../modal/TotalFollowing";
import useTranslation from "@/hooks/useTranslation";

function ChatHeader({ selectedConversation, goBackInMobile }: any) {
  const [isOpen, setIsOpen] = useState(false);
  const dispatch = useAppDispatch();
  const { t } = useTranslation();


  return (
    <>
      <div className="p-2 md:p-4 border-b border-[#E5E5E5] bg-[#ffffff] sticky top-1 z-10 mt-16 border-t border-[#E5E5E5] md:border-t-0">
        <div className="grid items-center grid-cols-12">
          <div className="col-span-8">
            <div className="flex items-center cursor-pointer">
              <div
                className="block ltr:mr-2 rtl:ml-2 lg:hidden cursor-pointer"
                onClick={
                  false
                    ? goBackInMobile
                    : () => {
                        dispatch(selectConversationForChat(null));
                      }
                }
              >
                <IoChevronBackOutline size={30} color="#0F431F" className="" />
              </div>
              <div className="flex items-center cursor-pointer">
                <div className="mr-3 rtl:ml-3 ltr:mr-3">
                  <img
                    src={
                      selectedConversation.image
                        ? selectedConversation.image
                        : "/image.png"
                    }
                    className={`rounded-full chat-header-image`}
                  />
                </div>
                <div className="flex-grow overflow-hidden">
                  <div className="flex items-center gap-2">
                    <h5 className="mb-0 truncate text-[18px] lato-bold ltr:block rtl:hidden">
                      <Link
                        href={""}
                        className={`text-[#1D1E1C] font-semibold  hover:text-primary`}
                      >
                        {selectedConversation?.name ?? "User"}
                      </Link>
                    </h5>
                  </div>
                  <div className="flex items-center gap-2" onClick={() => setIsOpen(true)}>
                    <h5 className="mb-0 truncate text-[14px] lato-bold ltr:block rtl:hidden cursor-pointer underline">
                        {t('UPDATE.CHAT_HEADER.CLICK_HERE_FOR_MEMBER_INFO')}
                    </h5>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <TotalFollowing isOpen={isOpen} onClose={() => setIsOpen(false)} selectedConversation={selectedConversation} />
    </>
  );
}

export default ChatHeader;
