import { useEffect, useState, useCallback } from "react";
import { toast } from "sonner";

import socketServices from "@/lib/services/SocketServices";
import { useRouter } from "next/navigation";

interface Message {
  id: string;
  userId: string;
  message: string;
  type: "text" | "image" | "system";
  timestamp: string;
  userName?: string;
}

interface Quiz {
  _id: string;
  sessionId: string;
  instructorId: string;
  question: string;
  options: string[];
  duration: number;
  createdAt: string;
  correctOption: number;
  responses: any[];
  startedAt: string;
  updatedAt: string;
  live: boolean;
  __v: number;
  userAnswer?: number;
  isAnswered?: boolean;
  showResults?: boolean;
}

interface Poll {
  _id: string;
  sessionId: string;
  question: string;
  options: string[];
  createdAt: string;
  startedAt: string;
  updatedAt: string;
  votes: any[];
  __v: number;
  results: string[]; // Array of percentage strings like ["0.00", "100.00"]
  userVote?: number;
  hasVoted?: boolean;
  showResults?: boolean;
}

interface UseViewerLiveStreamChatProps {
  sessionId?: string;
  userId?: string;
  isLive?: boolean;
}

/**
 * Custom hook to manage viewer-side live streaming chat, quiz, and poll functionality
 * Handles all socket events for live streaming interactions including voting and quiz answers
 */
