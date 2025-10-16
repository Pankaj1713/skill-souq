"use client";

import React, { useEffect, useState } from "react";
import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts";
import CountUp from "react-countup";
import Image from "next/image";
import { useRouter } from "next/navigation";
import Link from "next/link";
import useTranslation from "@/hooks/useTranslation";

import GoLive from "@/components/modal/GoLive";
import ScheduleLive from "@/components/modal/ScheduleLive";
import liveIcon from "../../../../../public/live-icon.svg";
import ovHero from "../../../../../public/ov-hero-img.png";
import { getDashboard } from "@/api/instructor/ApiService";
import { useLocalGetItem } from "@/lib/localStorage";
import { getCoursesInstructor } from "@/api/user/ApiService";
import MyCourseInstructor from "@/components/instructor/MyCourse";

const COLORS = ["#0F431F", "#D3F98B"];

const page = () => {
    const { t } = useTranslation();

  const router = useRouter();
  const getItem = useLocalGetItem();
  const [ModGoLive, setModGoLive] = useState(false);
  const [AddonsCredit, setAddonsCredit] = useState(false);
  const [name, setName] = useState("");
  const [dashboardData, setDashboardData] = useState<any>({});
  const [academicsWidth, setAcademicsWidth] = useState("0%");
  const [financeWidth, setFinanceWidth] = useState("0%");
  const [courseData, setCourseData] = useState<any>([]);
  const [rejectedCourses, setRejectedCourses] = useState<any[]>([]);

  const dashboardHandler = async () => {
    try {
      const response = await getDashboard();
      setDashboardData(response.data.data);
      
      // Set rejected courses data if available
      if (response.data.data.rejectedCourses) {
        setRejectedCourses(response.data.data.rejectedCourses);
        setCourseData(response.data.data.hotSellingCourses);
      }

      const total =
        response.data.data.studentsEnrollmentAcademics +
        response.data.data.studentsEnrollmentFinance;
      const academicsPercent =
        total > 0
          ? (response.data.data.studentsEnrollmentAcademics / total) * 100
          : 0;
      const financePercent =
        total > 0
          ? (response.data.data.studentsEnrollmentFinance / total) * 100
          : 0;

      setTimeout(() => {
        setAcademicsWidth(`${academicsPercent}%`);
        setFinanceWidth(`${financePercent}%`);
      }, 300);
    } catch (error) {
      console.log("error", error);
    }
  };

  const data = [
    {
      name: "Academics",
      value: dashboardData?.academics ? dashboardData?.academics : 1,
    },
    {
      name: "Finance",
      value: dashboardData?.finance ? dashboardData?.finance : 1,
    },
  ];

  useEffect(() => {
    const userDetails = (getItem("userDetails") as {
      id: string;
      name: string;
    }) || { id: "", name: "" };
    setName(userDetails?.name);
  }, []);

  useEffect(() => {
    dashboardHandler();
  }, []);

  return (
    <div className="container mx-auto px-4 md:px-6 xl:px-0 py-24 pb-12">
      <div className="bg-[#111111] p-6 rounded-[24px]">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 items-center">
          <div>
            <h3 className="text-2xl text-white font-pepi">
              {t('UPDATE.DASHBOARD_PAGE.HI')} {name ? name : "User"}!
            </h3>
            <p className="text-base text-white">
              {t('UPDATE.DASHBOARD_PAGE.TRACK_YOUR_EARNING_AND_COURSES')}
            </p>
          </div>
          <div className="bg-[#BFA8FF] h-auto xl:h-[196px] p-4 rounded-[20px] flex items-center px-7">
            <div>
              <h3 className="text-[40px] text-[#111111] font-semibold font-pepi pt-3">
                <CountUp
                  start={0}
                  end={dashboardData?.activeCourse || 0}
                  duration={2.5}
                  separator=","
                />
              </h3>
              <p className="text-[20px] font-medium text-[#111111] mt-3">
                {t('UPDATE.DASHBOARD_PAGE.TOTAL_ACTIVE_COURSES')}
              </p>
            </div>
          </div>
          <div className="bg-[#FEE6C2] h-auto xl:h-[196px]  p-4 rounded-[20px] flex items-center px-7">
            <div>
              <h3 className="text-[40px] text-[#111111] font-semibold font-pepi pt-3">
                {t('UPDATE.DASHBOARD_PAGE.RS')}{" "}
                <CountUp
                  start={0}
                  end={dashboardData?.earning || 0}
                  duration={2.5}
                  separator=","
                />
              </h3>
              <p className="text-[20px] font-medium text-[#111111] mt-3">
                {t('UPDATE.DASHBOARD_PAGE.TOTAL_EARNING')}
              </p>
            </div>
          </div>
          <div className="bg-[#F0F752] h-auto xl:h-[196px]  p-4 rounded-[20px] flex items-center px-7">
            <div>
              <h3 className="text-[40px] text-[#111111] font-semibold font-pepi pt-3">
                {t('UPDATE.DASHBOARD_PAGE.RS')}{" "}
                <CountUp
                  start={0}
                  end={dashboardData?.todaysEarning || 0}
                  duration={2.5}
                  separator=","
                />
              </h3>
              <p className="text-[20px] font-medium text-[#111111] mt-3">
                {t('UPDATE.DASHBOARD_PAGE.TODAY_S_EARNING')}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="border border-[#D6DCD8] rounded-[10px] p-5 mt-7">
        <div className="flex items-center justify-between flex-col md:flex-row gap-4">
          <div className="flex items-center gap-2 ">
            <i>
              {" "}
              <Image src={liveIcon} alt="Live Icon" />
            </i>
            <h4 className="text-2xl text-[#111111] font-medium font-pepi">
              {t('UPDATE.DASHBOARD_PAGE.GO_LIVE')}
            </h4>
          </div>
          <div className="gap-4 md:gap-2 flex flex-col md:flex-row w-full md:w-auto">
            <Link
              href="/instructor/scheduled-live"
              className="primary-button w-full md:w-auto"
            >
              {t('UPDATE.DASHBOARD_PAGE.VIEW_SCHEDULED_LIVE')}
            </Link>
            <button
              className="secondary-button"
              onClick={() => setModGoLive(true)}
            >
              {t('UPDATE.DASHBOARD_PAGE.GO')}
            </button>
          </div>
        </div>
      </div>

      {rejectedCourses && rejectedCourses.length > 0 && (
        <div className="mt-8">
          <h4 className="text-2xl text-[#111111] font-medium font-pepi mb-5">
            {t('UPDATE.DASHBOARD_PAGE.REJECTED_COURSES')}
          </h4>

          {rejectedCourses.map((course, index) => (
            <div key={course._id || index} className="border border-[#FF4242] rounded-[20px] p-5 bg-[#FFF7F7] mb-4">
              <div className="flex flex-col sm:flex-row gap-4">
                <div>
                  <img
                    className="w-full h-[200px] sm:w-[87px] sm:h-[87px] object-cover rounded-[10px]"
                    src={course.courseImages && course.courseImages.length > 0 ? course.courseImages[0] : ovHero}
                    alt={course.title || "Course Image"}
                    width={87}
                    height={87}
                  />
                </div>
                <div className="sm:flex-1">
                  <div>
                    <h5 className="text-[18px] text-[#111111] font-semibold">
                      {course.title || "Untitled Course"}
                    </h5>
                    <p className="text-sm text-[#696E6A] mt-2">
                      {t('UPDATE.DASHBOARD_PAGE.PRICE')}: ₹{course.price || 0}
                    </p>
                  </div>
                  <p className="text-sm text-[#FF4242] mt-3">
                    {t('UPDATE.DASHBOARD_PAGE.STATUS')} Rejected
                  </p>
                </div>
              </div>
              <div className="p-5 rounded-[10px] border border-[#D6DCD8] mt-4 block">
                <div className="flex flex-col sm:flex-row justify-between items-center gap-6">
                  <div className="text-center sm:text-start">
                    <h5 className="text-sm text-[#696E6A]">{t('UPDATE.DASHBOARD_PAGE.REASON')}</h5>
                    <p className="text-base text-[#111111] font-medium">
                      {course.reason || "No reason provided"}
                    </p>
                  </div>
                  <div className="flex gap-2 flex-col sm:flex-row w-full md:w-auto">
                    <Link
                      href={`/instructor/course/${course._id}`}
                      className="primary-button whitespace-nowrap w-full md:w-auto"
                    >
                      {t('UPDATE.DASHBOARD_PAGE.VIEW_COURSE')}
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="mt-8 flex flex-col lg:flex-row gap-5">
        <div className="border border-[#D6DCD8] rounded-[10px] px-5 sm:px-6  py-8 flex-1">
          <div className="flex flex-col md:flex-row justify-between items-center mb-5 gap-4">
            <h4 className="text-2xl text-[#111111] font-medium font-pepi">
              {t('UPDATE.DASHBOARD_PAGE.STUDENTS_ENROLLMENT')}
            </h4>
            <a
              href="javascript://"
              className="primary-button whitespace-nowrap custom-btn-bg w-full md:w-auto"
            >
              {t('UPDATE.DASHBOARD_PAGE.UPLOAD_COURSE')}
            </a>
          </div>
          <div className="flex  flex-col md:flex-row items-center justify-between gap-8 md:gap-16">
            <div>
              {/* <Image src={pieImg} alt="Pie Img" />
               */}
              <ResponsiveContainer width={200} height={200}>
                <PieChart>
                  <Pie
                    data={data}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={2}
                    dataKey="value"
                  >
                    {data.map((entry, index) => (
                      <Cell key={index} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="flex-1 w-full md:w-auto">
              <table className="w-full">
                <thead>
                  <tr>
                    <th className="text-[#696E6A] text-sm font-medium border-b border-b-[#D6DCD8] py-2 ps-5 text-start">
                      {t('UPDATE.DASHBOARD_PAGE.SUBJECT')}
                    </th>
                    <th className="text-[#696E6A] text-sm font-medium border-b border-b-[#D6DCD8] text-end py-2">
                      {t('UPDATE.DASHBOARD_PAGE.NO_OF_COURSES')}
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="py-2">
                      <div className="flex gap-2 items-center">
                        <span className="w-[12px] h-[12px] rounded-full bg-[#0F431F] block"></span>{" "}
                        <p className="text-sm text-[#111111]">{t('UPDATE.DASHBOARD_PAGE.ACADEMICS')}</p>
                      </div>
                    </td>
                    <td className="py-2 text-end">
                      {dashboardData?.academics}
                    </td>
                  </tr>
                  <tr>
                    <td className="py-2">
                      <div className="flex gap-2 items-center">
                        <span className="w-[12px] h-[12px] rounded-full bg-[#D3F98B] block"></span>{" "}
                        <p className="text-sm text-[#111111]">{t('UPDATE.DASHBOARD_PAGE.FINANCE')}</p>
                      </div>
                    </td>
                    <td className="py-2 text-end">{dashboardData?.finance}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
        <div className="border border-[#D6DCD8] rounded-[10px] px-5 sm:px-6  py-8 flex-1">
          <h4 className="text-2xl text-[#111111] font-medium font-pepi mb-5">
            {t('UPDATE.DASHBOARD_PAGE.STUDENTS_ENROLLMENT')}
          </h4>
          <div className="space-y-5 mt-16">
            {/* Academics */}
            {/* Academics */}
            {/* Academics */}
            <div className="w-full bg-[#F3F6F4] rounded-[8px] h-[70px] mb-2 overflow-hidden">
              <div
                className="bg-[#0F431F] h-[70px] rounded-[8px] flex items-center transition-all duration-1000 ease-out"
                style={{ width: academicsWidth, minWidth: "60px" }}
              >
                <p className="text-sm text-white font-bold ps-8 whitespace-nowrap">
                  {t('UPDATE.DASHBOARD_PAGE.ACADEMICS')} ({parseInt(academicsWidth)}%) :-{" "}
                  {dashboardData?.studentsEnrollmentAcademics}
                </p>
              </div>
            </div>

            {/* Finance */}
            <div className="w-full bg-[#F3F6F4] rounded-[8px] h-[70px] mb-2 overflow-hidden">
              <div
                className="bg-[#D3F98B] h-[70px] rounded-[8px] flex items-center transition-all duration-1000 ease-out"
                style={{ width: financeWidth, minWidth: "60px" }}
              >
                <p className="text-sm text-[#0F431F] font-bold ps-8 whitespace-nowrap">
                  {t('UPDATE.DASHBOARD_PAGE.FINANCE')} ({parseInt(financeWidth)}%) :-{" "}
                  {dashboardData?.studentsEnrollmentFinance}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* You might also like section start */}
      <div className="mt-12">
        <div className="flex mb-4">
          <div className="flex-1">
            <h4 className="text-[24px] font-medium font-pepi">
              {t('UPDATE.DASHBOARD_PAGE.HOT_SELLING_COURSES')}
            </h4>
          </div>
          <div>
            <button
              className="text-base font-bold text-[#0F431F]"
              onClick={() => router.push("/instructor/courses")}
            >
              {t('UPDATE.DASHBOARD_PAGE.SEE_ALL')}
            </button>
          </div>
        </div>
        <div className="pt-2">
          <MyCourseInstructor data={courseData} loading={false} />
        </div>
      </div>
      {/* You might also like section end */}

      {AddonsCredit && (
        <ScheduleLive
          isOpen={AddonsCredit}
          onClose={() => setAddonsCredit(false)}
        />
      )}

      {ModGoLive && (
        <GoLive isOpen={ModGoLive} onClose={() => setModGoLive(false)} setAddonsCredit={setAddonsCredit}/>
      )}
    </div>
  );
};

export default page;
