"use client";

import React, { useEffect } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";

import filterIcon from "../../../../../public/fitler-icon.svg";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import MyCourses from "@/components/my-courses/MyCourses";
import { getCourses } from "@/api/instructor/ApiService";
import { Button } from "@/components/ui/button";

const page = () => {
  const router = useRouter();
  const [loading, setLoading] = React.useState(true);
  const [courses, setCourses] = React.useState([]);
  const [activeTab, setActiveTab] = React.useState("active");

  const coursesHandler = async () => {
    try {
      setLoading(true);
      const response = await getCourses(activeTab);
      setCourses(response.data.data);
      setLoading(false);
    } catch (error) {
      console.log(error);
      setLoading(false);
    }
  };

  useEffect(() => {
    coursesHandler();
  }, [activeTab]);

  const createHandler = () => {
    localStorage.removeItem("instructor-step-six");
    localStorage.removeItem("instructor-step-five");
    localStorage.removeItem("instructor-step-four");
    localStorage.removeItem("instructor-step-three");
    localStorage.removeItem("instructor-step-one");
    localStorage.removeItem("course-id");
    router.push("/create-course");
  };

  return (
    <div className="container mx-auto px-4 md:px-6 xl:px-0 pt-12 pb-12">
      <div className="mt-12 mb-4">
        <h4 className="text-[24px] font-medium font-pepi text-[#111111]">
          My Courses
        </h4>
      </div>
      <div>
        {/* tabs section start */}
        <div>
          <Tabs defaultValue={activeTab} className="w-full">
            <div className="flex justify-between flex-col lg:flex-row gap-3">
              <div className="w-full md:w-auto space-x-3 flex bg-[#0F431F] md:bg-transparent rounded-md">
                <TabsList className="w-full justify-center md:justify-start overflow-x-auto">
                  <div className="w-full space-x-2 flex">
                    <TabsTrigger
                      value="active"
                      className="flex-1 md:flex-none md:border border-transparent md:border-[#D6DCD8] py-[10px] px-[16px] text-[#c6c6c6] md:text-[#696E6A] text-xs md:text-sm bg-transparent font-bold rounded-[5px] md:min-w-[168px]  hover:border-[#0F431F] hover:text-[#0F431F] transition-colors duration-300 data-[state=active]:bg-[#0F431F]  data-[state=active]:text-white"
                      onClick={() => setActiveTab("active")}
                    >
                      Active
                    </TabsTrigger>
                    <TabsTrigger
                      value="inactive"
                      className="flex-1 md:flex-none md:border border-transparent md:border-[#D6DCD8] py-[10px] px-[16px] text-[#c6c6c6] md:text-[#696E6A] text-xs md:text-sm bg-transparent font-bold rounded-[5px] md:min-w-[168px]  hover:border-[#0F431F] hover:text-[#0F431F] transition-colors duration-300 data-[state=active]:bg-[#0F431F]  data-[state=active]:text-white"
                      onClick={() => setActiveTab("inactive")}
                    >
                      Inactive
                    </TabsTrigger>
                    <TabsTrigger
                      value="pending"
                      className="flex-1 md:flex-none md:border border-transparent md:border-[#D6DCD8] py-[10px] px-[16px] text-[#c6c6c6] md:text-[#696E6A] text-xs md:text-sm bg-transparent font-bold rounded-[5px] md:min-w-[168px]  hover:border-[#0F431F] hover:text-[#0F431F] transition-colors duration-300 data-[state=active]:bg-[#0F431F]  data-[state=active]:text-white"
                      onClick={() => setActiveTab("pending")}
                    >
                      In Review
                    </TabsTrigger>
                    <TabsTrigger
                      value="draft"
                      className="flex-1 md:flex-none md:border border-transparent md:border-[#D6DCD8] py-[10px] px-[16px] text-[#c6c6c6] md:text-[#696E6A] text-xs md:text-sm bg-transparent font-bold rounded-[5px] md:min-w-[168px]  hover:border-[#0F431F] hover:text-[#0F431F] transition-colors duration-300 data-[state=active]:bg-[#0F431F]  data-[state=active]:text-white"
                      onClick={() => setActiveTab("draft")}
                    >
                      Draft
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
                  Add New Course
                </Button>
              </div>
            </div>

            <div className="mb-7 mt-4 flex  gap-3">
              <div className="flex-1">
                <input
                  type="text"
                  placeholder="Search a course by name..."
                  className="search-icon w-full h-[50px] px-10 py-2 text-sm  rounded-[5px] transition-colors duration-300 focus:outline-none  focus:border focus:border-primary text-[#111111] bg-[#F7F6F4]"
                />
              </div>
              <div>
                <a
                  className="text-sm text-[#0F431F] font-bold rounded-[5px] gap-2 border border-[#0F431F] py-[14px] px-[20px] min-w-fit md:min-w-[120px] inline-flex items-center duration-300 transition-colors hover:border-[#000000] hover:text-[#000000]"
                  href="javascript://"
                >
                  <i>
                    <Image src={filterIcon} alt="Filter Icon" />
                  </i>
                  <span className="hidden sm:block">Filter</span>
                </a>
              </div>
            </div>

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
        </div>
        {/* tabs section end */}
      </div>
    </div>
  );
};

export default page;
