"use client";

import React, { useEffect } from "react";
import Image from "next/image";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import Progress from "@/components/my-courses/Progress";
import Wishlist from "@/components/my-courses/Wishlist";

const page = () => {
  return (
    <div>
      <h2 className="text-2xl text-[#111111]	font-medium font-pep mb-3">
        My Courses
      </h2>

      {/* tabs section start */}
      <Tabs defaultValue="In Progress" className="w-full">
        <TabsList className="justify-start mb-6 overflow-x-auto">
          <div className="w-[510px] sm:w-full space-x-3 flex">
            <TabsTrigger
              value="In Progress"
              className="border border-[#D6DCD8] p-[10px] text-[#696E6A] text-sm bg-white font-bold rounded-[5px] min-w-[168px]  hover:border-[#0F431F] hover:text-[#0F431F] transition-colors duration-300 data-[state=active]:bg-[#0F431F]  data-[state=active]:text-white"
            >
              In Progress
            </TabsTrigger>
            <TabsTrigger
              value="Completed"
              className="border border-[#D6DCD8] p-[10px] text-[#696E6A] text-sm bg-white font-bold rounded-[5px] min-w-[168px]  hover:border-[#0F431F] hover:text-[#0F431F] transition-colors duration-300 data-[state=active]:bg-[#0F431F]  data-[state=active]:text-white"
            >
              Completed
            </TabsTrigger>
            <TabsTrigger
              value="Watchlist"
              className="border border-[#D6DCD8] p-[10px] text-[#696E6A] text-sm bg-white font-bold rounded-[5px] min-w-[168px]  hover:border-[#0F431F] hover:text-[#0F431F] transition-colors duration-300 data-[state=active]:bg-[#0F431F]  data-[state=active]:text-white"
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
