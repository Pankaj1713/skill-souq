"use client";

import React from 'react'
import Image from 'next/image';
import backArrow from "../../../public/back-arrow-dark-icon.svg";
import ovHero from "../../../public/ov-hero-img.png";
import BackButtton from '@/components/auth/BackButtton';
function MyComponent() {
  <> 
    <Image src={backArrow} alt="Back Arrow" />
  </>
}


const page = () => {
  return (
    <div>
      <h2 className="hidden sm:block capitalize text-2xl text-[#111111]	font-medium font-pep mb-6">Downloaded Courses</h2>
      <BackButtton title="Downloaded Courses"/>
      <div className="mb-3">
        <h2 className="capitalize text-2xl text-[#111111]	font-medium font-pepi flex items-center"><a className="mr-3 pb-1 block md:hidden" href="javascript://"><Image src={backArrow} alt="Back Arrow" /></a>Downloaded Courses</h2>
      </div>

      <div className="space-y-2">
        <div className="border border-[#D6DCD8] rounded-[10px] p-4">
          <div className="flex flex-col sm:flex-row gap-4">
            <div>
              <Image className="w-full h-[200px] sm:w-[87px] sm:h-[87px] object-cover rounded-[10px]" src={ovHero} alt="OV Hero Img" />
            </div>
            <div className="sm:flex-1">
              <div>
                <h5 className="text-[18px] text-[#111111] font-semibold">Artificial Intelligence in Project Management</h5>
                <p className="text-sm text-[#696E6A] mt-2">Daniel Bourke</p>
              </div>
              <p className="text-sm text-[#696E6A] mt-3">Course • 50% completed</p>
            </div>
          </div>
          <div className="bg-[#ECF0ED] p-5 rounded-[5px] border border-[#0F431F] mt-4 block" >
            <div className="flex flex-col md:flex-row justify-between items-center gap-6">
              <div className="text-center md:text-left">
                <h5 className="text-[18px] text-[#111111] font-medium">Introduction to TCP/IP</h5>
                <p className="text-sm text-[#696E6A] mt-1">Video (7 minutes)</p>
              </div>
              <div className="flex gap-4 md:gap-2 flex-col md:flex-row w-full md:w-auto">
              <button className="primary-button w-full md:w-auto">Continue Video</button>
              <button className="secondary-button w-full md:w-auto">Remove</button>
              </div>
            </div>
          </div>
        </div>
        
      </div>

      
    </div>
  )
}

export default page