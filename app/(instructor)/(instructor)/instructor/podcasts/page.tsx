"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import useDebounce from "@/hooks/useDebounce";

import filterIcon from "../../../../../public/fitler-icon.svg";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { getPodcasts } from "@/api/instructor/ApiService";
import MyPodcast from "@/components/podcast/MyPodcast";
import { DirectionProvider } from "@radix-ui/react-direction"; // ✅ add Radix direction provider

const Page = () => {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [courses, setCourses] = useState<any[]>([]);
  const [activeTab, setActiveTab] = useState("active");
  const [dir, setDir] = useState<"ltr" | "rtl">("ltr");
  const [searchQuery, setSearchQuery] = useState("");
  const debouncedSearchQuery = useDebounce(searchQuery, 500);

  // ✅ Sync with <body dir>
  useEffect(() => {
    if (typeof document !== "undefined") {
      const currentDir = (document.body.getAttribute("dir") as "ltr" | "rtl") || "ltr";
      setDir(currentDir);

      const observer = new MutationObserver(() => {
        const updatedDir = (document.body.getAttribute("dir") as "ltr" | "rtl") || "ltr";
        setDir(updatedDir);
      });

      observer.observe(document.body, { attributes: true, attributeFilter: ["dir"] });
      return () => observer.disconnect();
    }
  }, []);

  const coursesHandler = async () => {
    try {
      setLoading(true);
      const response = await getPodcasts(activeTab, debouncedSearchQuery);
      setCourses(response.data.data);
      setLoading(false);
    } catch (error) {
      console.log(error);
      setLoading(false);
    }
  };

  useEffect(() => {
    coursesHandler();
  }, [activeTab, debouncedSearchQuery]);

  const createHandler = () => {
    localStorage.removeItem("podcast-step-one");
    localStorage.removeItem("podcast-step-two");
    router.push("/create-podcast");
  };

  return (
    <div className="container mx-auto px-4 md:px-6 xl:px-0 my-24 min-h-screen">
      <div className="mt-12 mb-4">
        <h4 className="text-[24px] font-medium font-pepi text-[#111111]">
          Podcasts
        </h4>
      </div>
      <div>
        {/* ✅ Wrap Tabs in DirectionProvider */}
        <DirectionProvider dir={dir}>
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <div className="flex justify-between flex-col lg:flex-row gap-3">
              <div>
                <TabsList className="justify-start overflow-x-auto">
                  <div className="w-full md:w-auto space-x-3  rtl:space-x-reverse flex bg-[#0F431F] md:bg-transparent rounded-md">
                    <TabsTrigger
                      value="active"
                      className="flex-1 md:flex-none md:border border-transparent md:border-[#D6DCD8] py-[10px] px-[16px] text-[#c6c6c6] md:text-[#696E6A] text-xs md:text-sm bg-transparent font-bold rounded-[5px] md:min-w-[168px] hover:border-[#0F431F] hover:text-[#0F431F] transition-colors duration-300 data-[state=active]:bg-[#0F431F] data-[state=active]:text-white"
                    >
                      Active
                    </TabsTrigger>
                    <TabsTrigger
                      value="inactive"
                      className="flex-1 md:flex-none md:border border-transparent md:border-[#D6DCD8] py-[10px] px-[16px]  text-[#c6c6c6] md:text-[#696E6A] text-xs md:text-sm bg-transparent font-bold rounded-[5px] md:min-w-[168px] hover:border-[#0F431F] hover:text-[#0F431F] transition-colors duration-300 data-[state=active]:bg-[#0F431F] data-[state=active]:text-white"
                    >
                      Inactive
                    </TabsTrigger>
                    <TabsTrigger
                      value="pending"
                      className="flex-1 md:flex-none md:border border-transparent md:border-[#D6DCD8] py-[10px] px-[16px] text-[#c6c6c6] md:text-[#696E6A] text-xs md:text-sm bg-transparent font-bold rounded-[5px] md:min-w-[168px] hover:border-[#0F431F] hover:text-[#0F431F] transition-colors duration-300 data-[state=active]:bg-[#0F431F] data-[state=active]:text-white"
                    >
                      In Review
                    </TabsTrigger>
                  </div>
                </TabsList>
              </div>
              <div>
                <div
                  className="primary-button w-full lg:w-auto cursor-pointer"
                  onClick={createHandler}
                >
                  Add New Podcast
                </div>
              </div>
            </div>

            <div className="mb-7 mt-4 flex gap-3">
              <div className="flex-1">
                <input
                  type="text"
                  placeholder="Search a podcast by name..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="search-icon w-full h-[50px] pl-4 py-2 text-sm rounded-[5px] transition-colors duration-300 focus:outline-none focus:border focus:border-primary text-[#111111] bg-[#F7F6F4]"
                />
              </div>
              {/* <div>
                <a
                  className="text-sm text-[#0F431F] font-bold rounded-[5px] gap-2 border border-[#0F431F] py-[14px] px-[20px] min-w-fit md:min-w-[120px] inline-flex items-center duration-300 transition-colors hover:border-[#000000] hover:text-[#000000]"
                  href="#"
                >
                  <i>
                    <Image src={filterIcon} alt="Filter Icon" />
                  </i>
                  <span className="hidden sm:block">Filter</span>
                </a>
              </div> */}
            </div>

            <TabsContent value="active">
              <MyPodcast data={courses} loading={loading} />
            </TabsContent>
            <TabsContent value="inactive">
              <MyPodcast data={courses} loading={loading} />
            </TabsContent>
            <TabsContent value="pending">
              <MyPodcast data={courses} loading={loading} />
            </TabsContent>
            <TabsContent value="draft">
              <MyPodcast data={courses} loading={loading} />
            </TabsContent>
          </Tabs>
        </DirectionProvider>
      </div>
    </div>
  );
};

export default Page;
