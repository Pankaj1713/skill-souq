import React from "react";
import useTranslation from "@/hooks/useTranslation";

import Chat from "../../app/assets/images/unselected-chat.svg";

function NoMessageScreen() {
  const { t } = useTranslation();

  const NoSelectedChatJSX = (
    <div className="simplebar-content hidden md:block">
      <div className=" flex items-center justify-center flex-col h-full text-center">
        <div className="mb-6">
          <img className="max-w-[400px] w-full" src={Chat.src} />
        </div>
        <div className="">
          <p className=" text-[#1D1E1C] font-semibold text-base lato-500 m-0">
          Welcome to the group! 
          </p>
          <p className=" text-[#1D1E1C] font-semibold text-base lato-500 m-0">
             Start connecting and exploring discussions.
          </p>
        </div>
      </div>
    </div>
  );

  return (
    <div className="chat-message-section flex items-center justify-center">
      {NoSelectedChatJSX}
    </div>
  );
}

export default NoMessageScreen;
