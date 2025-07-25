"use client";

import React, { useState } from 'react'
import Image from 'next/image';

import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import checkIcon from "../../../public/check-icon.svg"
import checkIcon2 from "../../../public/check-icon-2.svg"
import crossIcon from "../../../public/cross-icon.svg"
import ApplyJob from '@/components/modal/Price';

function MyComponent() {
  <><Image src={checkIcon} alt="Check Icon" /><Image src={checkIcon2} alt="Check Icon" /><Image src={crossIcon} alt="Cross Icon" /></>
}
const page = () => {
  const [jobApply, setJobApply] = useState(false);
  return (
    <div className="px-6 lg:px-12 my-20 lg:my-24 w-full">
  <h2 className="text-[#1E242C] text-[40px] text-center font-medium mb-4">Choose your plan</h2>

  {/* tabs start */}
  <div className="pt-12">
      <Tabs defaultValue="course-detail" className="w-full">
        <div className="sticky top-[70px] z-40 bg-white">
          <TabsList className="flex flex-wrap md:flex-nowrap gap-2 md:justify-start bg-white px-12">
            <TabsTrigger
              value="course-detail"
               
              className="data-[state=active]:text-primary data-[state=active]:border-b-4 data-[state=active]:border-primary  data-[state=active]:bg-white bg-white text-[#696E6A] rounded-none"
            >
              Course Details
            </TabsTrigger>
            <TabsTrigger
              value="outline"
              
              className="data-[state=active]:text-primary data-[state=active]:border-b-4 data-[state=active]:border-primary  data-[state=active]:bg-white bg-white text-[#696E6A] rounded-none"
            >
              Course Outline
            </TabsTrigger>
             
             
             
          </TabsList>
        </div>

        <>
          <div className="px-12">
            <TabsContent value="course-detail">
              test
            </TabsContent>

            <TabsContent value="outline">
              test 2
            </TabsContent>

           
          </div>
         
        </>
      </Tabs>
    </div>
  {/* tabs end */}

  <div className="flex flex-col md:flex-row gap-3">
    <div className="flex-1">
      <div className="w-full bg-white rounded-[24px] border p-4 flex flex-col items-center">
        <div className="text-center mt-2">
          <h2 className="text-[#0F431F] font-bold text-2xl" onClick={()=>setJobApply(true)}>FREE TIER</h2>
          <p className="text-[#111111] text-[28px] font-bold mt-2 mb-7">Free</p>
        </div>

        <ul className="w-full space-y-4">
          {[...Array(4)].map((_, i) => (
            <li key={`free-yes-${i}`} className="flex justify-between items-center text-[#696E6A] text-base">
              <span>Quisque Posuere</span>
              <span className="text-green-700 text-xl">
                <Image src={checkIcon} alt="Check Icon" />
              </span>
            </li>
          ))}
          {[...Array(5)].map((_, i) => (
            <li key={`free-no-${i}`} className="flex justify-between items-center text-[#696E6A] text-base">
              <span>Quisque Posuere</span>
              <span className="text-red-600 text-xl">
                <Image src={crossIcon} alt="Cross Icon" />
              </span>
            </li>
          ))}
        </ul>

        <button className="w-full bg-green-900 hover:bg-green-800 text-white font-semibold p-[11px] rounded mt-8">
          Get Started
        </button>
      </div>
    </div>

    <div className="flex-1">
      <div className="w-full bg-white rounded-[24px] border p-4 flex flex-col items-center">
        <div className="text-center mt-2">
          <h2 className="text-[#0F431F] font-bold text-2xl">Essential</h2>
          <p className="text-[#111111] text-[28px] font-bold mt-2 mb-7">Rs 10/month</p>
        </div>

        <ul className="w-full space-y-4">
          {[...Array(4)].map((_, i) => (
            <li key={`ess-yes-${i}`} className="flex justify-between items-center text-[#696E6A] text-base">
              <span>Quisque Posuere</span>
              <span className="text-green-700 text-xl">
                <Image src={checkIcon} alt="Check Icon" />
              </span>
            </li>
          ))}
          {[...Array(5)].map((_, i) => (
            <li key={`ess-no-${i}`} className="flex justify-between items-center text-[#696E6A] text-base">
              <span>Quisque Posuere</span>
              <span className="text-red-600 text-xl">
                <Image src={crossIcon} alt="Cross Icon" />
              </span>
            </li>
          ))}
        </ul>

        <button className="w-full bg-green-900 hover:bg-green-800 text-white font-semibold p-[11px] rounded mt-8">
          Proceed to Payment
        </button>
      </div>
    </div>

    <div className="flex-1">
      <div className="w-full bg-white rounded-[24px] border p-4 flex flex-col items-center">
        <div className="text-center mt-2">
          <h2 className="text-[#0F431F] font-bold text-2xl">PRO</h2>
          <p className="text-[#111111] text-[28px] font-bold mt-2 mb-7">Rs 15/month</p>
        </div>

        <ul className="w-full space-y-4">
          {[...Array(4)].map((_, i) => (
            <li key={`pro-yes-${i}`} className="flex justify-between items-center text-[#696E6A] text-base">
              <span>Quisque Posuere</span>
              <span className="text-green-700 text-xl">
                <Image src={checkIcon2} alt="Check Icon" />
              </span>
            </li>
          ))}
          {[...Array(5)].map((_, i) => (
            <li key={`pro-no-${i}`} className="flex justify-between items-center text-[#696E6A] text-base">
              <span>Quisque Posuere</span>
              <span className="text-red-600 text-xl">
                <Image src={checkIcon2} alt="Cross Icon" />
              </span>
            </li>
          ))}
        </ul>

        <button className="w-full bg-green-900 hover:bg-green-800 text-white font-semibold p-[11px] rounded mt-8">
          Proceed to Payment
        </button>
      </div>
    </div>
  </div>
  {jobApply && (
        <ApplyJob
          isOpen={jobApply}
          onClose={() => setJobApply(false)}
        />
      )}
</div>

  )
}

export default page