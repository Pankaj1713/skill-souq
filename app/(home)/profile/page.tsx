import React from 'react'

import Image from 'next/image';
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import educatorThumbImg from "../../../public/educator-thumb-img.png";
 

const page = () => {
  return (
    // <div className="container mx-auto px-4 md:px-6 xl:px-0">
    <div className="mt-[72px]">
      <Tabs defaultValue="Overview" className="flex gap-6 border-t border-[#D6DCD8]">
        {/* Left Side Tabs */}
        <TabsList className="custom-vertical-tabs flex flex-col border-r border-[#D6DCD8] rounded-none">
          <div className="text-center border-b border-[#E5E5E5] p-4">
            <div>
              <div>
                <Image className="w-[80px] h-[80px] mx-auto object-cover rounded-full" src={educatorThumbImg} alt="Thumb Img" />
              </div>
              <h4 className="text-18px text-[#111111] font-medium mt-2">John Doe</h4>
              <p className="text-[13px] text-[#111111] mt-1">johndoe123@gmail.com</p>
            </div>
            <div className="mt-4">
              <button className="border border-[#0F431F] p-[10px] text-[#0F431F] font-bold rounded-[5px] block w-full  hover:border-black hover:text-black transition-colors duration-300">Edit Profile</button>
            </div>
          </div>
          <TabsTrigger
            value="Overview"
            className="tabs-trigger-custom">
            Overview
          </TabsTrigger>
          <TabsTrigger
            value="My Courses"
            className="tabs-trigger-custom">
            My Courses
          </TabsTrigger>
          <TabsTrigger
            value="Orders"
            className="tabs-trigger-custom">
            Orders
          </TabsTrigger>
          <TabsTrigger
            value="Watched History"
            className="tabs-trigger-custom">
            Watched History
          </TabsTrigger>
           <TabsTrigger
            value="Buy a Gift Card"
            className="tabs-trigger-custom">
            Buy a Gift Card
          </TabsTrigger>
            <TabsTrigger
            value="Wallet"
            className="tabs-trigger-custom">
            Wallet
          </TabsTrigger>
           <TabsTrigger
            value="Rewards"
            className="tabs-trigger-custom">
            Rewards
          </TabsTrigger>
          <TabsTrigger
            value="Referral"
            className="tabs-trigger-custom">
            Referral
          </TabsTrigger>
          <TabsTrigger
            value="Downloaded Videos"
            className="tabs-trigger-custom">
            Downloaded Videos
          </TabsTrigger>
            <TabsTrigger
            value="Help & Support"
            className="tabs-trigger-custom">
            Help & Support
          </TabsTrigger>

          <div className="w-full">
            <button className="bg-[#0F431F] text-sm text-white p-[15px] w-full">Logout</button>
          </div>
        </TabsList>

        {/* Right Side Content */}
        <div className="flex-1">
          <TabsContent value="Overview">
            <div className="p-4">
              Overview content
            </div>
          </TabsContent>
          <TabsContent value="My Courses">
            <div className="p-4">My Courses Content</div>
          </TabsContent>
          <TabsContent value="Orders">
            <div className="p-4">Orders Content</div>
          </TabsContent>
           <TabsContent value="Watched History">
            <div className="p-4">Watched History Content</div>
          </TabsContent>
           <TabsContent value="Buy a Gift Card">
            <div className="p-4">Buy a Gift Card Content</div>
          </TabsContent>
           <TabsContent value="Wallet">
            <div className="p-4">Wallet Content</div>
          </TabsContent>
          <TabsContent value="Rewards">
            <div className="p-4">Rewards Content</div>
          </TabsContent>
             <TabsContent value="Referral">
            <div className="p-4">Referral Content</div>
          </TabsContent>
          <TabsContent value="Downloaded Videos">
            <div className="p-4">Downloaded Videos Content</div>
          </TabsContent>
            <TabsContent value="Help & Support">
            <div className="p-4">Help & Support Content</div>
          </TabsContent>
        </div>
      </Tabs>

    </div>
    // </div>
  )
}

export default page