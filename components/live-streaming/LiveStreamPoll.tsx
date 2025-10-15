"use client";

import React, { useState } from "react";
import useTranslation from "@/hooks/useTranslation";

interface Poll {
  id: string;
  sessionId: string;
  question: string;
  options: string[];
  createdAt: string;
}

interface LiveStreamPollProps {
  poll: Poll;
  onClose: () => void;
  onVote?: (optionIndex: number) => void;
}

const LiveStreamPoll: React.FC<LiveStreamPollProps> = ({
  poll,
  onClose,
  onVote,
}) => {
    const { t } = useTranslation();

  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [hasVoted, setHasVoted] = useState(false);

  const handleVote = (optionIndex: number) => {
    if (hasVoted) return;
    
    setSelectedOption(optionIndex);
    setHasVoted(true);
    onVote?.(optionIndex);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black bg-opacity-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg shadow-lg w-full max-w-md p-6">
        {/* Header */}
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-semibold text-[#0F431F]">{t('UPDATE.LIVE_STREAM_CHAT_INPUT.LIVE_POLL')}</h3>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 text-xl"
          >
            ×
          </button>
        </div>

        {/* Question */}
        <div className="mb-6">
          <h4 className="text-base font-medium text-[#111111] mb-2">
            {poll.question}
          </h4>
        </div>

        {/* Options */}
        <div className="space-y-3 mb-6">
          {poll.options.map((option, index) => (
            <button
              key={index}
              onClick={() => handleVote(index)}
              disabled={hasVoted}
              className={`w-full p-3 text-left rounded-lg border transition-colors ${
                hasVoted
                  ? selectedOption === index
                    ? 'bg-[#0F431F] text-white border-[#0F431F]'
                    : 'bg-gray-100 text-gray-500 border-gray-200'
                  : 'bg-white text-[#111111] border-gray-300 hover:border-[#0F431F] hover:bg-gray-50'
              }`}
            >
              <span className="font-medium">{String.fromCharCode(65 + index)}.</span> {option}
            </button>
          ))}
        </div>

        {/* Actions */}
        <div className="flex justify-end space-x-3">
          {hasVoted && (
            <button
              onClick={onClose}
              className="px-4 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition-colors"
            >
              {t('UPDATE.LIVE_STREAM_CHAT_INPUT.CLOSE')}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default LiveStreamPoll;
