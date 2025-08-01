"use client";

import React from 'react'

import Image from 'next/image';
import ovHero from "../../../../public/ov-hero-img.png";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

function MyComponent() {
  <>
    <Image src={ovHero} alt="OV Hero Img" />
  </>
}

const page = () => {
  return (
    <div>
       <h2 className="text-2xl text-[#111111]	font-medium font-pep mb-3">Downloaded Courses</h2>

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
            <div className="flex flex-col sm:flex-row justify-between items-center gap-6">
              <div className="text-center sm:text-left">
                <h5 className="text-[18px] text-[#111111] font-medium">Introduction to TCP/IP</h5>
                <p className="text-sm text-[#696E6A] mt-1">Video (7 minutes)</p>
              </div>
              <div className="flex gap-2 flex-col sm:flex-row">
              <button className="primary-button">Continue Video</button>
              <button className="secondary-button">Remove</button>
              </div>
            </div>
          </div>
        </div>
        
      </div>

      
    </div>
  )
}

export default page