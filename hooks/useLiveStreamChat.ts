import { useEffect, useState, useCallback } from "react";
import { toast } from "sonner";
import socketServices from "@/lib/services/SocketServices";

interface Message {
  id: string;
  userId: string;
  message: string;
  type: "text" | "image" | "system";
  timestamp: string;
  userName?: string;
}

interface Quiz {
  id: string;
  sessionId: string;
  instructorId: string;
  question: string;
  options: string[];
  duration: number;
  createdAt: string;
}

interface Poll {
  id: string;
  sessionId: string;
  question: string;
  options: string[];
  createdAt: string;
}

interface UseLiveStreamChatProps {
  sessionId?: string;
  userId?: string;
  isLive?: boolean;
}

/**
 * Custom hook to manage live streaming chat, quiz, and poll functionality
 * Handles all socket events for live streaming interactions
 */
export const useLiveStreamChat = ({
  sessionId,
  userId,
  isLive = false,
}: UseLiveStreamChatProps) => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [quizzes, setQuizzes] = useState<Quiz[]>([]);
  const [polls, setPolls] = useState<Poll[]>([]);
  const [isLoadingMessages, setIsLoadingMessages] = useState(false);
  const [currentQuiz, setCurrentQuiz] = useState<Quiz | null>(null);
  const [currentPoll, setCurrentPoll] = useState<Poll | null>(null);

  // Send a message
  const sendMessage = useCallback(
    (message: string, type: "text" | "image" = "text") => {
      if (!sessionId || !userId || !message.trim()) return;

      const payload = {
        sessionId,
        userId,
        message: message.trim(),
        type,
      };

      socketServices.emit("send_session_message", payload);
    },
    [sessionId, userId]
  );

  // Get messages with pagination
  const getMessages = useCallback(
    (page: number = 0, limit: number = 50) => {
      if (!sessionId) return;

      const payload = {
        page,
        limit,
        sessionId,
      };

      setIsLoadingMessages(true);
      socketServices.emit("get_messages", payload);
    },
    [sessionId]
  );

  // Create a quiz
  const createQuiz = useCallback(
    (
      question: string,
      options: string[],
      duration: number,
      correctOptionIndex: number
    ) => {
      if (!sessionId || !userId || !question.trim() || options.length < 2) {
        toast.error("Please provide a valid question and at least 2 options");
        return;
      }

      const payload = {
        sessionId,
        instructorId: userId,
        question: question.trim(),
        options,
        duration,
        correctOption: correctOptionIndex,
      };

      socketServices.emit("create_quiz", payload);
      toast.success("Quiz created successfully!");
    },
    [sessionId, userId]
  );

  // Create a poll
  const createPoll = useCallback(
    (question: string, options: string[]) => {
      if (!sessionId || !question.trim() || options.length < 2) {
        toast.error("Please provide a valid question and at least 2 options");
        return;
      }

      const payload = {
        sessionId,
        question: question.trim(),
        options,
      };

      socketServices.emit("create_poll", payload);
      toast.success("Poll created successfully!");
    },
    [sessionId]
  );

  // Submit quiz answer
  const submitQuizAnswer = useCallback(
    (quizId: string, optionIndex: number) => {
      if (!sessionId || !userId || !quizId) {
        toast.error("Unable to submit quiz answer");
        return;
      }

      const payload = {
        sessionId,
        quizId,
        userId,
        optionIndex,
      };

      socketServices.emit("submit_quiz_answer", payload);
    },
    [sessionId, userId]
  );

  // Join live streaming session
  const joinSession = useCallback(() => {
    if (!sessionId) {
      toast.error("Unable to join session");
      return;
    }

    const payload = {
      sessionId,
    };

    socketServices.emit("join_session", payload);
  }, [sessionId]);

  // Leave live streaming session
  const leaveSession = useCallback(() => {
    if (!sessionId) {
      toast.error("Unable to leave session");
      return;
    }

    const payload = {
      sessionId,
    };

    socketServices.emit("leave_session", payload);
  }, [sessionId]);

  // Set up socket listeners
  useEffect(() => {
    if (!sessionId) return;

    // Listen for new messages
    const handleNewMessage = (data: any) => {
      setMessages((prev) => {
        // Ensure prev is always an array
        const prevArray = Array.isArray(prev) ? prev : [];
        return [...prevArray, data]; // Add new message at the end (bottom)
      });
    };

    // Listen for messages response
    const handleGetMessagesResponse = (data: any) => {
      setIsLoadingMessages(false);
      if (data && Array.isArray(data.data)) {
        // Sort messages by timestamp to ensure oldest first, newest last
        const sortedMessages = data.data.sort((a: any, b: any) => {
          const timeA = new Date(a.createdAt || a.timestamp).getTime();
          const timeB = new Date(b.createdAt || b.timestamp).getTime();
          return timeA - timeB;
        });
        setMessages(sortedMessages);
      } else if (Array.isArray(data)) {
        // Sort messages by timestamp to ensure oldest first, newest last
        const sortedMessages = data.sort((a: any, b: any) => {
          const timeA = new Date(a.createdAt || a.timestamp).getTime();
          const timeB = new Date(b.createdAt || b.timestamp).getTime();
          return timeA - timeB;
        });
        setMessages(sortedMessages);
      } else {
        setMessages([]);
      }
    };

    // Listen for new quiz
    const handleNewQuiz = (data: any) => {
      setCurrentQuiz(data);
      setQuizzes((prev) => [data, ...prev]);
      toast.info("New quiz available!");
    };

    // Listen for new poll
    const handleNewPoll = (data: any) => {
      setCurrentPoll(data);
      setPolls((prev) => [data, ...prev]);
      toast.info("New poll available!");
    };

    // Listen for join session response
    const handleJoinSessionResponse = (data: any) => {
      console.log("Received join session response:");
    };

    // Listen for leave session response
      const handleLeaveSessionResponse = (data: any) => {
        console.log("Received leave session response:");
      };

      const handleEndSessionResponse = (data: any) => {
        console.log("Received end session response:");
      };

    // Set up listeners
    socketServices.on("new_message", handleNewMessage);
    socketServices.on("get_messages_response", handleGetMessagesResponse);
    socketServices.on("new_quiz", handleNewQuiz);
    socketServices.on("new_poll", handleNewPoll);
    socketServices.on("join_session_response", handleJoinSessionResponse);
    socketServices.on("leave_session_response", handleLeaveSessionResponse);
    socketServices.on("end_session_response", handleEndSessionResponse);

    // Load initial messages
    getMessages(0, 50);

    // Cleanup listeners
    return () => {
      socketServices.removeListener("new_message");
      socketServices.removeListener("get_messages_response");
      socketServices.removeListener("new_quiz");
      socketServices.removeListener("new_poll");
      socketServices.removeListener("join_session_response");
      socketServices.removeListener("leave_session_response");
      socketServices.removeListener("end_session_response");
    };
  }, [isLive, sessionId, getMessages]);

  // Clear current quiz/poll after duration
  useEffect(() => {
    if (currentQuiz && currentQuiz.duration > 0) {
      const timer = setTimeout(() => {
        setCurrentQuiz(null);
        toast.info("Quiz time ended!");
      }, currentQuiz.duration * 1000);

      return () => clearTimeout(timer);
    }
  }, [currentQuiz]);

  return {
    // State
    messages,
    quizzes,
    polls,
    currentQuiz,
    currentPoll,
    isLoadingMessages,

    // Actions
    sendMessage,
    getMessages,
    createQuiz,
    createPoll,
    submitQuizAnswer,
    joinSession,
    leaveSession,

    // Utilities
    clearCurrentQuiz: () => setCurrentQuiz(null),
    clearCurrentPoll: () => setCurrentPoll(null),
  };
};
