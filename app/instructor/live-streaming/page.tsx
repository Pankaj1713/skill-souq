"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { useLiveStreamSession } from "@/hooks/useLiveStreamSession";
import { useLiveStreamSocket } from "@/hooks/useLiveStreamSocket";

import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import AgoraVideoPlayerWrapper from "@/components/live-streaming/AgoraVideoPlayerWrapper";
import { UserRole } from "@/lib/agoraConfig";
import enterChatIcon from "../../../public/enter-chat-icon.svg";
import ViewEyeIcon from "../../../public/view-eye-icon.svg";
import ChatFillIcon from "../../../public/chat-fill-icon.svg";
import ChatFillIcon2 from "../../../public/chat-fill-icon-2.svg";
import HelpFillIcon from "../../../public/help-fill-icon.svg";
import HelpFillIcon2 from "../../../public/help-fill-icon-2.svg";
import StatFillIcon from "../../../public/stat-fill-icon.svg";
import StatFillIcon2 from "../../../public/stat-fill-icon-2.svg";

// Type definitions
interface QuizData {
  question: string;
  option1: string;
  option2: string;
  option3: string;
  option4: string;
  correctAnswer: string;
}

interface PollData {
  question: string;
  poll1: string;
  poll2: string;
}

interface QuizErrors {
  question?: string;
  option1?: string;
  option2?: string;
  option3?: string;
  option4?: string;
  correctAnswer?: string;
}

interface PollErrors {
  question?: string;
  poll1?: string;
  poll2?: string;
}

