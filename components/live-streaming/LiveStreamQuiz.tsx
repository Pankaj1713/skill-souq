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
  correctAnswer?: number;
  userAnswer?: number;
  isAnswered?: boolean;
  showResults?: boolean;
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
  const [hasAnswered, setHasAnswered] = useState(quiz.isAnswered || false);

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
    if (hasAnswered || quiz.showResults) return;
    
    setSelectedOption(optionIndex);
    setHasAnswered(true);
    onAnswer?.(optionIndex);
  };

  // Get option styling based on results
  const getOptionStyle = (optionIndex: number) => {
    const showResults = quiz.showResults || hasAnswered;
    const isSelected = selectedOption === optionIndex;
    const isCorrect = quiz.correctAnswer === optionIndex;
    
    if (!showResults) {
      return 'bg-white text-[#111111] border-gray-300 hover:border-[#0F431F] hover:bg-gray-50';
    }
    
    if (isCorrect) {
      return 'bg-green-500 text-white border-green-500';
    }
    
    if (isSelected && !isCorrect) {
      return 'bg-red-500 text-white border-red-500';
    }
    
    return 'bg-gray-100 text-gray-500 border-gray-200';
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
          {quiz.options.map((option, index) => {
            const showResults = quiz.showResults || hasAnswered;
            const isCorrect = quiz.correctAnswer === index;
            const isSelected = selectedOption === index;
            
            return (
              <div key={index} className="relative">
                <button
                  onClick={() => handleAnswer(index)}
                  disabled={hasAnswered || quiz.showResults}
                  className={`w-full p-3 text-left rounded-lg border transition-colors relative ${
                    getOptionStyle(index)
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <span className="font-medium">{String.fromCharCode(65 + index)}.</span> {option}
                    </div>
                    {showResults && (
                      <div className="ml-2">
                        {isCorrect && (
                          <span className="text-green-200 text-lg">✓</span>
                        )}
                        {isSelected && !isCorrect && (
                          <span className="text-red-200 text-lg">✗</span>
                        )}
                      </div>
                    )}
                  </div>
                </button>
              </div>
            );
          })}
        </div>

        {/* Result Summary */}
        {hasAnswered && quiz.correctAnswer !== undefined && (
          <div className="mb-6 p-4 rounded-lg border">
            <div className="flex items-center justify-center">
              {selectedOption === quiz.correctAnswer ? (
                <div className="text-center">
                  <div className="text-green-500 text-2xl mb-2">🎉</div>
                  <p className="text-green-600 font-semibold">Correct Answer!</p>
                  <p className="text-sm text-gray-600">Well done!</p>
                </div>
              ) : (
                <div className="text-center">
                  <div className="text-red-500 text-2xl mb-2">😔</div>
                  <p className="text-red-600 font-semibold">Incorrect Answer</p>
                  <p className="text-sm text-gray-600">
                    The correct answer was: <span className="font-medium">{String.fromCharCode(65 + quiz.correctAnswer)}</span>
                  </p>
                </div>
              )}
            </div>
          </div>
        )}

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
