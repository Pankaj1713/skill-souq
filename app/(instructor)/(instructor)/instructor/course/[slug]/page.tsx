"use client";

import React, { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { toast } from "sonner"

import viewEyeIcon from "../../../../../../public/view-eye-green-icon.svg";
import CourseDetails from "@/components/instructor/courses-details/CourseDetails";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import {
  deleteCourseApi,
  getCoursesDetail,
  updateCourseActiveInactive,
} from "@/api/instructor/ApiService";
import CourseOutline from "@/components/instructor/courses-details/CourseOutline";
import CourseRequirements from "@/components/instructor/courses-details/CourseRequirements";
import CoursePrice from "@/components/instructor/courses-details/CoursePrice";
import CourseEarning from "@/components/instructor/courses-details/CourseEarning";
import CourseReview from "@/components/instructor/courses-details/CourseReview";
import CourseDetailsSkeleton from "@/components/instructor/courses-details/CourseDetailsSkeleton";
import { Button } from "@/components/ui/button";
import { useElapsedTime } from "@/lib/useElapsedTime";

export default function Page() {
  const param: any = useParams();
  const router = useRouter();
  const [courseDetails, setCourseDetails] = useState<any>({});
  const [loading, setLoading] = useState(true);
  const [formData, setFormData] = useState<any>({
    courseId: "",
    title: "",
    description: "",
    objective1: "",
    objective2: "",
    requiredSkills: "",
    promotionalVideo: "",
    courseImages: [],
    category: "",
    subCategory: "",
    currency: "",
    price: 0,
    weeklyStudy: 0,
    courseDuration: 0,
    section: [],
    language: "",
    level: "",
    welcomeMessage: "",
    congratsMessage: "",
    coupons: [],
    assementDuration: "",
    assessment: [],
  });

  const courseDetailsHandler = async () => {
    setLoading(true);
    try {
      const response = await getCoursesDetail(param.slug);
      setCourseDetails(response.data.data);
      setFormData({
        courseId: response.data.data._id,
        title: response.data.data.title,
        description: response.data.data.description,
        objective1: response.data.data.objective1,
        objective2: response.data.data.objective2,
        requiredSkills: response.data.data.requiredSkills,
        promotionalVideo: response.data.data.promotionalVideo,
        courseImages: response.data.data.courseImages,
        category: response.data.data.category._id,
        subCategory: response.data.data.subCategory._id,
        currency: response.data.data.currency,
        price: response.data.data.price,
        weeklyStudy: response.data.data.weeklyStudy,
        courseDuration: response.data.data.courseDuration,
        section: response.data.data.section.map((section: any) => {
          const { _id, ...sectionRest } = section;
          return {
            ...sectionRest,
            syllabus: section.syllabus.map(
              ({ duration, _id, likes, ...rest }: any) => rest
            ),
          };
        }),
        language: response.data.data.language,
        level: response.data.data.level,
        welcomeMessage: response.data.data.welcomeMessage,
        congratsMessage: response.data.data.congratsMessage,
        coupons: response.data.data.coupons.map((coupon: any) => coupon._id),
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
      const res = await updateCourseActiveInactive({
        courseId: courseDetails._id,
        status: value,
      });
      courseDetailsHandler();
      if (value == "active") {
        toast.success("Courses active successfully");
      } else if (value == "inactive") {
        toast.success("Courses inactive successfully");
      } else if (value == "draft") {
        toast.success("Courses take down successfully");
      }
    } catch (error: any) {
      setLoading(false);
    }
  };

  const deleteCourse = async () => {
    setLoading(true);
    try {
      const res = await deleteCourseApi(courseDetails._id);
      router.push("/instructor/courses");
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
                Mark as Inactive
              </Button>
            )}
            {courseDetails?.status == "inactive" && (
              <Button
                className="primary-button w-full sm:w-auto"
                onClick={() => activeInactive("active")}
              >
                Mark as Active
              </Button>
            )}
            {courseDetails?.status == "pending" && (
              <Button
                className="primary-button w-full sm:w-auto"
                onClick={() => activeInactive("draft")}
              >
                Takedown Course
              </Button>
            )}
            {courseDetails?.status == "draft" && (
              <Link
                className="primary-button w-full sm:w-auto"
                href={"/create-course?type=draft"}
                onClick={() => {
                  localStorage.setItem("course-id", courseDetails._id);
                  localStorage.removeItem("instructor-step-six");
                  localStorage.removeItem("instructor-step-five");
                  localStorage.removeItem("instructor-step-four");
                  localStorage.removeItem("instructor-step-three");
                  localStorage.removeItem("instructor-step-one");
                }}
              >
                Edit Course
              </Link>
            )}
            {courseDetails?.status != "draft" && (
              <Button className="outline-secondary-button w-full sm:w-auto hover:bg-black hover:text-white">
                Preview Listing
              </Button>
            )}
            {courseDetails?.status != "pending" && (
              <Button
                className="outline-secondary-button alert-btn w-full sm:w-auto hover:bg-red-100 hover:text-white"
                onClick={() => deleteCourse()}
              >
                Delete Course
              </Button>
            )}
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
              Course Details
            </TabsTrigger>

            {courseDetails.section.length > 0 && (
              <TabsTrigger
                value="outline"
                className="links-trigger-custom w-full justify-start data-[state=active]:bg-[#F3F6F4] data-[state=active]:font-semibold text-start !text-lg !pl-0"
              >
                Course Outline
              </TabsTrigger>
            )}

            <TabsTrigger
              value="requirements"
              className="links-trigger-custom w-full justify-start data-[state=active]:bg-[#F3F6F4] data-[state=active]:font-semibold text-start !text-lg !pl-0"
            >
              Requirements
            </TabsTrigger>

            <TabsTrigger
              value="price"
              className="links-trigger-custom w-full justify-start data-[state=active]:bg-[#F3F6F4] data-[state=active]:font-semibold text-start !text-lg !pl-0"
            >
              Price
            </TabsTrigger>

            {(courseDetails?.status == "active" ||
              courseDetails?.status == "inactive") && (
              <TabsTrigger
                value="reviews"
                className="links-trigger-custom w-full justify-start data-[state=active]:bg-[#F3F6F4] data-[state=active]:font-semibold text-start !text-lg !pl-0"
              >
                Reviews
              </TabsTrigger>
            )}

            {(courseDetails?.status == "active" ||
              courseDetails?.status == "inactive") && (
              <TabsTrigger
                value="earning"
                className="links-trigger-custom w-full justify-start data-[state=active]:bg-[#F3F6F4] data-[state=active]:font-semibold text-start !text-lg !pl-0"
              >
                Earning
              </TabsTrigger>
            )}
          </TabsList>

          {/* Right Content */}
          <div className="flex-1 px-4 md:px-6 xl:ps-8 xl:pe-0 mb-20 mt-6 lg:mt-0">
            <TabsContent value="details">
              <CourseDetails formData={formData} setFormData={setFormData} />
            </TabsContent>
            <TabsContent value="outline">
              <CourseOutline formData={formData} setFormData={setFormData} />
            </TabsContent>
            <TabsContent value="requirements">
              <CourseRequirements
                formData={formData}
                setFormData={setFormData}
              />
            </TabsContent>
            <TabsContent value="price">
              <CoursePrice formData={formData} setFormData={setFormData} param={param} />
            </TabsContent>
            <TabsContent value="reviews">
              <CourseReview courseDetails={courseDetails} />
            </TabsContent>
            <TabsContent value="earning">
              <CourseEarning courseDetails={courseDetails} />
            </TabsContent>
          </div>
        </Tabs>
      </div>
    </div>
  );
}
