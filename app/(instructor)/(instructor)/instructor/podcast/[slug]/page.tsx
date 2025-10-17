"use client";

import React, { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import useTranslation from "@/hooks/useTranslation";


import viewEyeIcon from "../../../../../../public/view-eye-green-icon.svg";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import CourseDetailsSkeleton from "@/components/instructor/courses-details/CourseDetailsSkeleton";
import PodcastComment from "@/components/podcast/PodcastComment";
import PodcastOutline from "@/components/podcast/PodcastOutline";
import PodcastDetails from "@/components/podcast/PodcastDetail";
import {
  deletePodcastApi,
  getPodcastDetail,
  updatePodcastDetails,
} from "@/api/instructor/ApiService";
import { useElapsedTime } from "@/lib/useElapsedTime";
import { Button } from "@/components/ui/button";

export default function Page() {
    const { t } = useTranslation();
  
  const param: any = useParams();
  const router = useRouter();
  const [courseDetails, setCourseDetails] = useState<any>({});
  const [loading, setLoading] = useState(true);
  const [formData, setFormData] = useState<any>({
    podcastId: "",
    category: "",
    title: "",
    description: "",
    thumbnail: "",
    videoId: "",
    file: { url: "", type: "" as any },
  });

  const courseDetailsHandler = async () => {
    setLoading(true);
    try {
      const response = await getPodcastDetail(param.slug);
      setCourseDetails(response.data.data);
      setFormData({
        podcastId: response.data.data._id,
        title: response.data.data.title,
        description: response.data.data.description,
        category: response.data.data.category._id,
        thumbnail: response.data.data.thumbnail,
        videoId: response.data.data.videoId,
        file: response.data.data.file,
      });
      setLoading(false);
    } catch (error) {
      setLoading(false);
    }
  };

  useEffect(() => {
    courseDetailsHandler();
  }, []);

  const activeInactive = async (value: string) => {
    setLoading(true);
    try {
      const res = await updatePodcastDetails({
        podcastId: courseDetails._id,
        status: value,
      });
      courseDetailsHandler();
      if (value == "active") {
        toast.success("Podcast active successfully");
      } else if (value == "inactive") {
        toast.success("Podcast inactive successfully");
      } else if (value == "draft") {
        toast.success("Podcast take down successfully");
      }
    } catch (error: any) {
      setLoading(false);
    }
  };

  const deletePodcast = async () => {
    setLoading(true);
    try {
      const res = await deletePodcastApi(courseDetails._id);
      router.push("/instructor/podcasts");
    } catch (error: any) {
      setLoading(false);
    }
  };

  const { hours, minutes, seconds } = useElapsedTime(courseDetails.createdAt);

  return loading ? (
    <div className="container mx-auto px-4 md:px-6 xl:px-0">
      <CourseDetailsSkeleton />
    </div>
  ) : (
    <div className="mt-[72px] border-t border-[#D6DCD8]">
      <div className="container mx-auto px-4 md:px-6 xl:px-0">
        <div className="flex flex-col xl:flex-row gap-5 items-center justify-between py-8">
          <h3 className="text-[36px] text-[#111111] font-medium max-w-full xl:max-w-[400px] font-pepi leading-tight">
            {courseDetails?.title}
          </h3>
          <div className="flex flex-col sm:flex-row gap-2 w-full sm:w-auto">
            {(courseDetails?.status == "active" ||
              courseDetails?.status == "inactive") && (
              <div className="flex items-center justify-between mr-4">
                <span className="text-base text-[#0F431F] font-semibold flex items-center gap-2 border border-[#0F431F] rounded p-1 min-w-[67px]">
                  <i>
                    <Image src={viewEyeIcon} alt="View Eye Icon" />
                  </i>
                  <span>{courseDetails.views}</span>
                </span>
              </div>
            )}
            {courseDetails?.status == "pending" && (
              <div className="flex items-center justify-between mr-4">
                <span className="text-base text-[#0F431F] font-semibold flex items-center gap-2 border border-[#0F431F] rounded p-1 min-w-[67px]">
                  {!Number.isNaN(hours) ? (
                    <span>{hours + "h:" + minutes + "m:" + seconds + "s"}</span>
                  ) : (
                    <span>{"--h:--m:--s"}</span>
                  )}
                </span>
              </div>
            )}
            {courseDetails?.status == "active" && (
              <Button
                className="primary-button w-full sm:w-auto"
                onClick={() => activeInactive("inactive")}
              >
                {t('UPDATE.PODCAST_PAGE.MARK_AS_INACTIVE')}
              </Button>
            )}
            {courseDetails?.status == "inactive" && (
              <Button
                className="primary-button w-full sm:w-auto"
                onClick={() => activeInactive("active")}
              >
                {t('UPDATE.PODCAST_PAGE.MARK_AS_ACTIVE')}
              </Button>
            )}
            <Button className="outline-secondary-button w-full sm:w-auto hover:bg-black hover:text-white" onClick={() => router.push(`/podcast/${courseDetails.slug}`)}>
              {t('UPDATE.PODCAST_PAGE.PREVIEW_LISTING')}
            </Button>
            <Button
              className="outline-secondary-button alert-btn w-full sm:w-auto hover:bg-red-100 hover:text-white"
              onClick={() => deletePodcast()}
            >
              {t('UPDATE.PODCAST_PAGE.DELETE_PODCAST')}
            </Button>
          </div>
        </div>
      </div>

      <div className="container mx-auto">
        <Tabs
          defaultValue="details"
          className="grid grid-cols-1 lg:grid-cols-[18%_82%]"
        >
          {/* Left Tabs (styled same as your links) */}
          <TabsList className="custom-vertical-tabs tabs-wrap-mob flex lg:flex-col rounded-none border-r border-r-[#D6DCD8] mb-4 lg:mb-0 p-0 bg-transparent min-h-full lg:min-h-[80vh] justify-start pl-4 md:pl-6 xl:pl-0 ">
            <TabsTrigger
              value="details"
              className="links-trigger-custom w-full data-[state=active]:bg-[#F3F6F4] data-[state=active]:font-semibold text-start !text-lg !pl-0"
            >
              {t('UPDATE.PODCAST_PAGE.PODCAST_DETAILS')}
            </TabsTrigger>

            <TabsTrigger
              value="outline"
              className="links-trigger-custom w-full justify-start data-[state=active]:bg-[#F3F6F4] data-[state=active]:font-semibold text-start !text-lg !pl-0"
            >
              {t('UPDATE.PODCAST_PAGE.PODCAST_OUTLINE')}
            </TabsTrigger>

            <TabsTrigger
              value="comments"
              className="links-trigger-custom w-full justify-start data-[state=active]:bg-[#F3F6F4] data-[state=active]:font-semibold text-start !text-lg !pl-0"
            >
              {t('UPDATE.PODCAST_PAGE.COMMENTS')}
            </TabsTrigger>
          </TabsList>

          {/* Right Content */}
          <div className="flex-1 px-4 md:px-6 xl:ps-8 xl:pe-0 mb-20">
            <TabsContent value="details">
              <PodcastDetails formData={formData} setFormData={setFormData} />
            </TabsContent>
            <TabsContent value="outline">
              <PodcastOutline formData={formData} setFormData={setFormData} />
            </TabsContent>
            <TabsContent value="comments">
              <PodcastComment courseDetails={courseDetails}/>
            </TabsContent>
          </div>
        </Tabs>
      </div>
    </div>
  );
}
