"use client";

import React, { useState } from "react";
import BackButtton from "@/components/auth/BackButtton";
import DynamicFAQ from "@/components/faq/DynamicFAQ";
import useTranslation from "@/hooks/useTranslation";


export default function HelpSupport() {
  const { t } = useTranslation();

// ✅ Renamed from 'page' to 'AccordionItem'
// const AccordionItem = ({ title, content, isOpen, onToggle }: any) => {
//   return (
//     <div className="bg-white border border-gray-200 rounded-lg">
//       <button
//         className="w-full flex items-center justify-between p-6 text-start hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-200 rounded-lg transition-colors"
//         onClick={onToggle}
//       >
//         <span className="text-lg font-medium text-gray-900">{title}</span>
//         <svg
//           className={`w-5 h-5 text-gray-500 transition-transform duration-300 ${
//             isOpen ? "rotate-180" : ""
//           }`}
//           fill="none"
//           stroke="currentColor"
//           viewBox="0 0 24 24"
//         >
//           <path
//             strokeLinecap="round"
//             strokeLinejoin="round"
//             strokeWidth="2"
//             d="M19 9l-7 7-7-7"
//           ></path>
//         </svg>
//       </button>
//       <div
//         className={`overflow-hidden transition-all duration-300 ease-in-out ${
//           isOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
//         }`}
//       >
//         <div className="px-6 pb-6 text-gray-600 leading-relaxed">{content}</div>
//       </div>
//     </div>
//   );
// };

// export default function Accordion() {
  const [openItems, setOpenItems] = useState<any>({ 0: true });

  const toggleItem = (index: any) => {
    setOpenItems((prev: any) => ({
      ...prev,
      [index]: !prev[index],
    }));
  };

  return (
    <div>
      <h2 className="hidden sm:block capitalize text-2xl text-[#111111] font-medium font-pep mb-6 mt-4">
        {t('UPDATE.HELP_SUPPORT_PAGE.HELP_AND_SUPPORT')}
      </h2>
      <BackButtton title="Help & Support" />
      
      <div className="mb-10">
        <div className="mb-3">
          <h2 className="capitalize text-2xl text-[#111111] font-medium font-pepi flex items-center">
            {t('UPDATE.HELP_SUPPORT_PAGE.HOW_MAY_WE_HELP_YOU')}
          </h2>
        </div>
      </div>
      
      <DynamicFAQ />
    </div>
  );
}
