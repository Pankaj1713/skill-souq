"use client";

import React, { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { toast } from "sonner";
import { DirectionProvider } from "@radix-ui/react-direction";
import useTranslation from "@/hooks/useTranslation";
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
  const { t } = useTranslation();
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

  // 🔹 Direction state
  const [dir, setDir] = useState<"ltr" | "rtl">("ltr");
  const [mounted, setMounted] = useState(false);

  // 🔹 Detect RTL/LTR and watch for changes
  useEffect(() => {
    if (typeof document === "undefined") return;

    const resolveDir = (): "ltr" | "rtl" => {
      const bodyDir = document.body?.getAttribute("dir") || "";
      const htmlDir = document.documentElement?.getAttribute("dir") || "";
      const docDir = document.dir || "";
      const resolved = bodyDir || htmlDir || docDir || "ltr";
      return resolved === "rtl" ? "rtl" : "ltr";
    };

    setDir(resolveDir());
    setMounted(true);

    const observer = new MutationObserver((mutations) => {
      for (const m of mutations) {
        if (
          m.type === "attributes" &&
          (m as MutationRecord).attributeName === "dir"
        ) {
          setDir(resolveDir());
          break;
        }
      }
    });

    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["dir"],
    });
    if (document.body) {
      observer.observe(document.body, {
        attributes: true,
        attributeFilter: ["dir"],
      });
    }

    return () => observer.disconnect();
  }, []);

  // 🔹 Fetch course details
  const courseDetailsHandler = async () => {
    setLoading(true);
    try {
      const response = await getCoursesDetail(param.slug);
      const data = response.data.data;
      setCourseDetails(data);
      setFormData({
        courseId: data._id,
        title: data.title,
        description: data.description,
        objective1: data.objective1,
        objective2: data.objective2,
        requiredSkills: data.requiredSkills,
        promotionalVideo: data.promotionalVideo,
        courseImages: data.courseImages,
        category: data.category._id,
        subCategory: data.subCategory._id,
        currency: data.currency,
        price: data.price,
        weeklyStudy: data.weeklyStudy,
        courseDuration: data.courseDuration,
        section: data.section.map((section: any) => {
          const { _id, ...rest } = section;
          return {
            ...rest,
            syllabus: section.syllabus.map(({ _id, likes, ...sRest }: any) => sRest),
          };
        }),
        language: data.language,
        level: data.level,
        welcomeMessage: data.welcomeMessage,
        congratsMessage: data.congratsMessage,
        coupons: data.coupons.map((c: any) => c._id),
      });
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    courseDetailsHandler();
  }, []);

  // 🔹 Status toggle handlers
  const activeInactive = async (value: string) => {
    setLoading(true);
    try {
      await updateCourseActiveInactive({
        courseId: courseDetails._id,
        status: value,
      });
      await courseDetailsHandler();
      if (value === "active") toast.success("Course activated successfully");
      else if (value === "inactive") toast.success("Course inactivated successfully");
      else if (value === "draft") toast.success("Course taken down successfully");
      else if (value === "pending") toast.success("Course pending for review successfully");
    } catch (error) {
      console.error(error);
      setLoading(false);
    }
  };

  const deleteCourse = async () => {
    setLoading(true);
    try {
      await deleteCourseApi(courseDetails._id);
      router.push("/instructor/courses");
    } catch (error) {
      console.error(error);
      setLoading(false);
    }
  };

  const { hours, minutes, seconds } = useElapsedTime(courseDetails.createdAt);

  // 🔹 Prevent hydration mismatch
  if (!mounted) return null;

  return (
    <DirectionProvider dir={dir}>
      {loading ? (
        <div className="container mx-auto px-4 md:px-6 xl:px-0">
          <CourseDetailsSkeleton />
        </div>
      ) : (
        <div className="mt-[72px] border-t border-[#D6DCD8]">
          <div className="container mx-auto px-4 md:px-6 xl:px-0">
            {/* Header */}
            <div className="flex flex-col xl:flex-row gap-5 items-center justify-between py-8">
              <h3 className="text-[36px] text-[#111111] font-medium max-w-full xl:max-w-[400px] font-pepi leading-tight">
                {courseDetails?.title}
              </h3>

              {/* Buttons section */}
              <div className="flex flex-col sm:flex-row gap-2 w-full sm:w-auto">
                {(courseDetails?.status === "active" ||
                  courseDetails?.status === "inactive") && (
                  <div className="flex items-center justify-between">
                    <span className="text-base text-[#0F431F] font-semibold flex items-center gap-2 border border-[#0F431F] rounded p-1 min-w-[67px]">
                      <i>
                        <Image src={viewEyeIcon} alt="View Eye Icon" />
                      </i>
                      <span>{courseDetails.views}</span>
                    </span>
                  </div>
                )}

                {courseDetails?.status === "pending" && (
                  <div className="flex items-center justify-between">
                    <span className="text-base text-[#0F431F] font-semibold flex items-center gap-2 border border-[#0F431F] rounded p-1 min-w-[67px]">
                      {!Number.isNaN(hours) ? (
                        <span>{`${hours}h:${minutes}m:${seconds}s`}</span>
                      ) : (
                        <span>{"--h:--m:--s"}</span>
                      )}
                    </span>
                  </div>
                )}

                {courseDetails?.status === "active" && (
                  <Button
                    className="primary-button w-full sm:w-auto"
                    onClick={() => activeInactive("inactive")}
                  >
                    {t('UPDATE.COURSE_DETAILS.MARK_AS_INACTIVE')}
                  </Button>
                )}

                {courseDetails?.status === "inactive" && (
                  <Button
                    className="primary-button w-full sm:w-auto"
                    onClick={() => activeInactive("active")}
                  >
                    {t('UPDATE.COURSE_DETAILS.MARK_AS_ACTIVE')}
                  </Button>
                )}

                {courseDetails?.status === "rejected" && (
                  <Button
                    className="primary-button w-full sm:w-auto"
                    onClick={() => activeInactive("pending")}
                  >
                    {t('UPDATE.COURSE_DETAILS.PENDING_REVIEW')}
                  </Button>
                )}

                {courseDetails?.status === "pending" && (
                  <Button
                    className="primary-button w-full sm:w-auto"
                    onClick={() => activeInactive("draft")}
                  >
                    {t('UPDATE.COURSE_DETAILS.TAKEDOWN_COURSE')}
                  </Button>
                )}

                {courseDetails?.status === "draft" && (
                  <Link
                    href={"/create-course?type=draft"}
                    className="primary-button w-full sm:w-auto"
                    onClick={() => {
                      localStorage.setItem("course-id", courseDetails._id);
                      [
                        "instructor-step-one",
                        "instructor-step-three",
                        "instructor-step-four",
                        "instructor-step-five",
                        "instructor-step-six",
                      ].forEach((key) => localStorage.removeItem(key));
                    }}
                  >
                    {t('UPDATE.COURSE_DETAILS.EDIT_COURSE')}
                  </Link>
                )}

                {courseDetails?.status !== "draft" && (
                  <Button className="outline-secondary-button w-full sm:w-auto hover:bg-black hover:text-white">
                    {t('UPDATE.COURSE_DETAILS.PREVIEW_LISTING')}
                  </Button>
                )}

                {courseDetails?.status !== "pending" && (
                  <Button
                    className="outline-secondary-button alert-btn w-full sm:w-auto hover:bg-red-100 hover:text-white"
                    onClick={deleteCourse}
                  >
                    {t('UPDATE.COURSE_DETAILS.DELETE_COURSE')}
                  </Button>
                )}
              </div>
            </div>
          </div>

          {/* Tabs Section */}
          <div className="container mx-auto">
            <Tabs
              defaultValue="details"
              className={`grid grid-cols-1 lg:grid-cols-[18%_82%] ${
                dir === "rtl" ? "lg:grid-cols-[18%_82%]" : ""
              }`}
            >
              {/* Sidebar Tabs */}
              <TabsList
                className={`custom-vertical-tabs flex lg:flex-col rounded-none border-r border-[#D6DCD8] 
                mb-4 lg:mb-0 p-0 bg-transparent min-h-full lg:min-h-[80vh] justify-start pl-4 md:pl-6 xl:pl-0 
                ${dir === "rtl" ? "lg:border-l lg:border-r-0" : ""}`}
              >
                <TabsTrigger
                  value="details"
                  className="links-trigger-custom w-full data-[state=active]:bg-[#F3F6F4] data-[state=active]:font-semibold text-start !text-lg !pl-0"
                >
                  {t('UPDATE.COURSE_DETAILS.COURSE_DETAILS')}
                </TabsTrigger>

                {courseDetails.section.length > 0 && (
                  <TabsTrigger
                    value="outline"
                    className="links-trigger-custom w-full data-[state=active]:bg-[#F3F6F4] data-[state=active]:font-semibold text-start !text-lg !pl-0"
                  >
                    {t('UPDATE.COURSE_DETAILS.COURSE_OUTLINE')}
                  </TabsTrigger>
                )}

                <TabsTrigger
                  value="requirements"
                  className="links-trigger-custom w-full data-[state=active]:bg-[#F3F6F4] data-[state=active]:font-semibold text-start !text-lg !pl-0"
                >
                  {t('UPDATE.COURSE_DETAILS.REQUIREMENTS')}
                </TabsTrigger>

                <TabsTrigger
                  value="price"
                  className="links-trigger-custom w-full data-[state=active]:bg-[#F3F6F4] data-[state=active]:font-semibold text-start !text-lg !pl-0"
                >
                  {t('UPDATE.COURSE_DETAILS.PRICE')}
                </TabsTrigger>

                {(courseDetails.status === "active" ||
                  courseDetails.status === "inactive") && (
                  <>
                    <TabsTrigger
                      value="reviews"
                      className="links-trigger-custom w-full data-[state=active]:bg-[#F3F6F4] data-[state=active]:font-semibold text-start !text-lg !pl-0"
                    >
                      {t('UPDATE.COURSE_DETAILS.REVIEWS')}
                    </TabsTrigger>

                    <TabsTrigger
                      value="earning"
                      className="links-trigger-custom w-full data-[state=active]:bg-[#F3F6F4] data-[state=active]:font-semibold text-start !text-lg !pl-0"
                    >
                      {t('UPDATE.COURSE_DETAILS.EARNING')}
                    </TabsTrigger>
                  </>
                )}
              </TabsList>

              {/* Tab Content */}
              <div className="flex-1 px-4 md:px-6 xl:ps-8 xl:pe-0 mb-20 mt-6 lg:mt-0">
                <TabsContent value="details">
                  <CourseDetails formData={formData} setFormData={setFormData} />
                </TabsContent>
                <TabsContent value="outline">
                  <CourseOutline formData={formData} setFormData={setFormData} />
                </TabsContent>
                <TabsContent value="requirements">
                  <CourseRequirements formData={formData} setFormData={setFormData} />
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
      )}
    </DirectionProvider>
  );
}
