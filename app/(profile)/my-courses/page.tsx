"use client";

import React from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import Progress from "@/components/my-courses/Progress";
import Wishlist from "@/components/my-courses/Wishlist";
import BackButtton from "@/components/auth/BackButtton";

const page = () => {

  return (
    <div>
      <h2 className="hidden sm:block capitalize text-2xl text-[#111111]	font-medium font-pep mb-6 mt-4">My Courses</h2>
      <BackButtton title="My Courses" />

      {/* tabs section start */}
      <Tabs defaultValue="In Progress" className="w-full">
        <TabsList className="justify-start mb-6 overflow-x-auto">
          <div className="w-full md:w-auto space-x-3 flex bg-[#0F431F] md:bg-transparent">
            <TabsTrigger
              value="In Progress"
              className="flex-1 md:flex-none md:border border-transparent md:border-[#D6DCD8] py-[10px] px-[16px] text-[#c6c6c6] md:text-[#696E6A] text-xs md:text-sm bg-transparent font-bold rounded-[5px] md:min-w-[168px]  hover:border-[#0F431F] hover:text-[#0F431F] transition-colors duration-300 data-[state=active]:bg-[#0F431F]  data-[state=active]:text-white"
            >
              In Progress
            </TabsTrigger>
            <TabsTrigger
              value="Completed"
              className="flex-1 md:flex-none  md:border border-transparent md:border-[#D6DCD8] py-[10px] px-[16px] text-[#c6c6c6] md:text-[#696E6A] text-xs md:text-sm bg-transparent font-bold rounded-[5px] md:min-w-[168px]  hover:border-[#0F431F] hover:text-[#0F431F] transition-colors duration-300 data-[state=active]:bg-[#0F431F]  data-[state=active]:text-white"
            >
              Completed
            </TabsTrigger>
            <TabsTrigger
              value="Watchlist"
              className="flex-1 md:flex-none  md:border border-transparent md:border-[#D6DCD8] py-[10px] px-[16px] text-[#c6c6c6] md:text-[#696E6A] text-xs md:text-sm bg-transparent font-bold rounded-[5px] md:min-w-[168px] hover:border-[#0F431F] hover:text-[#0F431F] transition-colors duration-300 data-[state=active]:bg-[#0F431F]  data-[state=active]:text-white"
            >
              Wishlist
            </TabsTrigger>
          </div>
        </TabsList>
        <>
          <TabsContent value="In Progress">
            <Progress value="Progress" />
          </TabsContent>

          <TabsContent value="Completed">
            <Progress value="Completed" />
          </TabsContent>

          <TabsContent value="Watchlist">
            <Wishlist />
          </TabsContent>
        </>
      </Tabs>
      {/* tabs section end */}
    </div>
  );
};

export default page;
