"use client";

import React from 'react'
import COURSES from "@/components/common/common";
import CourseCard from "@/components/card/CourseCard";
import Image from 'next/image';
import filterIcon from "../../../public/fitler-icon.svg"
import useTranslation from "@/hooks/useTranslation";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const page = () => {
    const { t } = useTranslation();

  return (
    <div className="container mx-auto px-4 md:px-6 xl:px-0 my-24">


      <div className="mt-12 mb-4">
        <h4 className="text-[24px] font-medium font-pepi text-[#111111]">{t('UPDATE.INSTRUCTOR_COURSES_PAGE.MY_COURSES')}</h4>
      </div>
      <div>

        {/* tabs section start */}
        <div>
          <Tabs defaultValue="active" className="w-full">
            <div className="flex justify-between flex-col lg:flex-row gap-3 ltr:flex-row rtl:flex-row-reverse">
              <div>
                <TabsList className="justify-start overflow-x-auto">
                  <div className="w-[510px] sm:w-full space-x-2 rtl:space-x-reverse flex ltr:flex-row rtl:flex-row-reverse">
                    <TabsTrigger value="active"
                      className="border border-[#D6DCD8] p-[10px] text-[#696E6A] text-sm bg-white font-bold rounded-[5px] min-w-[168px]  hover:border-[#0F431F] hover:text-[#0F431F] transition-colors duration-300 data-[state=active]:bg-[#0F431F]  data-[state=active]:text-white">
                      {t('UPDATE.INSTRUCTOR_COURSES_PAGE.ACTIVE')} (10)
                    </TabsTrigger>
                    <TabsTrigger
                      value="inactive"
                      className="border border-[#D6DCD8] p-[10px] text-[#696E6A] text-sm bg-white font-bold rounded-[5px] min-w-[168px]  hover:border-[#0F431F] hover:text-[#0F431F] transition-colors duration-300 data-[state=active]:bg-[#0F431F]  data-[state=active]:text-white" >
                      {t('UPDATE.INSTRUCTOR_COURSES_PAGE.INACTIVE')}(3)
                    </TabsTrigger>
                    <TabsTrigger
                      value="inreview"
                      className="border border-[#D6DCD8] p-[10px] text-[#696E6A] text-sm bg-white font-bold rounded-[5px] min-w-[168px]  hover:border-[#0F431F] hover:text-[#0F431F] transition-colors duration-300 data-[state=active]:bg-[#0F431F]  data-[state=active]:text-white" >
                      {t('UPDATE.INSTRUCTOR_COURSES_PAGE.IN_REVIEW')}(1)
                    </TabsTrigger>
                    <TabsTrigger
                      value="draft"
                      className="border border-[#D6DCD8] p-[10px] text-[#696E6A] text-sm bg-white font-bold rounded-[5px] min-w-[168px]  hover:border-[#0F431F] hover:text-[#0F431F] transition-colors duration-300 data-[state=active]:bg-[#0F431F]  data-[state=active]:text-white" >
                      {t('UPDATE.INSTRUCTOR_COURSES_PAGE.DRAFT')}(1)
                    </TabsTrigger>
                  </div>
                </TabsList>
              </div>
              <div>
                <a className="primary-button w-full lg:w-auto" href="javascript://">{t('UPDATE.INSTRUCTOR_COURSES_PAGE.ADD_NEW_COURSE')}</a>
              </div>
            </div>

            <div className="mb-7 mt-4 flex ltr:flex-row rtl:flex-row-reverse  gap-3">
              <div className="flex-1">
                <input
                  type="text"
                  placeholder={t('UPDATE.INSTRUCTOR_COURSES_PAGE.SEARCH_A_COURSE_BY_NAME')}
                  className="search-icon w-full h-[50px] px-10 py-2 text-sm  rounded-[5px] transition-colors duration-300 focus:outline-none  focus:border focus:border-primary text-[#111111] bg-[#F7F6F4]"
                />
              </div>
              <div>
                <a className="text-sm text-[#0F431F] font-bold rounded-[5px] gap-2 border border-[#0F431F] py-[14px] px-[20px] min-w-fit md:min-w-[120px] inline-flex items-center duration-300 transition-colors hover:border-[#000000] hover:text-[#000000]" href="javascript://">
                  <i><Image src={filterIcon} alt="Filter Icon" /></i><span className="hidden sm:block">{t('UPDATE.INSTRUCTOR_COURSES_PAGE.FILTER')}</span>
                </a>
              </div>
            </div>

            <>
              <TabsContent value="active">
                <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-4 gap-6 ltr:text-left rtl:text-right justify-items-start">
                  {COURSES.map((course) => (
                    <CourseCard course={course} key={course.id} link={"/"} />
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="inactive">
                <div className="rtl:text-right">
                  {t('UPDATE.INSTRUCTOR_COURSES_PAGE.INACTIVE')} {t('UPDATE.INSTRUCTOR_COURSES_PAGE.CONTENT')}
                </div>
              </TabsContent>

              <TabsContent value="inreview">
                <div className="rtl:text-right">
                  {t('UPDATE.INSTRUCTOR_COURSES_PAGE.IN_REVIEW')} {t('UPDATE.INSTRUCTOR_COURSES_PAGE.CONTENT')}
                </div>
              </TabsContent>

              <TabsContent value="draft">
                <div className="rtl:text-right">
                  {t('UPDATE.INSTRUCTOR_COURSES_PAGE.DRAFT')} {t('UPDATE.INSTRUCTOR_COURSES_PAGE.CONTENT')}
                </div>
              </TabsContent>
            </>
          </Tabs>
        </div>
        {/* tabs section end */}


      </div>


    </div>
  )
}

export default page