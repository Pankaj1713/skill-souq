"use client";

import React, { useState, useEffect } from "react";
import useTranslation from "@/hooks/useTranslation";

interface Quiz {
  id: string;
  sessionId: string;
  instructorId: string;
  question: string;
  options: string[];
  duration: number;
  createdAt: string;
}

interface LiveStreamQuizProps {
  quiz: Quiz;
  onClose: () => void;
  onAnswer?: (optionIndex: number) => void;
}

const LiveStreamQuiz: React.FC<LiveStreamQuizProps> = ({
  quiz,
  onClose,
  onAnswer,
}) => {
    const { t } = useTranslation();

  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [timeLeft, setTimeLeft] = useState(quiz.duration);
  const [hasAnswered, setHasAnswered] = useState(false);

  // Countdown timer
  useEffect(() => {
    if (timeLeft <= 0) {
      onClose();
      return;
    }

    const timer = setInterval(() => {
      setTimeLeft(prev => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [timeLeft, onClose]);

  const handleAnswer = (optionIndex: number) => {
    if (hasAnswered) return;
    
    setSelectedOption(optionIndex);
    setHasAnswered(true);
    onAnswer?.(optionIndex);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="fixed inset-0 z-50 bg-black bg-opacity-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg shadow-lg w-full max-w-md p-6">
        {/* Header */}
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-semibold text-[#0F431F]">{t('UPDATE.LIVE_STREAM_CHAT_INPUT_QUIZ')}</h3>
          <div className="flex items-center space-x-2">
            <div className="text-sm text-gray-600">{}</div>
            <div className={`text-lg font-bold ${timeLeft <= 10 ? 'text-red-500' : 'text-[#0F431F]'}`}>
              {formatTime(timeLeft)}
            </div>
          </div>
        </div>

        {/* Question */}
        <div className="mb-6">
          <h4 className="text-base font-medium text-[#111111] mb-2">
            {quiz.question}
          </h4>
        </div>

        {/* Options */}
        <div className="space-y-3 mb-6">
          {quiz.options.map((option, index) => (
            <button
              key={index}
              onClick={() => handleAnswer(index)}
              disabled={hasAnswered}
              className={`w-full p-3 text-left rounded-lg border transition-colors ${
                hasAnswered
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
          {hasAnswered && (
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

export default LiveStreamQuiz;
