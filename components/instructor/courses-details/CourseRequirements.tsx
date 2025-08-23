"use client";
import React, { useState } from "react";

const CourseRequirements = ({ courseDetails }: any) => {
  const [isVisible, setIsVisible] = useState(false);
  return (
    <div>
      <h4 className="text-2xl text-[#111111] font-medium font-pepi mb-5">Requirements</h4>
      <div className="border border-[#0F431F] rounded-[12px] p-5 mt-[10px]">
        <div className="flex justify-between">
          <div>
            <h5 className="text-lg text-[#111111] font-semibold">Requirements</h5>
          </div>
          <div>
            <a className="text-base text-[#0F431F] font-semibold duration-300 transition-colors hover:text-[#275535] hover:underline" href="javascript://">Edit</a>
          </div>
        </div>

        <div className="mt-3">
          <div>
            <h6 className="text-base font-bold text-[#696E6A]">Who is this course for?</h6>
            <p className="text-[#696E6A] text-base">This course is designed for those with a basic level of familiarity with generative AI tools, such as ChatGPT. You’ll gain a guided entry into the world of generative AI to help you explore the technology safely, interact with the tools effectively, and discuss the topic confidently.</p>
          </div>

          <div className="mt-3">
            <h6 className="text-base font-bold text-[#696E6A]">What software or tools do you need?</h6>
            <p className="text-[#696E6A] text-base">To fully participate in the course, it is recommended that you have access to the following generative AI tools:</p>
            <p className="text-[#696E6A] text-base mt-5">DALL-E: a free AI system that can create realistic images and art from a description in natural language.</p>
            <p className="text-[#696E6A] text-base mt-5">ChatGPT: a free generative AI chatbot that allows you to have conversations via natural language prompts.</p>
            <p className="text-[#696E6A] text-base mt-5">Throughout the course, you will also be introduced to a range of other generative AI models. You are encouraged to use them to understand how they work, but it won’t impact your ability to complete the course if you choose not to.</p>
          </div>

        </div>

      </div>
    </div>
  )
}

export default CourseRequirements