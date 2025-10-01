import React from 'react'
import Image from 'next/image';

import infoIcon from "../../../public/info-icon.svg";

const page = () => {
  return (
    <div>
      <h2 className="capitalize text-2xl text-[#111111]	font-medium font-pep mb-3">Update Password</h2>

      <form className="space-y-4 lg:max-w-[660px] ">

        <div>
          <label className="block text-sm text-[#111111] mb-1">
            Old Password
          </label>
          <input
            type="text"
            placeholder="Old Password"
            className="w-full h-[50px] px-5 py-2 text-sm border border-[#D6DCD8] rounded-[5px] transition-colors duration-300 focus:outline-none  focus:border focus:border-primary text-[#111111]"
          />
        </div>
        <div className="relative">
          <label className="block text-sm text-[#111111] mb-1">
            New Password
          </label>
          <input
            type="text"
            placeholder="New Password"
            className="w-full h-[50px] px-5 py-2 pr-16 text-sm border border-[#D6DCD8] rounded-[5px] transition-colors duration-300 focus:outline-none  focus:border focus:border-primary text-[#111111]"
          />
          <span className="absolute right-6 top-10">
            <Image className="w-[16px] h-[16px]" src={infoIcon} alt="Info Icon" />
          </span>
        </div>
        <div className="relative">
          <label className="block text-sm text-[#111111] mb-1">
            Confirm Password
          </label>
          <input
            type="text"
            placeholder="Confirm Password"
            className="w-full h-[50px] px-5 py-2 pr-16 text-sm border border-[#D6DCD8] rounded-[5px] transition-colors duration-300 focus:outline-none  focus:border focus:border-primary text-[#111111]"
          />
           <span className="absolute right-6 top-10">
            <Image className="w-[16px] h-[16px]" src={infoIcon} alt="Info Icon" />
          </span>
        </div>

        <div className="pt-6">
          <button
            type="submit"
            className="primary-button w-full"
          >
            Update Password
          </button>
        </div>
      </form>
    </div>
  )
}

export default page