export const useViewerLiveStreamChat = ({
  sessionId,
  userId,
  isLive = false,
}: UseViewerLiveStreamChatProps) => {
  const router = useRouter();
  const [messages, setMessages] = useState<Message[]>([]);
  const [quizzes, setQuizzes] = useState<Quiz[]>([]);
  const [polls, setPolls] = useState<Poll[]>([]);
  const [isLoadingMessages, setIsLoadingMessages] = useState(false);
  const [currentQuiz, setCurrentQuiz] = useState<Quiz | null>(null);
  const [currentPoll, setCurrentPoll] = useState<Poll | null>(null);
  const [count, setCount] = useState<number>(1);

  // Send message
  const sendMessage = useCallback(
    (message: string, type: "text" | "image" = "text") => {
      if (!sessionId || !userId || !message.trim()) return;

      const payload = {
        sessionId,
        userId,
        message: message.trim(),
        type,
        timestamp: new Date().toISOString(),
      };

      socketServices.emit("send_session_message", payload);
    },
    [sessionId, userId]
  );

  // Get messages
  const getMessages = useCallback(
    (page: number = 0, limit: number = 50) => {
      if (!sessionId) return;

      const payload = {
        sessionId,
        page,
        limit,
      };

      setIsLoadingMessages(true);
      socketServices.emit("get_messages", payload);
    },
    [sessionId]
  );

  // Submit quiz answer
  const submitQuizAnswer = useCallback(
    (quizId: string, optionIndex: number) => {
      if (!userId) return;

      const payload = {
        quizId,
        userId,
        answer: optionIndex,
      };

      socketServices.emit("submit_quiz_answer", payload);
      
      // Update the current quiz with user's answer
      setCurrentQuiz(prev => prev ? {
        ...prev,
        userAnswer: optionIndex,
        isAnswered: true
      } : null);
    },
    [userId]
  );

  // Vote on poll
  const votePoll = useCallback(
    (pollId: string, optionIndex: number) => {
      if (!userId) return;

      const payload = {
        pollId,
        userId,
        selectedOption: optionIndex,
      };

      socketServices.emit("vote_poll", payload);
      
      // Update the current poll with user's vote
      setCurrentPoll(prev => {
        return prev ? {
          ...prev,
          userVote: optionIndex,
          hasVoted: true
        } : null;
      });
    },
    [userId]
  );

  // Get poll data
  const getPoll = useCallback(
    (pollId: string) => {
      if (!sessionId || !userId) return;

      const payload = {
        sessionId,
        userId,
        pollId,
      };

      socketServices.emit("get_poll", payload);
    },
    [sessionId, userId]
  );

  // Get quiz data
  const getQuiz = useCallback(
    (quizId: string) => {
      if (!sessionId || !userId) return;

      const payload = {
        sessionId,
        userId,
        quizId,
      };

      socketServices.emit("get_quiz", payload);
    },
    [sessionId, userId]
  );

  // Join live streaming session
  const joinSession = useCallback(() => {
    if (!sessionId || !userId) return;

    const payload = {
      sessionId,
      userId,
    };

    socketServices.emit("join_session", payload);
  }, [sessionId, userId]);

  // Leave live streaming session
  const leaveSession = useCallback(() => {
    if (!sessionId || !userId) return;

    const payload = {
      sessionId,
      userId,
    };

    socketServices.emit("leave_session", payload);
  }, [sessionId, userId]);

  // Clear current quiz
  const clearCurrentQuiz = useCallback(() => {
    setCurrentQuiz(null);
  }, []);

  // Clear current poll
  const clearCurrentPoll = useCallback(() => {
    setCurrentPoll(null);
  }, []);

  // Socket event handlers
  const handleNewMessage = useCallback((data: any) => {
    setMessages((prev) => [...prev, data]);
  }, []);

  const handleGetMessagesResponse = useCallback((data: any) => {
    setMessages(data.messages || []);
    setIsLoadingMessages(false);
  }, []);

  const handleNewQuiz = useCallback((data: any) => {
    setCurrentQuiz(data);
    toast.info("New quiz available!");
  }, []);

  const handleNewPoll = useCallback((data: any) => {
    setCurrentPoll(data);
    toast.info("New poll available!");
  }, []);

  const handleJoinSessionResponse = useCallback(
    (data: any) => {
      if (data.success) {
        setCount(data.data.users)
        getMessages(0, 50);
      }
    },
    [getMessages]
  );

  const handleQuizAnswerSubmitted = useCallback((data: any) => {
    // do nothing
  }, []);

  const handlePollUpdated = useCallback((data: any) => {
    if (data.results) {
      // Update only the results field
      setCurrentPoll(prev => prev ? {
        ...prev,
        results: data.results
      } : null);
    } else if (data.poll) {
      setCurrentPoll(data.poll);
    } else if (data) {
      // If the data itself is the poll object
      setCurrentPoll(data);
    }
  }, []);

  const handleEndSessionResponse = useCallback((data: any) => {
    toast.success("Live session ended successfully!");
    router.push("/");
  }, []);

  const handleGetCount = (data: any) => {
    setCount(data.count);
  };

  const handleGetPollResponse = useCallback((data: any) => {
      setCurrentPoll(data.poll);
  }, []);

  const handleGetQuizResponse = useCallback((data: any) => {
      console.log("handleGetQuizResponse", data);
      setCurrentQuiz(data.quiz);
  }, []);

  // Set up socket listeners
  useEffect(() => {
    if (!isLive) return;

    // Set up listeners
    socketServices.on("new_message", handleNewMessage);
    socketServices.on("get_messages_response", handleGetMessagesResponse);
    socketServices.on("new_quiz", handleNewQuiz);
    socketServices.on("new_poll", handleNewPoll);
    socketServices.on("join_session_response", handleJoinSessionResponse);
    socketServices.on("quiz_answer_submitted", handleQuizAnswerSubmitted);
    socketServices.on("poll_updated", handlePollUpdated);
    socketServices.on("end_session_response", handleEndSessionResponse);
    socketServices.on("get_count", handleGetCount);
    socketServices.on("get_poll_response", handleGetPollResponse);
    socketServices.on("get_quiz_response", handleGetQuizResponse);

    // Load initial messages
    getMessages(0, 50);

    // Cleanup listeners
    return () => {
      socketServices.removeListener("new_message");
      socketServices.removeListener("get_messages_response");
      socketServices.removeListener("new_quiz");
      socketServices.removeListener("new_poll");
      socketServices.removeListener("join_session_response");
      socketServices.removeListener("quiz_answer_submitted");
      socketServices.removeListener("poll_updated");
      socketServices.removeListener("get_count");
      socketServices.removeListener("get_poll_response");
      socketServices.removeListener("get_quiz_response");
    };
  }, [
    isLive,
    handleNewMessage,
    handleGetMessagesResponse,
    handleNewQuiz,
    handleNewPoll,
    handleJoinSessionResponse,
    handleQuizAnswerSubmitted,
    handlePollUpdated,
    handleGetPollResponse,
    handleGetQuizResponse,
    getMessages,
  ]);

  return {
    // State
    messages,
    count,
    quizzes,
    polls,
    currentQuiz,
    currentPoll,
    isLoadingMessages,

    // Actions
    sendMessage,
    getMessages,
    submitQuizAnswer,
    votePoll,
    getPoll,
    getQuiz,
    joinSession,
    leaveSession,
    clearCurrentQuiz,
    clearCurrentPoll,
  };
};
