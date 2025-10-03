"use client";

import { useState } from "react";
import React from "react";
import Image from "next/image";
import backArrow from "../../../public/back-arrow-dark-icon.svg";
import BackButtton from "@/components/auth/BackButtton";

// ✅ Renamed from 'page' to 'AccordionItem'
const AccordionItem = ({ title, content, isOpen, onToggle }: any) => {
  return (
    <div className="bg-white border border-gray-200 rounded-lg">
      <button
        className="w-full flex items-center justify-between p-6 text-start hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-200 rounded-lg transition-colors"
        onClick={onToggle}
      >
        <span className="text-lg font-medium text-gray-900">{title}</span>
        <svg
          className={`w-5 h-5 text-gray-500 transition-transform duration-300 ${
            isOpen ? "rotate-180" : ""
          }`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M19 9l-7 7-7-7"
          ></path>
        </svg>
      </button>
      <div
        className={`overflow-hidden transition-all duration-300 ease-in-out ${
          isOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="px-6 pb-6 text-gray-600 leading-relaxed">{content}</div>
      </div>
    </div>
  );
};

export default function Accordion() {
  const [openItems, setOpenItems] = useState<any>({ 0: true });

  const toggleItem = (index: any) => {
    setOpenItems((prev: any) => ({
      ...prev,
      [index]: !prev[index],
    }));
  };

  const accordionData = [
    {
      title:
        "Suspendisse ultrices ullamcorper massa, eget scelerisque elit molestie eu.",
      content:
        "Praesent rhoncus eu lorem vitae ultrices. Aenean viverra nisl a tincidunt facilisis...",
    },
    {
      title:
        "Suspendisse ultrices ullamcorper massa, eget scelerisque elit molestie eu.",
      content: "Lorem ipsum dolor sit amet, consectetur adipiscing elit...",
    },
    {
      title:
        "Suspendisse ultrices ullamcorper massa, eget scelerisque elit molestie eu.",
      content:
        "Duis aute irure dolor in reprehenderit in voluptate velit esse...",
    },
    {
      title:
        "Suspendisse ultrices ullamcorper massa, eget scelerisque elit molestie eu.",
      content:
        "Sed ut perspiciatis unde omnis iste natus error sit voluptatem...",
    },
    {
      title:
        "Suspendisse ultrices ullamcorper massa, eget scelerisque elit molestie eu.",
      content: "At vero eos et accusamus et iusto odio dignissimos ducimus...",
    },
  ];

  return (
    <div>
      <h2 className="hidden sm:block capitalize text-2xl text-[#111111]	font-medium font-pep mb-6 mt-4">Help & Support</h2>
      <BackButtton title="Help & Support" />
      <div className="mb-10">
        <div className="mb-3">
          <h2 className="capitalize text-2xl text-[#111111]	font-medium font-pepi flex items-center">
            How may we help you?
          </h2>
        </div>

        <div>
          <input
            type="text"
            placeholder="Search for solution..."
            className="search-icon w-full h-[50px] px-10 py-2 text-sm border border-[#D6DCD8] rounded-[5px] transition-colors duration-300 focus:outline-none  focus:border focus:border-primary text-[#111111]"
          />
        </div>
      </div>

      <div>
        <h4 className="text-xl text=[#111111] font-pepi font-medium text-center mb-4">
          Frequently Asked Questions
        </h4>
      </div>
      <div className="space-y-2">
        {accordionData.map((item: any, index: any) => (
          <AccordionItem
            key={index}
            title={item.title}
            content={item.content}
            isOpen={openItems[index] || false}
            onToggle={() => toggleItem(index)}
          />
        ))}
      </div>
    </div>
  );
}
