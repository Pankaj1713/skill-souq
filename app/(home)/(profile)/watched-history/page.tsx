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
      <div className="flex justify-between mb-3">
        <h2 className="text-2xl text-[#111111]	font-medium font-pep flex-1">Watched History</h2>
        <div className="flex gap-2">
          <a className="border border-[#D6DCD8] text-[12px] text-[#696E6A] font-bold h-[32px] px-5 inline-flex justify-center items-center rounded-[5px] hover:border-[#0F431F] hover:text-[#0F431F] transition-colors duration-300" href="javascript://">Select</a>
          <a className="border border-[#FF4242] bg-[#FF4242] text-[12px] text-[#ffffff] font-bold h-[32px] px-5 inline-flex justify-center items-center rounded-[5px] hover:border-[#FF2424] hover:bg-[#FF2424] transition-colors duration-300" href="javascript://">Delete</a>

        </div>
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
            <div className="flex flex-col sm:flex-row justify-between items-center gap-6">
              <div className="text-center sm:text-left">
                <h5 className="text-[18px] text-[#111111] font-medium">Introduction to TCP/IP</h5>
                <p className="text-sm text-[#696E6A] mt-1">Video (7 minutes)</p>
              </div>
              <button className="primary-button">Continue Video</button>
            </div>
          </div>
        </div>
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
              <p className="text-sm text-[#696E6A] mt-3">Course • 10% completed</p>
            </div>
          </div>
          <div className="bg-[#ECF0ED] p-5 rounded-[5px] border border-[#0F431F] mt-4 block" >
            <div className="flex flex-col sm:flex-row justify-between items-center gap-6">
              <div className="text-center sm:text-left">
                <h5 className="text-[18px] text-[#111111] font-medium">Introduction to TCP/IP</h5>
                <p className="text-sm text-[#696E6A] mt-1">Video (7 minutes)</p>
              </div>
              <button className="primary-button">Continue Video</button>
            </div>
          </div>
        </div>
      </div>

      {/* after selection card start */}
      <div className="space-y-2">
        <div className="border border-[#D6DCD8] rounded-[10px] p-4">
          <div className="flex relative">
            <div className="flex flex-1 flex-col sm:flex-row gap-4">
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
            <div className="absolute top-4 right-4 sm:static z-10">
              <div className="pr-4">
                <label className="custom-check">
                  <input type="checkbox" defaultChecked />
                    <span className="checkmark"></span>
                </label>
              </div>
            </div>
          </div>

        </div>
          <div className="border border-[#D6DCD8] rounded-[10px] p-4">
          <div className="flex relative">
            <div className="flex flex-1 flex-col sm:flex-row gap-4">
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
            <div className="absolute top-4 right-4 sm:static z-10">
              <div className="pr-4">
                <label className="custom-check">
                  <input type="checkbox" />
                    <span className="checkmark"></span>
                </label>
              </div>
            </div>
          </div>

        </div>
      </div>

    </div>
  )
}

export default page