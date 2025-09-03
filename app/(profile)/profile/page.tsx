"use client";

import React, { useState } from 'react'
import Image from 'next/image';

import ovHero from "../../../public/ov-hero-img.png";
import bell from "../../../public/bell-img.svg";
import backArrow from "../../../public/back-arrow-dark-icon.svg";
import TotalFollowing from '@/components/modal/TotalFollowing';



function MyComponent() {
  <>
    <Image src={ovHero} alt="OV Hero Img" />
    <Image src={bell} alt="Bell Img" />
    <Image src={backArrow} alt="Back Arrow" />
  </>
}


const overview = () => {
  const [FollowingTotal, setFollowingTotal] = useState(false);
  return (
    <div>
      <div className="mb-3">
        <h2 className="text-2xl text-[#111111]	font-medium font-pepi flex items-center"><a className="mr-3 pb-1 block md:hidden" href="javascript://"><Image src={backArrow} alt="Back Arrow" /></a>Overview</h2>
      </div>
      {/* Choose From A Variety Of Courses section start */}
      <div className="bg-[#F7F6F4] rounded-[10px] flex lg:flex-row overflow-hidden flex-col-reverse">
        <div className="p-5 sm:p-8 flex-1">
          <h5 className="text-lg text-[#111111] font-medium">Choose From A Variety Of Courses</h5>
          <p className="text-sm text-[#696E6A] mt-2">Start learning new subjects and land your dream job in a very short amount of time</p>
          <div className="mt-4">
            <button className="primary-button w-full md:w-auto">Explore Courses</button>
          </div>
        </div>
        <div>
          <Image className="w-full lg:w-auto lg:h-[213px] object-cover" src={ovHero} alt="OV Hero Img" />
        </div>
      </div>
      {/* Choose From A Variety Of Courses section end */}

      {/* Track And Grow Your Achievements section start */}

      <div className="flex flex-col sm:flex-row gap-3 mt-5">
        <div className="flex-1  border border-[#D6DCD8] rounded-[10px] p-5">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
            <div className="flex flex-col sm:flex-row items-center gap-8 pl-0 lg:pl-6">
              <div> <Image className="" src={bell} alt="Bell Img" /></div>
              <div className="max-w-[322px]">
                <h4 className="text-[18px] text-[#111111] font-medium mb-4">Track And Grow Your Achievements</h4>
                <p className="text-sm text-[#111111] font-medium mb-1">Set A Study Reminder</p>
                <p className="text-sm text-[#696E6A]">We will help you focus more on the course upload part and make the most out of it. Keep tuned</p>
              </div>
            </div>
            <div className="space-y-1 w-full lg:w-auto">
              <span className="text-sm text-[#696E6A] bg-[#F7F6F4] py-[13px] px-[32px] rounded-[5px] block text-center">Learn 7 days a week</span>
              <span className="text-sm text-[#696E6A] bg-[#F7F6F4] py-[13px] px-[32px] rounded-[5px] block text-center">Learn 5 days a week</span>
              <span className="text-sm text-[#696E6A] bg-[#F7F6F4] py-[13px] px-[32px] rounded-[5px] block text-center">Learn 1 day a week</span>

            </div>
          </div>
        </div>
        <div className="border border-[#D6DCD8] rounded-[10px] flex items-center justify-center cursor-pointer hover:border-black transition-colors duration-300">
          <div className="text-center p-5" onClick={() => setFollowingTotal(true)}>
            <h5 className="text-[24px] text-[#111111] font-semibold">100</h5>
            <p className="text-[#696E6A] text-sm">Total Following</p>
          </div>
        </div>
      </div>

      {/* Track And Grow Your Achievements section end */}

      {/* Learning Statistics section start */}
      <div className="mt-7">
        <h4 className="text-[18px] text-[#111111] font-medium">Learning Statistics</h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mt-3">
          <div className="border border-[#D6DCD8] rounded-[10px] px-5 sm:px-6  py-8">
            <h4 className="text-[18px] text-[#111111] font-medium ">Courses Progress</h4>
            <div className="space-y-5 mt-6">
              <div className="w-full bg-[#F3F6F4] rounded-[8px] h-[70px] mb-2">
                <div className="bg-[#0F431F] h-[70px] rounded-[8px] flex items-center" style={{ width: '69%' }}>
                  <p className="text-sm text-white font-bold pl-8">Academics 69%</p>
                </div>
              </div>

              <div className="w-full bg-[#F3F6F4] rounded-[8px] h-[70px] mb-2">
                <div className="bg-[#D3F98B] h-[70px] rounded-[8px] flex items-center" style={{ width: '85%' }}>
                  <p className="text-sm text-[#0F431F] font-bold pl-8">Academics 85%</p>
                </div>
              </div>
            </div>
          </div>
          <div className="border border-[#D6DCD8] rounded-[10px] px-5 sm:px-6 py-8">
            <h4 className="text-[18px] text-[#111111] font-medium ">Courses Progress</h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 mt-6">
              <div className="pr-0 xl:pr-8">
                <h6 className="text-[#696E6A] text-sm">Total Learning Time</h6>
                <p className="text-sm text-black mt-1">0 Mins</p>
                <div className="w-full bg-[#F7F6F4] rounded-full h-1 mt-4">
                  <div
                    className="bg-[#5AC485] h-1 rounded-full"
                    style={{ width: '45%' }}
                  ></div>
                </div>
              </div>

              <div className="pr-0 xl:pr-8">
                <h6 className="text-[#696E6A] text-sm">Courses Completed</h6>
                <p className="text-sm text-black mt-1">0</p>
                <div className="w-full bg-[#F7F6F4] rounded-full h-1 mt-4">
                  <div
                    className="bg-[#5AC485] h-1 rounded-full"
                    style={{ width: '45%' }}
                  ></div>
                </div>
              </div>

              <div className="pr-0 xl:pr-8">
                <h6 className="text-[#696E6A] text-sm">Course Completion</h6>
                <p className="text-sm text-black mt-1">0 %</p>
                <div className="w-full bg-[#F7F6F4] rounded-full h-1 mt-4">
                  <div
                    className="bg-[#5AC485] h-1 rounded-full"
                    style={{ width: '45%' }}
                  ></div>
                </div>
              </div>

              <div className="pr-0 xl:pr-8">
                <h6 className="text-[#696E6A] text-sm">Courses In Progress</h6>
                <p className="text-sm text-black mt-1">0 %</p>
                <div className="w-full bg-[#F7F6F4] rounded-full h-1 mt-4">
                  <div
                    className="bg-[#5AC485] h-1 rounded-full"
                    style={{ width: '45%' }}
                  ></div>
                </div>
              </div>


            </div>
          </div>
        </div>

      </div>
      {/* Learning Statistics section end */}
      {FollowingTotal && (
        <TotalFollowing
          isOpen={FollowingTotal}
          onClose={() => setFollowingTotal(false)}
        />
      )}
    </div>
  )
}

export default overview