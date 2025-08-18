"use client";

import React, { useState } from 'react'

import COURSES from "@/components/common/common";
import CourseCard from "@/components/card/CourseCard";
import GoLive from '@/components/modal/GoLive';
import ScheduleLive from '@/components/modal/ScheduleLive';

import Image from 'next/image';
import liveIcon from "../../../public/live-icon.svg"
import pieImg from "../../../public/pie-img.svg"
import ovHero from "../../../public/ov-hero-img.png";


function MyComponent() {
  <>
    <Image src={liveIcon} alt="Live Icon" />
    <Image src={pieImg} alt="Pie Img" />
    <Image src={ovHero} alt="OV Hero Img" />
  </>
}

const page = () => {
  const [ModGoLive, setModGoLive] = useState(false);
  const [AddonsCredit, setAddonsCredit] = useState(false);
  return (
    <div className="container mx-auto px-4 md:px-6 xl:px-0 my-24">
      <div className="bg-[#111111] p-6 rounded-[24px]">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 items-center">
          <div>
            <h3 className="text-2xl text-white font-pepi">Hi, John Doe!</h3>
            <p className="text-base text-white">Track your earning and courses</p>
          </div>
          <div className="bg-[#BFA8FF] h-[196px] p-4 rounded-[20px] flex items-center px-7">
            <div>
              <h3 className="text-[40px] text-[#111111] font-semibold font-pepi pt-3">30</h3>
              <p className="text-[20px] font-medium text-[#111111] mt-3">Total Active Courses</p>
            </div>
          </div>
          <div className="bg-[#FEE6C2]  h-[196px] p-4 rounded-[20px] flex items-center px-7">
            <div>
              <h3 className="text-[40px] text-[#111111] font-semibold font-pepi pt-3">Rs. 30,000</h3>
              <p className="text-[20px] font-medium text-[#111111] mt-3">Total Earning</p>
            </div>
          </div>
          <div className="bg-[#F0F752]  h-[196px] p-4 rounded-[20px] flex items-center px-7">
            <div>
              <h3 className="text-[40px] text-[#111111] font-semibold font-pepi pt-3">Rs. 1,000</h3>
              <p className="text-[20px] font-medium text-[#111111] mt-3">Total Earning</p>
            </div>
          </div>
        </div>
      </div>

      <div className="border border-[#D6DCD8] rounded-[10px] p-5 mt-7">
        <div className="flex items-center justify-between flex-col sm:flex-row gap-4">
          <div className="flex items-center gap-2 ">
            <i> <Image src={liveIcon} alt="Live Icon" /></i>
            <h4 className="text-2xl text-[#111111] font-medium font-pepi">Go Live/Schedule Live</h4>
          </div>
          <div className="gap-2 flex flex-col sm:flex-row">
            <a className="primary-button" href='javascript://' onClick={() => setAddonsCredit(true)}>View Scheduled Live</a>
            <a className="secondary-button" href='javascript://' onClick={() => setModGoLive(true)}>Go Live</a>
          </div>
        </div>
      </div>

      <div className="mt-8">
        <h4 className="text-2xl text-[#111111] font-medium font-pepi mb-5">Rejected Courses</h4>

        <div className="border border-[#FF4242] rounded-[20px] p-5 bg-[#FFF7F7]">
          <div className="flex flex-col sm:flex-row gap-4">
            <div>
              <Image className="w-full h-[200px] sm:w-[87px] sm:h-[87px] object-cover rounded-[10px]" src={ovHero} alt="OV Hero Img" />
            </div>
            <div className="sm:flex-1">
              <div>
                <h5 className="text-[18px] text-[#111111] font-semibold">Artificial Intelligence in Project Management</h5>
                <p className="text-sm text-[#696E6A] mt-2">Daniel Bourke</p>
              </div>
              <p className="text-sm text-[#FF4242] mt-3">Status: Not Submitted</p>
            </div>
          </div>
          <div className="p-5 rounded-[10px] border border-[#D6DCD8] mt-4 block" >
            <div className="flex flex-col sm:flex-row justify-between items-center gap-6">
              <div className="text-center sm:text-left">
                <h5 className="text-sm text-[#696E6A]">Reason</h5>
                <p className=" text-base text-[#111111] font-medium">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aenean nisl sapien, tristique vitae enim quis.</p>
              </div>
              <div className="flex gap-2 flex-col sm:flex-row">
                <a href='javascript://' className="primary-button whitespace-nowrap">View Course</a>

              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-8 flex flex-col lg:flex-row gap-5">
        <div className="border border-[#D6DCD8] rounded-[10px] px-5 sm:px-6  py-8 flex-1">
          <div className="flex flex-col md:flex-row justify-between items-center mb-5 gap-4">
            <h4 className="text-2xl text-[#111111] font-medium font-pepi">Student’s Enrollment</h4>
            <a href='javascript://' className="primary-button whitespace-nowrap custom-btn-bg">Upload Course</a>
          </div>
          <div className="flex items-center justify-between gap-16">
            <div>
              <Image src={pieImg} alt="Pie Img" />
            </div>
            <div className="flex-1">
              <table className="w-full">
                <tr>
                  <th className="text-[#696E6A] text-sm font-medium border-b border-b-[#D6DCD8] py-2 pl-5 text-left">
                    Subject
                  </th>
                  <th className="text-[#696E6A] text-sm font-medium border-b border-b-[#D6DCD8] text-right py-2">
                    No of courses
                  </th>
                </tr>
                <tr>
                  <td className="py-2">
                    <div className="flex gap-2 items-center"><span className="w-[12px] h-[12px] rounded-full bg-[#0F431F] block"></span> <p className="text-sm text-[#111111]">Academics</p></div>
                  </td>
                  <td className="py-2 text-right">
                    28
                  </td>
                </tr>
                <tr>
                  <td className="py-2">
                    <div className="flex gap-2 items-center"><span className="w-[12px] h-[12px] rounded-full bg-[#D3F98B] block"></span> <p className="text-sm text-[#111111]">Finance</p></div>
                  </td>
                  <td className="py-2 text-right">
                    12
                  </td>
                </tr>
              </table>
            </div>
          </div>
        </div>
        <div className="border border-[#D6DCD8] rounded-[10px] px-5 sm:px-6  py-8 flex-1">
          <h4 className="text-2xl text-[#111111] font-medium font-pepi mb-5">Student’s Enrollment</h4>
          <div className="space-y-5 mt-6">
            <div className="w-full bg-[#F3F6F4] rounded-[8px] h-[70px] mb-2">
              <div className="bg-[#0F431F] h-[70px] rounded-[8px] flex items-center" style={{ width: '69%' }}>
                <p className="text-sm text-white font-bold pl-8">Academics (25%) :- 80</p>
              </div>
            </div>

            <div className="w-full bg-[#F3F6F4] rounded-[8px] h-[70px] mb-2">
              <div className="bg-[#D3F98B] h-[70px] rounded-[8px] flex items-center" style={{ width: '85%' }}>
                <p className="text-sm text-[#0F431F] font-bold pl-8">Finance (75%) :- 100</p>
              </div>
            </div>
          </div>
        </div>


      </div>
      {/* You might also like section start */}
      <div className="mt-12">
        <div className="flex space-x-3 mb-4">
          <div className="flex-1">
            <h4 className="text-[24px] font-medium font-pepi">Hot-Selling Courses</h4>
          </div>
          <div>
            <button className="text-base font-bold text-[#0F431F]">See all</button>
          </div>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-4 gap-6">
          {COURSES.map((course) => (
            <CourseCard course={course} key={course.id} />
          ))}
        </div>
      </div>
      {/* You might also like section end */}

      {AddonsCredit && (
        <ScheduleLive
          isOpen={AddonsCredit}
          onClose={() => setAddonsCredit(false)}
        />
      )}

      {ModGoLive && (
        <GoLive
          isOpen={ModGoLive}
          onClose={() => setModGoLive(false)}
        />
      )}
    </div>
  )
}

export default page