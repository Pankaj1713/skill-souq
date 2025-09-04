"use client";

import Image from "next/image";

import { setSidebarOpen } from "@/store/slice/authSlice";
import { useAppDispatch } from "@/store/store";

const BackButtton = () => {
  const dispatch = useAppDispatch();

  return (
    <div className="mb-3" onClick={() => dispatch(setSidebarOpen(true))}>
      <div className="text-xl text-[#111111] font-medium font-pepi flex items-center gap-2">
        <div className="block md:hidden">
          <Image
            src="/back-arrow-dark-icon.svg"
            alt="Back Arrow"
            width={16}
            height={16}
          />
        </div>
        Back
      </div>
    </div>
  );
};

export default BackButtton;
