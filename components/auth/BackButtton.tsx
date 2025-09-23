"use client";

import Image from "next/image";
import { FaArrowLeft } from "react-icons/fa6";

import { setSidebarOpen } from "@/store/slice/authSlice";
import { useAppDispatch } from "@/store/store";

const BackButtton = ({title}: any) => {
  const dispatch = useAppDispatch();

  return (
    <div className="sm:hidden sticky top-0 z-20 bg-white border-b border-[#D6DCD8] -mx-1 px-1 py-3 flex items-center gap-3 mb-4">
      <button
        onClick={() => dispatch(setSidebarOpen(true))}
        className="text-[#0F431F] flex items-center gap-2"
      >
        <FaArrowLeft size={18} />
        <span className="font-medium">Back</span>
      </button>
      <div className="ml-auto text-sm text-[#111111] font-medium truncate max-w-[60%]">
        {title}
      </div>
    </div>
  );
};

export default BackButtton;
