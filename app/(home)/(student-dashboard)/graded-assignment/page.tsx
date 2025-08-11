"use client";
import React, { useState } from "react";

import Image from 'next/image';
import chevronArrow from "../../../../public/chevron-down-arrow.svg"
import shareIcon from "../../../../public/share-icon.svg"
import likeIcon from "../../../../public/like-icon.svg"

function MyComponent() {
  <>
    <Image src={chevronArrow} alt="Check Icon" />
    <Image src={shareIcon} alt="Share Icon" />
    <Image src={likeIcon} alt="like Icon" />
  </>
}

const page = () => {
  const [isVisible, setIsVisible] = useState(false);
  return (
    <div>
      <div className="flex flex-col sm:flex-row justify-between mt-8 mb-4 gap-4">
        <div>
          <p className="text-sm text-[#696E6A]"> <a className="text-[#0F431F] underline" href="javascript://">Introduction to TCP/IP</a>  &gt; <a className="text-[#0F431F] underline" href="javascript://">Module 1</a> &gt;  Introduction to TCP/IP</p>
        </div>
        <div className="flex items-center justify-center sm:justify-end gap-5">
          <div>
            <a className="text-sm text-[#111111] flex items-center gap-3" href="javascript://"><i><Image className="w-[10px] rotate-90" src={chevronArrow} alt="Check Icon" /></i><span className="underline">Previous</span></a>
          </div>
          <div>
            <a className="flex items-center gap-3 text-sm text-[#111111]" href="javascript://"><span className="underline">Next</span> <i><Image className="w-[10px] rotate-[270deg]" src={chevronArrow} alt="Check Icon" /></i></a>
          </div>
        </div>
      </div>
      <h4 className="text-lg text-[#111111] font-semibold">My PC’s Internet & Gateway</h4>

      <div className="flex flex-col sm:flex-row gap-6 mt-6">
        <div className="bg-[#ECF0ED] p-5 flex-1 rounded-[12px] ">
          <h6 className="text-lg text-[#111111] font-semibold border-b border-b-[#C6CAC7] pb-4">Assignment details</h6>

          <div className="space-y-2 mt-4">
            <p className="text-base text-[#111111] font-semibold">Due</p>
            <p className="text-sm text-[#696E6A]">May 10, 11:59AM IST</p>
          </div>

          <div className="space-y-2 mt-4">
            <p className="text-base text-[#111111] font-semibold">Attempts</p>
            <p className="text-sm text-[#696E6A]">2 left (3 attempts every 8 hours)</p>
          </div>
          <div className="mt-6">
            <a className="primary-button w-full" href="javascript://">Get Started</a>
          </div>
        </div>
        <div className="border border-[#D6DCD8] p-5 flex-1 rounded-[12px] ">
          <div className="border-b border-b-[#C6CAC7] pb-3">
            <h6 className="text-lg text-[#111111] font-semibold">Your grades</h6>
            <p className="text-sm text-[#696E6A] mt-2">We keep your highest score.</p>
          </div>
          <div className="space-y-2 mt-4">
            <p className="text-[60px] text-[#111111] font-semibold">95<span className="text-[40px]">/100</span></p>
            <p className="text-base text-[#0F431F] font-semibold">Keep it up. Your score is just excellent.</p>
          </div>



        </div>
      </div>
      <div className="flex justify-between mt-4">
        <div>
          <div className="flex gap-6 items-center">
            <div>
              <a className="flex gap-2 items-center" href="javascript://">
                <span>
                  <Image src={likeIcon} alt="Like Icon" />
                </span>
                <span className="text-[#111111] text-sm hidden sm:block transition-colors duration-300 hover:text-[#0F431F]">
                  Like
                </span>
              </a>
            </div>
            <div>
              <a className="flex gap-2 items-center" href="javascript://">
                <span>
                  <Image src={shareIcon} alt="Share Icon" />
                </span>
                <span className="text-[#111111] text-sm hidden sm:block transition-colors duration-300 hover:text-[#0F431F]">
                  Share
                </span>
              </a>
            </div>
          </div>
        </div>
        <div>
          <div>
            <a href="javascript://" className="flex items-center gap-2">
              <svg width="15" height="16" viewBox="0 0 15 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M7.42742 0C7.72722 0 8.00138 0.169417 8.13548 0.437625L8.70833 1.58333H13.4583C13.8956 1.58333 14.25 1.93778 14.25 2.375V11.0833C14.25 11.5206 13.8956 11.875 13.4583 11.875H8.40592C8.10611 11.875 7.83196 11.7056 7.69785 11.4374L7.125 10.2917H1.58333V15.0417H0V0H7.42742ZM6.93809 1.58333H1.58333V8.70833H8.10358L8.89525 10.2917H12.6667V3.16667H7.72975L6.93809 1.58333Z" fill="#111111" />
              </svg>
              <span className="text-sm hidden sm:block text-[#111111] underline transition-colors duration-300 hover:text-[#0F431F]">Report an issue</span>
            </a>
          </div>

        </div>
      </div>

    </div>
  )
}

export default page