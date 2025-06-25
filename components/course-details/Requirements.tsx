import React from "react";
import Image from "next/image";

import { Button } from "../ui/button";
import Light from "../../app/assets/images/light.svg";

const Requirements = () => {
  return (
    <section className="flex flex-col md:flex-row gap-8 py-12 bg-white">
      {/* Left Content */}
      <div className="md:w-3/4">
        <h2 className="text-2xl font-semibold text-secondary mb-3">
          Requirements
        </h2>

        <div className="mb-6">
          <p className="font-semibold text-[#000000] text-base mb-2">
            Who is this course for?
          </p>
          <p className="text-sm text-[#000000] leading-relaxed">
            This course is designed for those with a basic level of familiarity
            with generative AI tools, such as ChatGPT. You’ll gain a guided
            entry into the world of generative AI to help you explore the
            technology safely, interact with the tools effectively, and discuss
            the topic confidently.
          </p>
        </div>

        <div className="mb-6">
          <p className="font-semibold text-[#000000] text-base mb-2">
            What software or tools do you need?
          </p>
          <p className="text-sm text-[#000000] leading-relaxed mb-4">
            To fully participate in the course, it is recommended that you have
            access to the following generative AI tools:
          </p>
          <ul className="text-sm text-[#1D1E1C] space-y-2 pl-4">
            <li>
              <span className="text-secondary underline">DALL·E</span>: a free
              AI system that can create realistic images and art from a
              description in natural language.
            </li>
            <li>
              <span className="text-secondary underline">ChatGPT</span>: a free
              generative AI chatbot that allows you to have conversations via
              natural language prompts.
            </li>
          </ul>
        </div>

        <p className="text-sm text-[#1D1E1C] leading-relaxed">
          Throughout the course, you will also be introduced to a range of other
          generative AI models. You are encouraged to use them to understand how
          they work, but it won’t impact your ability to complete the course if
          you choose not to.
        </p>
      </div>

      {/* Right Sidebar */}
      <div className="bg-[#F7F6F4] rounded-xl p-6 md:w-1/4 flex flex-col items-center text-center justify-center">
        <Image
          src={Light}
          alt="Light"
          width={60}
          height={60}
          className="object-contain"
        />

        <h3 className="text-lg font-semibold text-secondary mb-2">
          Not Sure Where To Begin?
        </h3>
        <p className="text-sm text-paragraph mb-5 leading-relaxed">
          Discover the career most suitable for you and get started in the field
          with a step-by-step plan.
        </p>
        <Button
          variant={"primary"}
          className="px-8 py-3 bg-secondary text-white rounded-md hover:bg-green-950 transition text-lg"
        >
          Get Your Plan
        </Button>
      </div>
    </section>
  );
};

export default Requirements;
