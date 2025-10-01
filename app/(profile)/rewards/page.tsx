"use client";

import React, { useState } from "react";

import Image from "next/image";
import rewards from "../../../public/rewards.svg";
import BackButtton from "@/components/auth/BackButtton";

const overview = () => {
  return (
    <div>
      <h2 className="hidden sm:block capitalize text-2xl text-[#111111]	font-medium font-pep mb-6 mt-4">Rewards</h2>
      <BackButtton title="Rewards" />

      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="p-4 rounded-[20px] custom-shadow-2 hover:shadow-xl transition-shadow duration-300">
            <div>
              <Image className="w-full" src={rewards} alt="Thumb Img" />
            </div>
            <div className="border-t border-[#D6DCD8] mt-2 pt-3">
              <h4 className="text-sm text-[#111111] font-medium text-center">
                Tap to claim reward
              </h4>
            </div>
          </div>
          <div className="p-4 rounded-[20px] custom-shadow-2 hover:shadow-xl transition-shadow duration-300">
            <div>
              <Image className="w-full" src={rewards} alt="Thumb Img" />
            </div>
            <div className="border-t border-[#D6DCD8] mt-2 pt-3">
              <h4 className="text-sm text-[#111111] font-medium text-center">
                Tap to claim reward
              </h4>
            </div>
          </div>
          <div className="p-4 rounded-[20px] custom-shadow-2 hover:shadow-xl transition-shadow duration-300">
            <div>
              <Image className="w-full" src={rewards} alt="Thumb Img" />
            </div>
            <div className="border-t border-[#D6DCD8] mt-2 pt-3">
              <h4 className="text-sm text-[#111111] font-medium text-center">
                Tap to claim reward
              </h4>
            </div>
          </div>
          <div className="p-4 rounded-[20px] custom-shadow-2 hover:shadow-xl transition-shadow duration-300">
            <div>
              <Image className="w-full" src={rewards} alt="Thumb Img" />
            </div>
            <div className="border-t border-[#D6DCD8] mt-2 pt-3">
              <h4 className="text-sm text-[#111111] font-medium text-center">
                Tap to claim reward
              </h4>
            </div>
          </div>
          <div className="p-4 rounded-[20px] custom-shadow-2 hover:shadow-xl transition-shadow duration-300">
            <div>
              <Image className="w-full" src={rewards} alt="Thumb Img" />
            </div>
            <div className="border-t border-[#D6DCD8] mt-2 pt-3">
              <h4 className="text-sm text-[#111111] font-medium text-center">
                Tap to claim reward
              </h4>
            </div>
          </div>
          <div className="p-4 rounded-[20px] custom-shadow-2 hover:shadow-xl transition-shadow duration-300">
            <div>
              <Image className="w-full" src={rewards} alt="Thumb Img" />
            </div>
            <div className="border-t border-[#D6DCD8] mt-2 pt-3">
              <h4 className="text-sm text-[#111111] font-medium text-center">
                Tap to claim reward
              </h4>
            </div>
          </div>
          <div className="p-4 rounded-[20px] custom-shadow-2 opacity-50">
            <div>
              <Image className="w-full" src={rewards} alt="Thumb Img" />
            </div>
            <div className="border-t border-[#D6DCD8] mt-2 pt-3">
              <h4 className="text-sm text-[#111111] font-medium text-center">
                Claimed
              </h4>
            </div>
          </div>
          <div className="p-4 rounded-[20px] custom-shadow-2 opacity-50">
            <div>
              <Image className="w-full" src={rewards} alt="Thumb Img" />
            </div>
            <div className="border-t border-[#D6DCD8] mt-2 pt-3">
              <h4 className="text-sm text-[#111111] font-medium text-center">
                Claimed
              </h4>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default overview;