const page = () => {
  const { liveStreamData, loading, error, isRestoring, endLiveStream } = useLiveStreamSession();
  
  // Socket functionality for session management
  const { endSession } = useLiveStreamSocket({
    sessionId: liveStreamData?._id,
    isLive: liveStreamData?.isLive,
    onSessionEnded: endLiveStream,
    onEndStream: () => setShouldEndStream(true),
  });
  
  // Live stream state
  const [isLiveEnded, setIsLiveEnded] = useState(false);
  const [shouldEndStream, setShouldEndStream] = useState(false);

  // Quiz state
  const [quizData, setQuizData] = useState<QuizData>({
    question: "",
    option1: "",
    option2: "",
    option3: "",
    option4: "",
    correctAnswer: "",
  });

  // Poll state
  const [pollData, setPollData] = useState<PollData>({
    question: "",
    poll1: "",
    poll2: "",
  });

  // Validation errors
  const [quizErrors, setQuizErrors] = useState<QuizErrors>({});
  const [pollErrors, setPollErrors] = useState<PollErrors>({});

  // Quiz handlers
  const handleQuizChange = (field: keyof QuizData, value: string) => {
    setQuizData((prev) => ({ ...prev, [field]: value }));
    // Clear error when user starts typing
    if (quizErrors[field]) {
      setQuizErrors((prev) => ({ ...prev, [field]: "" }));
    }
  };

  const validateQuiz = () => {
    const errors: QuizErrors = {};

    if (!quizData.question.trim()) {
      errors.question = "Question is required";
    }
    if (!quizData.option1.trim()) {
      errors.option1 = "Option 1 is required";
    }
    if (!quizData.option2.trim()) {
      errors.option2 = "Option 2 is required";
    }
    if (!quizData.option3.trim()) {
      errors.option3 = "Option 3 is required";
    }
    if (!quizData.option4.trim()) {
      errors.option4 = "Option 4 is required";
    }
    if (!quizData.correctAnswer) {
      errors.correctAnswer = "Please select the correct answer";
    }

    setQuizErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleQuizSubmit = () => {
    if (validateQuiz()) {
      // Here you would typically send the data to your API
      alert("Quiz submitted successfully!");
      // Reset form
      setQuizData({
        question: "",
        option1: "",
        option2: "",
        option3: "",
        option4: "",
        correctAnswer: "",
      });
    }
  };

  // Poll handlers
  const handlePollChange = (field: keyof PollData, value: string) => {
    setPollData((prev) => ({ ...prev, [field]: value }));
    // Clear error when user starts typing
    if (pollErrors[field]) {
      setPollErrors((prev) => ({ ...prev, [field]: "" }));
    }
  };

  const validatePoll = () => {
    const errors: PollErrors = {};

    if (!pollData.question.trim()) {
      errors.question = "Question is required";
    }
    if (!pollData.poll1.trim()) {
      errors.poll1 = "Poll 1 is required";
    }
    if (!pollData.poll2.trim()) {
      errors.poll2 = "Poll 2 is required";
    }

    setPollErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handlePollSubmit = () => {
    if (validatePoll()) {
      // Here you would typically send the data to your API
      alert("Poll submitted successfully!");
      // Reset form
      setPollData({
        question: "",
        poll1: "",
        poll2: "",
      });
    }
  };

  // Handle end live stream
  const handleEndLive = () => {
    setIsLiveEnded(true);
    setShouldEndStream(true);
    // Use socket to end session (will handle redirect to dashboard)
    endSession();
  };

  return (
    <div>
      <div>
        <div className="grid grid-cols-1 lg:grid-cols-[70%_30%]">
          <div className="left-section relative">
            <div className="grid grid-cols-2 gap-4 absolute top-0 right-0 left-0">
              <div className="p-4">
                <button className="text-[30px] text-white">&times;</button>
              </div>
              <div className="p-6 flex justify-end">
                <div className="inline-flex items-center justify-center rounded-[4px] bg-[#FF4242] h-[24px] w-auto p-2">
                  <Image src={ViewEyeIcon} alt="View Eye Icon" />
                  <span className="text-sm text-white pl-1">{liveStreamData?.users?.length || 0}</span>
                </div>
              </div>
            </div>
            {liveStreamData ? (
              <AgoraVideoPlayerWrapper
                channelName={liveStreamData.channelName}
                token={liveStreamData.rtcToken}
                uid={liveStreamData.uid}
                role={UserRole.HOST}
                onEndLive={handleEndLive}
                shouldEndStream={shouldEndStream}
              />
            ) : isRestoring ? (
              <div className="flex items-center justify-center h-full">
                <div className="text-white text-lg">Restoring live stream session...</div>
              </div>
            ) : loading ? (
              <div className="flex items-center justify-center h-full">
                <div className="text-white text-lg">Starting live stream...</div>
              </div>
            ) : error ? (
              <div className="flex items-center justify-center h-full">
                <div className="text-red-500 text-lg">Error: {error}</div>
              </div>
            ) : (
              <div className="flex items-center justify-center h-full">
                <div className="text-white text-lg">No live stream data available</div>
              </div>
            )}
          </div>
          <div className="right-section h-screen flex flex-col">
            <div className="px-4">
              {/* <div className="mb-3">
                <h5 className="text-lg font-semibold mb-2">
                  Learn Project Management
                </h5>
                <p className="text-base text-[#696E6A]">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                  Quisque vitae magna feugiat lectus accumsan lacinia. Morbi
                  dictum tortor id placerat consequat.
                </p>
              </div> */}
            </div>

            {/* tabs start */}
            <div className="flex-1 flex flex-col overflow-hidden">
              <Tabs defaultValue="chat" className="w-full flex flex-col h-full">
                <div className="custom-tab-2">
                  <TabsList className="border flex">
                    <TabsTrigger
                      value="chat"
                      className="group flex-1 flex items-center justify-center gap-2 data-[state=active]:bg-[#0F431F] data-[state=active]:text-white text-[#848D9B] bg-transparent px-6 py-2 transition-colors"
                    >
                      {/* White icon: only shown when active */}
                      <Image
                        className="hidden group-data-[state=active]:block"
                        src={ChatFillIcon}
                        alt="Chat Fill Icon"
                      />
                      {/* Black icon: only shown when inactive */}
                      <Image
                        className="block group-data-[state=active]:hidden"
                        src={ChatFillIcon2}
                        alt="Chat Fill Icon"
                      />
                    </TabsTrigger>

                    <TabsTrigger
                      value="help"
                      className="group flex-1 flex items-center justify-center gap-2 data-[state=active]:bg-[#0F431F] data-[state=active]:text-white text-[#848D9B] bg-transparent px-6 py-2 transition-colors"
                    >
                      <Image
                        className="hidden group-data-[state=active]:block"
                        src={HelpFillIcon}
                        alt="Help Fill Icon"
                      />
                      <Image
                        className="block group-data-[state=active]:hidden"
                        src={HelpFillIcon2}
                        alt="Help Fill Icon"
                      />
                    </TabsTrigger>

                    <TabsTrigger
                      value="stat"
                      className="group flex-1 flex items-center justify-center gap-2 data-[state=active]:bg-[#0F431F] data-[state=active]:text-white text-[#848D9B] bg-transparent px-6 py-2 transition-colors"
                    >
                      <Image
                        className="hidden group-data-[state=active]:block"
                        src={StatFillIcon}
                        alt="Stat Fill Icon"
                      />
                      <Image
                        className="block group-data-[state=active]:hidden"
                        src={StatFillIcon2}
                        alt="Stat Fill Icon"
                      />
                    </TabsTrigger>
                  </TabsList>
                </div>
                <>
                  <TabsContent value="chat" className="flex-1 overflow-y-auto">
                    <div className="px-4 py-3">
                      <h4 className="text-xl text-[#111111] font-pepi mb-4">
                        Chat
                      </h4>

                      {/* Chat Messages */}
                      <div className="space-y-4 mb-4">
                        <div className="h-[80vh] overflow-y-auto border rounded-lg p-4 bg-gray-50">
                          <div className="space-y-3">
                            {[...Array(15)].map((_, i) => (
                              <div key={i} className="flex space-x-3">
                                <img
                                  src="https://ui-avatars.com/api/?name=John+Doe&size=32"
                                  className="w-8 h-8 rounded-full"
                                />
                                <div className="flex flex-col">
                                  <span className="text-base font-semibold text-[#0F431F] pt-[2px] pb-1">
                                    John Doe
                                  </span>
                                  <span className="text-sm font-medium text-[#111111]">
                                    {i === 2
                                      ? "Nice to meet you!"
                                      : i === 3
                                      ? "Can you help me?"
                                      : "Hii!"}
                                  </span>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>

                      {/* Chat Input */}
                      {/* <div className="space-y-3">
                        <div className="flex space-x-2">
                          <input
                            className="flex-1 border border-[#D6DCD8] rounded-lg p-3 h-[50px] placeholder:text-[14px] placeholder:text-[#696E6A] focus:outline-none focus:ring-2 focus:ring-[#0F431F] focus:border-transparent"
                            type="text"
                            placeholder="Write a comment..."
                          />
                          <button className="bg-[#0F431F] rounded-lg w-[50px] h-[50px] flex justify-center items-center hover:bg-[#0a2f15] transition-colors">
                            <Image src={enterChatIcon} alt="Enter Chat Icon" />
                          </button>
                        </div>
                      </div> */}

                      {/* Action Buttons */}
                      <div className="space-y-3 pt-4">
                        {/* <button className="w-full bg-[#0F431F] text-white py-3 px-4 rounded-lg font-medium hover:bg-[#0a2f15] transition-colors">
                          Send Message
                        </button> */}
                        <button 
                          onClick={handleEndLive}
                          className="w-full bg-[#FF4242] text-white py-3 px-4 rounded-lg font-medium hover:bg-[#e63939] transition-colors"
                        >
                          End Live
                        </button>
                      </div>
                    </div>
                  </TabsContent>

                  <TabsContent value="help" className="flex-1 overflow-y-auto">
                    <div className="px-4 py-3">
                      <h4 className="text-xl text-[#111111] font-pepi mb-4">
                        Quiz
                      </h4>

                      {/* Quiz Form */}
                      <div className="space-y-4">
                        {/* Question Field */}
                        <div>
                          <label className="block text-sm font-medium text-[#111111] mb-2">
                            Question
                          </label>
                          <textarea
                            value={quizData.question}
                            onChange={(e) =>
                              handleQuizChange("question", e.target.value)
                            }
                            placeholder="Enter here..."
                            className={`w-full p-3 border rounded-lg resize-none h-20 ${
                              quizErrors.question
                                ? "border-red-500"
                                : "border-gray-300"
                            } focus:outline-none focus:ring-2 focus:ring-[#0F431F] focus:border-transparent`}
                          />
                          {quizErrors.question && (
                            <p className="text-red-500 text-xs mt-1">
                              {quizErrors.question}
                            </p>
                          )}
                        </div>

                        {/* Option Fields */}
                        <div className="space-y-3">
                          {(
                            [
                              "option1",
                              "option2",
                              "option3",
                              "option4",
                            ] as const
                          ).map((option, index) => (
                            <div key={option}>
                              <label className="block text-sm font-medium text-[#111111] mb-2">
                                Option {index + 1}
                              </label>
                              <input
                                type="text"
                                value={quizData[option]}
                                onChange={(e) =>
                                  handleQuizChange(option, e.target.value)
                                }
                                placeholder={`Option ${index + 1}`}
                                className={`w-full p-3 border rounded-lg ${
                                  quizErrors[option]
                                    ? "border-red-500"
                                    : "border-gray-300"
                                } focus:outline-none focus:ring-2 focus:ring-[#0F431F] focus:border-transparent`}
                              />
                              {quizErrors[option] && (
                                <p className="text-red-500 text-xs mt-1">
                                  {quizErrors[option]}
                                </p>
                              )}
                            </div>
                          ))}
                        </div>

                        {/* Correct Answer Dropdown */}
                        <div>
                          <label className="block text-sm font-medium text-[#111111] mb-2">
                            Correct Answer
                          </label>
                          <select
                            value={quizData.correctAnswer}
                            onChange={(e) =>
                              handleQuizChange("correctAnswer", e.target.value)
                            }
                            className={`w-full p-3 border rounded-lg ${
                              quizErrors.correctAnswer
                                ? "border-red-500"
                                : "border-gray-300"
                            } focus:outline-none focus:ring-2 focus:ring-[#0F431F] focus:border-transparent`}
                          >
                            <option value="">Select correct answer</option>
                            <option value="option1">Option 1</option>
                            <option value="option2">Option 2</option>
                            <option value="option3">Option 3</option>
                            <option value="option4">Option 4</option>
                          </select>
                          {quizErrors.correctAnswer && (
                            <p className="text-red-500 text-xs mt-1">
                              {quizErrors.correctAnswer}
                            </p>
                          )}
                        </div>

                        {/* Action Buttons */}
                        <div className="space-y-3 pt-4">
                          <button
                            onClick={handleQuizSubmit}
                            className="w-full bg-[#0F431F] text-white py-3 px-4 rounded-lg font-medium hover:bg-[#0a2f15] transition-colors"
                          >
                            Submit Quiz
                          </button>
                          <button 
                            onClick={handleEndLive}
                            className="w-full bg-[#FF4242] text-white py-3 px-4 rounded-lg font-medium hover:bg-[#e63939] transition-colors"
                          >
                            End Live
                          </button>
                        </div>
                      </div>
                    </div>
                  </TabsContent>

                  <TabsContent value="stat" className="flex-1 overflow-y-auto">
                    <div className="px-4 py-3">
                      <h4 className="text-xl text-[#111111] font-pepi mb-4">
                        Poll
                      </h4>

                      {/* Poll Form */}
                      <div className="space-y-4">
                        {/* Question Field */}
                        <div>
                          <label className="block text-sm font-medium text-[#111111] mb-2">
                            Question
                          </label>
                          <textarea
                            value={pollData.question}
                            onChange={(e) =>
                              handlePollChange("question", e.target.value)
                            }
                            placeholder="Enter here..."
                            className={`w-full p-3 border rounded-lg resize-none h-20 ${
                              pollErrors.question
                                ? "border-red-500"
                                : "border-gray-300"
                            } focus:outline-none focus:ring-2 focus:ring-[#0F431F] focus:border-transparent`}
                          />
                          {pollErrors.question && (
                            <p className="text-red-500 text-xs mt-1">
                              {pollErrors.question}
                            </p>
                          )}
                        </div>

                        {/* Poll Options */}
                        <div className="space-y-3">
                          <div>
                            <label className="block text-sm font-medium text-[#111111] mb-2">
                              Poll 1
                            </label>
                            <input
                              type="text"
                              value={pollData.poll1}
                              onChange={(e) =>
                                handlePollChange("poll1", e.target.value)
                              }
                              placeholder="Poll 1"
                              className={`w-full p-3 border rounded-lg ${
                                pollErrors.poll1
                                  ? "border-red-500"
                                  : "border-gray-300"
                              } focus:outline-none focus:ring-2 focus:ring-[#0F431F] focus:border-transparent`}
                            />
                            {pollErrors.poll1 && (
                              <p className="text-red-500 text-xs mt-1">
                                {pollErrors.poll1}
                              </p>
                            )}
                          </div>

                          <div>
                            <label className="block text-sm font-medium text-[#111111] mb-2">
                              Poll 2
                            </label>
                            <input
                              type="text"
                              value={pollData.poll2}
                              onChange={(e) =>
                                handlePollChange("poll2", e.target.value)
                              }
                              placeholder="Option 2"
                              className={`w-full p-3 border rounded-lg ${
                                pollErrors.poll2
                                  ? "border-red-500"
                                  : "border-gray-300"
                              } focus:outline-none focus:ring-2 focus:ring-[#0F431F] focus:border-transparent`}
                            />
                            {pollErrors.poll2 && (
                              <p className="text-red-500 text-xs mt-1">
                                {pollErrors.poll2}
                              </p>
                            )}
                          </div>
                        </div>

                        {/* Action Buttons */}
                        <div className="space-y-3 pt-4">
                          <button
                            onClick={handlePollSubmit}
                            className="w-full bg-[#0F431F] text-white py-3 px-4 rounded-lg font-medium hover:bg-[#0a2f15] transition-colors"
                          >
                            Submit Quiz
                          </button>
                          <button 
                            onClick={handleEndLive}
                            className="w-full bg-[#FF4242] text-white py-3 px-4 rounded-lg font-medium hover:bg-[#e63939] transition-colors"
                          >
                            End Live
                          </button>
                        </div>
                      </div>
                    </div>
                  </TabsContent>
                </>
              </Tabs>
            </div>
            {/* tabs end */}
          </div>
        </div>
      </div>
    </div>
  );
};

export default page;
