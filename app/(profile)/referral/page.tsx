"use client";

import React, { useState } from 'react'

import Image from 'next/image';
import referral from "../../../public/referral.svg";
import userIcon from "../../../public/user-icon.svg";
import coinIcon from "../../../public/coin-icon-2.svg";
import BackButtton from '@/components/auth/BackButtton';

const overview = () => {
  return (
    <div>
      <h2 className="hidden sm:block capitalize text-2xl text-[#111111]	font-medium font-pep mb-6 mt-4">Referral</h2>
      <BackButtton title="Referral"/>
      <div className="max-w-[100%] xl:max-w-[515px]">
        <div>
          <Image className="w-full" src={referral} alt="Referral Img" />
        </div>

        <div className="flex gap-4 mt-8">
          <div className="bg-[#BFA8FF] rounded-[20px] p-4  h-auto sm:min-h-[196px] flex flex-1 items-center text-center sm:text-start">
            <div>
              <h4 className="text-[40px] text-[#111111] font-semibold mb-2">30</h4>
              <div className="flex gap-3">
                <div className="hidden sm:block">
                  <Image src={userIcon} alt="Referral Img" />
                </div>
                <p className="flex-1 text-lg text-[#111111] font-medium">User’s invited</p>
              </div>
            </div>
          </div>
          <div className="bg-[#FEE6C2] rounded-[20px] p-4 h-auto sm:min-h-[196px] flex flex-1 items-center text-center sm:text-start">
            <div>
              <h4 className="text-[40px] text-[#111111] font-semibold mb-2">100</h4>
              <div className="flex gap-3">
                 <div className="hidden sm:block">
                  <Image src={coinIcon} alt="Coin Icon" />
                </div>
                <p className="flex-1 text-lg text-[#111111] font-medium">Coins earned</p>
              </div>
            </div>
          </div>
        </div>


        <div className="mt-12">
          <div className="mb-6">
          <h4 className="text-[#050B20] text-xl font-semibold mb-3">Invite your Friends</h4>
          <p className="text-[#050B20] text-base">Lorem Ipsum is simply dummy texts of the printings and popularised typesetting.</p>
          </div>
          <div className="relative">

            <input
              type="text"
              placeholder="Enter Code"
              className="w-full h-[50px] px-5 py-2 pr-16 text-sm border border-[#D6DCD8] rounded-[5px] transition-colors duration-300 focus:outline-none  focus:border focus:border-primary text-[#111111]"
            />
            <a href="javascript://" className="absolute end-6 top-[11px] text-base text-[#111111] underline hover:text-[#0F431F] transition-colors duration-300">
              Tap to copy
            </a>
          </div>
          <div className="pt-6">
            <button
              type="submit"
              className="primary-button w-full"
            >
              Send Invite
            </button>
          </div>
        </div>

      </div>

    </div >
  )
}

export default overview