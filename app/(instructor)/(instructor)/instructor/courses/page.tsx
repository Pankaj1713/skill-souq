"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { DirectionProvider } from "@radix-ui/react-direction";
import useTranslation from "@/hooks/useTranslation";
import useDebounce from "@/hooks/useDebounce";

import filterIcon from "../../../../../public/fitler-icon.svg";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import MyCourses from "@/components/my-courses/MyCourses";
import { getCourses } from "@/api/instructor/ApiService";
import { Button } from "@/components/ui/button";

const Page = () => {
    const { t } = useTranslation();
  
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [courses, setCourses] = useState([]);
  const [activeTab, setActiveTab] = useState("active");
  const [dir, setDir] = useState<"ltr" | "rtl">("ltr");
  const [mounted, setMounted] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const debouncedSearchQuery = useDebounce(searchQuery, 500);

  // Direction detection (RTL/LTR)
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
        if (m.type === "attributes" && (m as MutationRecord).attributeName === "dir") {
          setDir(resolveDir());
          break;
        }
      }
    });

    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["dir"] });
    if (document.body) {
      observer.observe(document.body, { attributes: true, attributeFilter: ["dir"] });
    }

    return () => observer.disconnect();
  }, []);

  // Fetch courses
  const coursesHandler = async () => {
    try {
      setLoading(true);
      const response = await getCourses(activeTab, debouncedSearchQuery);
      setCourses(response.data.data);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    coursesHandler();
  }, [activeTab, debouncedSearchQuery]);

  const createHandler = () => {
    localStorage.removeItem("instructor-step-six");
    localStorage.removeItem("instructor-step-five");
    localStorage.removeItem("instructor-step-four");
    localStorage.removeItem("instructor-step-three");
    localStorage.removeItem("instructor-step-one");
    localStorage.removeItem("course-id");
    router.push("/create-course");
  };

  // Prevent hydration mismatch before mount
  if (!mounted) return null;

  return (
    <DirectionProvider dir={dir}>
      <div className="container mx-auto px-4 md:px-6 xl:px-0 pt-12 pb-12">
        <div className="mt-12 mb-4">
          <h4 className="text-[24px] font-medium font-pepi text-[#111111]">
            {t('UPDATE.COURSES_PAGE.MY_COURSES')}
          </h4>
        </div>

        {/* Tabs section start */}
        <Tabs defaultValue={activeTab} className="w-full">
          <div className="flex justify-between flex-col lg:flex-row gap-3">
            <div className="w-full md:w-auto flex gap-3 bg-[#0F431F] md:bg-transparent rounded-md">
              <TabsList className="w-full justify-center md:justify-start overflow-x-auto">
                <div className="w-full flex gap-2">
                  <TabsTrigger
                    value="active"
                    onClick={() => setActiveTab("active")}
                    className="flex-1 md:flex-none md:border border-transparent md:border-[#D6DCD8] py-[10px] px-[16px]
                      text-[#c6c6c6] md:text-[#696E6A] text-xs md:text-sm bg-transparent font-bold rounded-[5px]
                      md:min-w-[168px] hover:border-[#0F431F] hover:text-[#0F431F]
                      transition-colors duration-300 data-[state=active]:bg-[#0F431F] data-[state=active]:text-white"
                  >
                    {t('UPDATE.COURSES_PAGE.ACTIVE')}
                  </TabsTrigger>

                  <TabsTrigger
                    value="inactive"
                    onClick={() => setActiveTab("inactive")}
                    className="flex-1 md:flex-none md:border border-transparent md:border-[#D6DCD8] py-[10px] px-[16px]
                      text-[#c6c6c6] md:text-[#696E6A] text-xs md:text-sm bg-transparent font-bold rounded-[5px]
                      md:min-w-[168px] hover:border-[#0F431F] hover:text-[#0F431F]
                      transition-colors duration-300 data-[state=active]:bg-[#0F431F] data-[state=active]:text-white"
                  >
                    {t('UPDATE.COURSES_PAGE.INACTIVE')}
                  </TabsTrigger>

                  <TabsTrigger
                    value="pending"
                    onClick={() => setActiveTab("pending")}
                    className="flex-1 md:flex-none md:border border-transparent md:border-[#D6DCD8] py-[10px] px-[16px]
                      text-[#c6c6c6] md:text-[#696E6A] text-xs md:text-sm bg-transparent font-bold rounded-[5px]
                      md:min-w-[168px] hover:border-[#0F431F] hover:text-[#0F431F]
                      transition-colors duration-300 data-[state=active]:bg-[#0F431F] data-[state=active]:text-white"
                  >
                    {t('UPDATE.COURSES_PAGE.IN_REVIEW')}
                  </TabsTrigger>

                  <TabsTrigger
                    value="draft"
                    onClick={() => setActiveTab("draft")}
                    className="flex-1 md:flex-none md:border border-transparent md:border-[#D6DCD8] py-[10px] px-[16px]
                      text-[#c6c6c6] md:text-[#696E6A] text-xs md:text-sm bg-transparent font-bold rounded-[5px]
                      md:min-w-[168px] hover:border-[#0F431F] hover:text-[#0F431F]
                      transition-colors duration-300 data-[state=active]:bg-[#0F431F] data-[state=active]:text-white"
                  >
                    {t('UPDATE.COURSES_PAGE.DRAFT')}
                  </TabsTrigger>
                </div>
              </TabsList>
            </div>

            <div>
              <Button
                variant="primary"
                className="w-full px-12 py-6"
                onClick={createHandler}
              >
                {t('UPDATE.COURSES_PAGE.ADD_NEW_COURSE')}
              </Button>
            </div>
          </div>

          {/* Search and filter */}
          <div className="mb-7 mt-4 flex gap-3">
            <div className="flex-1">
              <input
                type="text"
                placeholder={t('UPDATE.COURSES_PAGE.SEARCH_A_COURSE_BY_NAME')}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="search-icon w-full h-[50px] pl-4 py-2 text-sm rounded-[5px]
                  transition-colors duration-300 focus:outline-none focus:border focus:border-primary
                  text-[#111111] bg-[#F7F6F4]"
              />
            </div>
            {/* <div>
              <a
                href="javascript://"
                className="text-sm text-[#0F431F] font-bold rounded-[5px] gap-2 border border-[#0F431F]
                  py-[14px] px-[20px] min-w-fit md:min-w-[120px] inline-flex items-center
                  duration-300 transition-colors hover:border-[#000000] hover:text-[#000000]"
              >
                <i>
                  <Image src={filterIcon} alt="Filter Icon" />
                </i>
                <span className="hidden sm:block">{t('UPDATE.COURSES_PAGE.FILTER')}</span>
              </a>
            </div> */}
          </div>

          {/* Tab contents */}
          <>
            <TabsContent value="active" className="min-h-[60vh]">
              <MyCourses data={courses} loading={loading} type="active" />
            </TabsContent>
            <TabsContent value="inactive" className="min-h-[60vh]">
              <MyCourses data={courses} loading={loading} type="inactive" />
            </TabsContent>
            <TabsContent value="pending" className="min-h-[60vh]">
              <MyCourses data={courses} loading={loading} type="pending" />
            </TabsContent>
            <TabsContent value="draft" className="min-h-[60vh]">
              <MyCourses data={courses} loading={loading} type="draft" />
            </TabsContent>
          </>
        </Tabs>
        {/* Tabs section end */}
      </div>
    </DirectionProvider>
  );
};

export default Page;
