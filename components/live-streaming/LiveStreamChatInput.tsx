"use client";

import React, { useState } from "react";
import Image from "next/image";
import enterChatIcon from "../../public/enter-chat-icon.svg";
import useTranslation from "@/hooks/useTranslation";

interface LiveStreamChatInputProps {
  onSendMessage: (message: string, type: 'text' | 'image') => void;
  disabled?: boolean;
}

const LiveStreamChatInput: React.FC<LiveStreamChatInputProps> = ({
  onSendMessage,
  disabled = false,
}) => {
    const { t } = useTranslation();

  const [message, setMessage] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (message.trim() && !disabled) {
      onSendMessage(message, 'text');
      setMessage("");
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      <div className="flex space-x-2">
        <input
          className="flex-1 border border-[#D6DCD8] rounded-lg p-3 h-[50px] placeholder:text-[14px] placeholder:text-[#696E6A] focus:outline-none focus:ring-2 focus:ring-[#0F431F] focus:border-transparent disabled:opacity-50 disabled:cursor-not-allowed"
          type="text"
          placeholder={t('UPDATE.LIVE_STREAM_CHAT_INPUT.WRITE_A_COMMENT')}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          onKeyDown={handleKeyDown}
          disabled={disabled}
        />
        <button
          type="submit"
          disabled={!message.trim() || disabled}
          className="bg-[#0F431F] rounded-lg w-[50px] h-[50px] flex justify-center items-center hover:bg-[#0a2f15] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <Image src={enterChatIcon} alt="Enter Chat Icon" />
        </button>
      </div>
    </form>
  );
};

export default LiveStreamChatInput;
