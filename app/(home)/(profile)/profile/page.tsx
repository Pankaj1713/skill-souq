import React from 'react'

import Image from 'next/image';
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import educatorThumbImg from "../../../../public/educator-thumb-img.png";
import Link from 'next/link';


const page = () => {
  return (
    <div>
      <h2 className="text-2xl text-[#111111]	font-medium font-pep mb-3">Edit Profile</h2>

      <div className="flex flex-col sm:flex-row gap-6">
        <div>
          <div className="text-center p-4">
            <div>
              <Image className="w-[229px] h-[229px] mx-auto object-cover rounded-full" src={educatorThumbImg} alt="Thumb Img" />
            </div>
            <div className="mt-6">
              <a href='/profile' className="border border-[#0F431F] p-[10px] text-[#0F431F] text-sm font-bold rounded-[5px] block w-full  hover:border-black hover:text-black transition-colors duration-300">Update Profile Picture</a>
            </div>
          </div>
        </div>
        <div className="flex-1">
          <form className="space-y-4">

            <div>
              <label className="block text-sm text-[#111111] mb-1">
                Full Name
              </label>
              <input
                type="text"
                placeholder="Full Name"
                className="w-full h-[50px] px-5 py-2 text-sm border border-[#D6DCD8] rounded-[5px] transition-colors duration-300 focus:outline-none  focus:border focus:border-[#0F431F] text-[#111111]"
              />
            </div>
            <div>
              <label className="block text-sm text-[#111111] mb-1">
                Email  Address
              </label>
              <input
                type="text"
                placeholder="Email  Address"
                className="w-full h-[50px] px-5 py-2 text-sm border border-[#D6DCD8] rounded-[5px] transition-colors duration-300 focus:outline-none  focus:border focus:border-[#0F431F] text-[#111111]"
              />
            </div>
            <div>
              <label className="block text-sm text-[#111111] mb-1">
                Phone Number
              </label>
              <input
                type="text"
                placeholder="Phone Number"
                className="w-full h-[50px] px-5 py-2 text-sm border border-[#D6DCD8] rounded-[5px] transition-colors duration-300 focus:outline-none  focus:border focus:border-[#0F431F] text-[#111111]"
              />
            </div>
            <div>
              <label className="block text-sm text-[#111111] mb-1">
                Gender
              </label>
              <div className="flex gap-4">
                <label className="custom-radio">
                  <input type="radio" name="radio" defaultChecked />
                  <span className="checkmark">Male</span>
                </label>

                <label className="custom-radio">
                  <input type="radio" name="radio" />
                  <span className="checkmark">Female</span>
                </label>
              </div>
            </div>
            <div>
              <label className="block text-sm text-[#111111] mb-1">
                Preferred Language
              </label>
             
              <div className="relative">
                <select className="appearance-none w-full h-[50px] px-5 pr-10 py-2 text-sm border border-[#D6DCD8] rounded-[5px] transition-colors duration-300 focus:outline-none  focus:border focus:border-[#0F431F] text-[#111111]">
                  <option>English</option>
                  <option>French</option> 
                </select>
                
                <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-gray-700">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </div>

            </div>
            <div className="pt-6">
              <button
                type="submit"
                className="primary-button w-full"
              >
                Save Changes
              </button>
            </div>
          </form>
          <Link href='/update-password' className="bg-[#ECF0ED] p-4 rounded-[5px] border border-[#0F431F] mt-8 block" >
            <div className="flex justify-between items-center mb-1 cursor-pointer">
              <h5 className="text-[18px] text-[#111111] font-medium">Update Password</h5>
              <svg xmlns="http://www.w3.org/2000/svg" height="16px" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </div>
            <p className="text-sm text-[#696E6A] ">Learn updated 2 weeks ago</p>
          </Link>
        </div>
      </div>
    </div>
  )
}

export default page