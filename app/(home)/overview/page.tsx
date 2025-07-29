import React from 'react'

import Image from 'next/image';
import ovHero from "../../../public/ov-hero-img.png";
import bell from "../../../public/bell-img.svg";

function MyComponent() {
  <>
    <Image src={ovHero} alt="OV Hero Img" />
    <Image src={bell} alt="Bell Img" />
  </>
}


const overview = () => {
  return (
    <div className="container mx-auto px-4 md:px-6 xl:px-0 my-24">
      <h2 className="text-2xl text-[#111111]	font-medium font-pepi">Overview</h2>
      {/* Choose From A Variety Of Courses section start */}
      <div className="bg-[#F7F6F4] mt-4 rounded-[10px] flex lg:flex-row overflow-hidden flex-col-reverse">
        <div className="p-8 flex-1">
          <h5 className="text-lg text-[#111111] font-medium">Choose From A Variety Of Courses</h5>
          <p className="text-sm text-[#696E6A] mt-2">Start learning new subjects and land your dream job in a very short amount of time</p>
          <div className="mt-4">
            <button className="primary-button">Explore Courses</button>
          </div>
        </div>
        <div>
          <Image className="w-full lg:w-auto lg:h-[213px] object-cover" src={ovHero} alt="OV Hero Img" />
        </div>
      </div>
      {/* Choose From A Variety Of Courses section end */}

      {/* Track And Grow Your Achievements section start */}

      <div className="flex flex-col sm:flex-row gap-3 mt-5">
        <div className="flex-1  border border-[#D6DCD8] rounded-[10px] p-4">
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
        <div className="border border-[#D6DCD8] rounded-[10px] flex items-center justify-center">
          <div className="text-center p-5">
            <h5 className="text-[24px] text-[#111111] font-semibold">100</h5>
            <p className="text-[#696E6A] text-sm">Total Following</p>
          </div>
        </div>
      </div>

      {/* Track And Grow Your Achievements section end */}

      {/* Learning Statistics section start */}
      <div className="mt-7">
        <h4 className="text-[18px] text-[#111111] font-medium ">Learning Statistics</h4>

        <div className="flex">
          <div className="border border-[#D6DCD8] rounded-[10px] p-4">
            <h4 className="text-[18px] text-[#111111] font-medium ">Courses Progress</h4>
          </div>
          <div className="border border-[#D6DCD8] rounded-[10px] p-4">
            <h4 className="text-[18px] text-[#111111] font-medium ">Courses Progress</h4>
          </div>
        </div>

      </div>
      {/* Learning Statistics section end */}

    </div>
  )
}

export default overview