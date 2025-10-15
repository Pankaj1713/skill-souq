"use client";

import React, { useEffect, useRef } from "react";
import moment from 'moment';
import useTranslation from "@/hooks/useTranslation";

interface Message {
  id: string;
  userId: string;
  message: string;
  type: 'text' | 'image' | 'system';
  timestamp: string;
  userName?: string;
}

interface LiveStreamChatMessagesProps {
  messages: Message[];
  currentUserId?: string;
  isLoading?: boolean;
}

const LiveStreamChatMessagesView: React.FC<LiveStreamChatMessagesProps> = ({
  messages,
  currentUserId,
  isLoading = false,
}) => {
  const { t } = useTranslation();

  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom when new messages arrive
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const getInitial = (name: string) => name?.charAt(0)?.toUpperCase() || "?";
  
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

  if (isLoading) {
    return (
      <div className="h-[83vh] overflow-y-auto border rounded-lg p-4 bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#0F431F] mx-auto mb-2"></div>
          <p className="text-sm text-gray-600">{t('UPDATE.LIVE_STREAM_CHAT_INPUT.LOADING_MEESAGES')}</p>
        </div>
      </div>
    );
  }

  if (messages?.length === 0) {
    return (
      <div className="h-[83vh] overflow-y-auto border rounded-lg p-4 bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-500">{t('UPDATE.LIVE_STREAM_CHAT_INPUT.NO_MESSAGES_YET')}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="h-[83vh] overflow-y-auto border rounded-lg p-4 bg-gray-50">
      <div className="space-y-3">
        {messages?.map((message:any) => (
          <div key={message._id} className="flex space-x-3">
            <div
              className="w-8 h-8 rounded-full flex items-center justify-center text-white text-sm font-medium"
              style={{ backgroundColor: getNameColorById(message.userId) }}
            >
              {getInitial(message.userId?.name || message.userId?._id)}
            </div>
            <div className="flex flex-col flex-1">
              <div className="flex items-center space-x-2 mb-1">
                <span className="text-base font-semibold text-[#0F431F]">
                  {message.userId?.name || `User ${message.userId._id.slice(-4)}`}
                </span>
              </div>
              <div className="text-sm font-medium text-[#111111]">
                {(
                  <p className="whitespace-pre-wrap break-words">{message.message}</p>
                )}
              </div>
            </div>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>
    </div>
  );
};

export default LiveStreamChatMessagesView;
