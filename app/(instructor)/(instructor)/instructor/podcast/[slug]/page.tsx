"use client";

import React, { useState } from "react";
import { useParams } from "next/navigation";
import Image from "next/image";

import viewEyeIcon from "../../../../../../public/view-eye-green-icon.svg";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import CourseDetailsSkeleton from "@/components/instructor/courses-details/CourseDetailsSkeleton";
import PodcastComment from "@/components/podcast/PodcastComment";
import PodcastOutline from "@/components/podcast/PodcastOutline";
import PodcastDetails from "@/components/podcast/PodcastDetail";

export default function Page() {
  const param: any = useParams();
  const [courseDetails, setCourseDetails] = useState<any>({});
  const [loading, setLoading] = useState(false);

  return loading ? (
    <CourseDetailsSkeleton />
  ) : (
    <div className="mt-[72px] border-t border-[#D6DCD8]">
      <div className="container mx-auto px-4 md:px-6 xl:px-0">
        <div className="flex flex-col xl:flex-row gap-5 items-center justify-between py-8">
          <h3 className="text-[36px] text-[#111111] font-medium max-w-full xl:max-w-[400px] font-pepi leading-tight">
            Podcast name
          </h3>
          <div className="flex flex-col sm:flex-row gap-2 w-full sm:w-auto">
            <div className="flex items-center justify-between mr-4">
              <span className="text-base text-[#0F431F] font-semibold flex items-center gap-2 border border-[#0F431F] rounded p-1 min-w-[67px]">
                <i>
                  <Image src={viewEyeIcon} alt="View Eye Icon" />
                </i>
                <span>100</span>
              </span>
            </div>
            <a className="primary-button w-full sm:w-auto" href="">
              Mark as Inactive
            </a>
            <a className="outline-secondary-button w-full sm:w-auto" href="">
              Preview Listing
            </a>
            <a
              className="outline-secondary-button alert-btn w-full sm:w-auto"
              href=""
            >
              Delete Course
            </a>
          </div>
        </div>
      </div>

      <div className="container mx-auto">
        <Tabs
          defaultValue="details"
          className="grid grid-cols-1 lg:grid-cols-[18%_82%]"
        >
          {/* Left Tabs (styled same as your links) */}
          <TabsList className="custom-vertical-tabs flex flex-col rounded-none border-r border-r-[#D6DCD8] mb-4 lg:mb-0 p-0 bg-transparent min-h-[80vh] justify-start">
            <TabsTrigger
              value="details"
              className="links-trigger-custom w-full data-[state=active]:bg-[#F3F6F4] data-[state=active]:font-semibold text-start !text-lg !pl-0"
            >
              Course Details
            </TabsTrigger>

            <TabsTrigger
              value="outline"
              className="links-trigger-custom w-full justify-start data-[state=active]:bg-[#F3F6F4] data-[state=active]:font-semibold text-start !text-lg !pl-0"
            >
              Course Outline
            </TabsTrigger>

            <TabsTrigger
              value="comments"
              className="links-trigger-custom w-full justify-start data-[state=active]:bg-[#F3F6F4] data-[state=active]:font-semibold text-start !text-lg !pl-0"
            >
              Price
            </TabsTrigger>
          </TabsList>

          {/* Right Content */}
          <div className="flex-1 px-4 md:px-6 xl:pl-8 xl:pr-0 mb-20">
            <TabsContent value="details">
              <PodcastDetails />
            </TabsContent>
            <TabsContent value="outline">
              <PodcastOutline />
            </TabsContent>
            <TabsContent value="comments">
              <PodcastComment />
            </TabsContent>
          </div>
        </Tabs>
      </div>
    </div>
  );
}
