"use client";

import React, { useEffect, useRef, useState } from "react";
import { DirectionProvider } from "@radix-ui/react-direction";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

import CourseDetail from "./CourseDetail";
import Requirements from "./Requirements";
import Educator from "./Educator";
import useTranslation from "@/hooks/useTranslation";

import WhyToLearn from "./WhyToLearn";
import CourseOutline from "./CourseOutline";
import CourseRangeSection from "../courses/CoursesRange";
import { getCoursesInstructor } from "@/api/user/ApiService";
import ReviewCourse from "./ReviewCourse";

const CourseTabs = ({ data }: any) => {
    const { t } = useTranslation();

  const [activeTab, setActiveTab] = useState("course-detail");
  const [totalsReviews, setTotalsReviews] = useState(0);
  const [loading, setLoading] = useState(true);
  const [courseData, setCourseData] = useState([]);

  // direction state that follows <body dir> (or <html dir>)
  const [direction, setDirection] = useState<"ltr" | "rtl">("ltr");

  const detailRef = useRef<HTMLDivElement>(null);
  const outlineRef = useRef<HTMLDivElement>(null);
  const requirementsRef = useRef<HTMLDivElement>(null);
  const educatorRef = useRef<HTMLDivElement>(null);
  const reviewRef = useRef<HTMLDivElement>(null);

  const sectionRefs = [
    { key: "course-detail", ref: detailRef },
    { key: "outline", ref: outlineRef },
    { key: "requirements", ref: requirementsRef },
    { key: "educator", ref: educatorRef },
    { key: "review", ref: reviewRef },
  ];

  const scrollToRef = (ref: React.RefObject<HTMLDivElement>) => {
    const headerHeight = document.querySelector("header")?.clientHeight || 100;
    if (ref.current) {
      const elementPosition =
        ref.current.getBoundingClientRect().top + window.pageYOffset;
      const offsetPosition = elementPosition - headerHeight;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  // detect initial direction from body/html/document and update if it changes
  useEffect(() => {
    const resolveDir = () => {
      if (typeof document === "undefined") return "ltr";
      const bodyDir = document.body?.getAttribute("dir") || "";
      const htmlDir = document.documentElement?.getAttribute("dir") || "";
      const docDir = document.dir || "";
      const resolved = bodyDir || htmlDir || docDir || "ltr";
      return resolved === "rtl" ? "rtl" : "ltr";
    };

    setDirection(resolveDir());

    // observe changes to dir on <html> or <body> so UI updates if dir changes dynamically
    if (typeof MutationObserver !== "undefined") {
      const observer = new MutationObserver((mutations) => {
        for (const m of mutations) {
          if (m.type === "attributes" && (m.attributeName === "dir")) {
            setDirection(resolveDir());
            break;
          }
        }
      });

      observer.observe(document.documentElement, { attributes: true, attributeFilter: ["dir"] });
      if (document.body) {
        observer.observe(document.body, { attributes: true, attributeFilter: ["dir"] });
      }

      return () => observer.disconnect();
    }
  }, []);

  // ✅ Scroll Spy Logic
  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: "-150px 0px -60% 0px",
      threshold: 0.1,
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        const found = sectionRefs.find((sec) => sec.ref.current === entry.target);
        if (entry.isIntersecting && found) {
          setActiveTab(found.key);
        }
      });
    }, observerOptions);

    sectionRefs.forEach((section) => {
      if (section.ref.current) {
        observer.observe(section.ref.current);
      }
    });

    return () => {
      sectionRefs.forEach((section) => {
        if (section.ref.current) observer.unobserve(section.ref.current);
      });
    };
  }, []);

  const coursesHandler = async () => {
    try {
      setLoading(true);
      const response = await getCoursesInstructor({
        instructorId: data?.instructor?._id,
      });
      setCourseData(response.data.data);
      setLoading(false);
    } catch (error) {
      console.log(error);
      setLoading(false);
    }
  };

  useEffect(() => {
    coursesHandler();
  }, []);

  return (
    <div>
      <div className="container mx-auto px-4 md:px-6 xl:px-0 mt-20">
        <DirectionProvider dir={direction}>
          <Tabs value={activeTab} className="w-full">
            <div className="sticky top-[60px] sm:top-[70px] z-40 bg-white pt-4">
              <TabsList className="flex flex-wrap md:flex-nowrap gap-2 md:justify-start bg-white">
                <TabsTrigger
                  value="course-detail"
                  onClick={() => scrollToRef(detailRef)}
                  className="data-[state=active]:text-primary data-[state=active]:border-b-4 data-[state=active]:border-primary  data-[state=active]:bg-white bg-white text-[#696E6A] rounded-none"
                >
                  {t('UPDATE.COURSE_DETAILS_TABS.COURSE_DETAILS')}
                </TabsTrigger>
                <TabsTrigger
                  value="outline"
                  onClick={() => scrollToRef(outlineRef)}
                  className="data-[state=active]:text-primary data-[state=active]:border-b-4 data-[state=active]:border-primary  data-[state=active]:bg-white bg-white text-[#696E6A] rounded-none"
                >
                  {t('UPDATE.COURSE_DETAILS_TABS.COURSE_OUTLINE')}
                </TabsTrigger>
                <TabsTrigger
                  value="requirements"
                  onClick={() => scrollToRef(requirementsRef)}
                  className="data-[state=active]:text-primary data-[state=active]:border-b-4 data-[state=active]:border-primary  data-[state=active]:bg-white bg-white text-[#696E6A] rounded-none"
                >
                  {t('UPDATE.COURSE_DETAILS_TABS.REQUIREMENTS')}
                </TabsTrigger>
                <TabsTrigger
                  value="educator"
                  onClick={() => scrollToRef(educatorRef)}
                  className="data-[state=active]:text-primary data-[state=active]:border-b-4 data-[state=active]:border-primary  data-[state=active]:bg-white bg-white text-[#696E6A] rounded-none"
                >
                  {t('UPDATE.COURSE_DETAILS_TABS.EDUCATOR')}
                </TabsTrigger>
                <TabsTrigger
                  value="review"
                  onClick={() => scrollToRef(reviewRef)}
                  className="data-[state=active]:text-primary data-[state=active]:border-b-4 data-[state=active]:border-primary  data-[state=active]:bg-white bg-white text-[#696E6A] rounded-none"
                >
                  {t('UPDATE.COURSE_DETAILS_TABS.REVIEW')}
                </TabsTrigger>
              </TabsList>
            </div>
            <>
              <div>
                <div ref={detailRef} className="border-b border-gray-200 pb-10">
                  <CourseDetail data={data} />
                </div>

                <div ref={outlineRef} className="pt-14">
                  <CourseOutline data={data} />
                </div>

                <div
                  ref={requirementsRef}
                  className="pt-14 border-b border-gray-200 pb-10"
                >
                  <Requirements data={data} />
                </div>

                <div
                  ref={educatorRef}
                  className="pt-14 border-b border-gray-200 pb-10"
                >
                  <Educator
                    data={data}
                    setTotalsReviews={setTotalsReviews}
                    detail={false}
                  />
                </div>

                <div
                  ref={reviewRef}
                  className="pt-14 border-b border-gray-200 pb-10"
                >
                  <ReviewCourse data={data} totalsReviews={totalsReviews} />
                </div>
                
              </div>
              <div className="pt-14">
                <WhyToLearn />
              </div>
            </>
          </Tabs>
        </DirectionProvider>
      </div>
      <div className="pt-14">
        <CourseRangeSection
          title="Courses You May Be Interested In"
          data={courseData}
          loading={loading}
        />
      </div>
    </div>
  );
};

export default CourseTabs;
