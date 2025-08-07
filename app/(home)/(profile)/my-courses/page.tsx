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
      <h2 className="text-2xl text-[#111111]	font-medium font-pep mb-3">My Courses</h2>

      {/* tabs section start */}
      <Tabs defaultValue="In Progress" className="w-full">
        <TabsList className="justify-start mb-6 overflow-x-auto">
          <div className="w-[510px] sm:w-full space-x-3 flex">
          <TabsTrigger value="In Progress"
            className="border border-[#D6DCD8] p-[10px] text-[#696E6A] text-sm bg-white font-bold rounded-[5px] min-w-[168px]  hover:border-[#0F431F] hover:text-[#0F431F] transition-colors duration-300 data-[state=active]:bg-[#0F431F]  data-[state=active]:text-white">
            In Progress
          </TabsTrigger>
          <TabsTrigger
            value="Completed"
            className="border border-[#D6DCD8] p-[10px] text-[#696E6A] text-sm bg-white font-bold rounded-[5px] min-w-[168px]  hover:border-[#0F431F] hover:text-[#0F431F] transition-colors duration-300 data-[state=active]:bg-[#0F431F]  data-[state=active]:text-white" >
            Completed
          </TabsTrigger>
          <TabsTrigger
            value="Watchlist"
            className="border border-[#D6DCD8] p-[10px] text-[#696E6A] text-sm bg-white font-bold rounded-[5px] min-w-[168px]  hover:border-[#0F431F] hover:text-[#0F431F] transition-colors duration-300 data-[state=active]:bg-[#0F431F]  data-[state=active]:text-white" >
            Watchlist
          </TabsTrigger>
          </div>
        </TabsList>
        <>
          <TabsContent value="In Progress">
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
                  <p className="text-sm text-[#696E6A] mt-3">Course • Not Started</p>
                </div>
              </div>
              <div className="bg-[#ECF0ED] p-5 rounded-[5px] border border-[#0F431F] mt-4 block" >
                <div className="flex flex-col sm:flex-row justify-between items-center gap-6">
                  <div className="text-center sm:text-left">
                    <h5 className="text-[18px] text-[#111111] font-medium">Introduction to TCP/IP</h5>
                    <p className="text-sm text-[#696E6A] mt-1">Video (7 minutes)</p>
                  </div>
                  <button className="primary-button">Get Started</button>
                </div>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="Completed">
            <div className="border border-[#D6DCD8] rounded-[10px] p-4">
              <div className="flex flex-col sm:flex-row gap-4 justify-between">
                <div className="flex flex-col sm:flex-row gap-4">
                  <div>
                    <Image className="w-full h-[200px] sm:w-[87px] sm:h-[87px] object-cover rounded-[10px]" src={ovHero} alt="OV Hero Img" />
                  </div>
                  <div className="flex flex-col sm:flex-col justify-between gap-6">
                    <div className="flex-1">
                      <h5 className="text-[18px] text-[#111111] font-semibold">Artificial Intelligence in Project Management</h5>
                      <p className="text-sm text-[#696E6A] mt-2">Daniel Bourke</p>
                          <p className="text-sm text-[#696E6A] mt-3">Course completion• 100% completed</p>
                    </div>
                  </div>
                </div>
                <div>
                  <a className="text-[#0F431F] text-sm underline font-semibold" href="javascript://">Add Review & Rating</a>
                </div>
              </div>

              <div className="bg-[#ECF0ED] p-5 rounded-[5px] border border-[#0F431F] mt-4 block" >
                <div className="flex flex-col sm:flex-row justify-between items-center gap-6">
                  <div className="text-center sm:text-left">
                    <h5 className="text-[18px] text-[#111111] font-medium">Course completed successfully</h5>
                    <p className="text-sm text-[#696E6A] mt-1">12/Apr/2025</p>
                  </div>
                  <button className="primary-button">View & Download Certificate</button>
                </div>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="Watchlist">
            {/* horizontal card start */}
            <div className="list-card rounded-xl border grid grid-cols-1 xl:grid-cols-[40%_60%] mb-5">
              <img src="/heroSection/heroImage.png" alt="Artificial Intelligence in Project Management" className="w-full h-[200px] object-cover border-r rounded-md" />
              <div className="p-4 h-[200px] flex flex-col justify-between">
                <div>
                  <h3 className="font-semibold text-lg">Artificial Intelligence in Project Management</h3>
                  <p className="text-textGray text-sm mt-2">Daniel Bourke</p>
                  <p className="text-primary text-lg font-semibold mt-2">Rs 2,685</p>
                </div>
                <div className="flex space-x-6">
                  <div>
                    <button className="font-bold text-[#0F431F] underline">Remove</button>
                  </div>
                  <div>
                    <button className="font-bold text-[#0F431F] underline">Add to wishlist</button>
                  </div>
                </div>
              </div>
            </div>
            {/* horizontal card end */}
          </TabsContent>
        </>
      </Tabs>
      {/* tabs section end */}



    </div>
  )
}

export default page