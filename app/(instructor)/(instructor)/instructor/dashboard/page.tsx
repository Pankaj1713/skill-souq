"use client";

import React, { useEffect, useState } from "react";
import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts";
import CountUp from "react-countup";
import Image from "next/image";
import { useRouter } from "next/navigation";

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
  const router = useRouter();
  const getItem = useLocalGetItem();
  const [loading, setLoading] = useState(true);
  const [ModGoLive, setModGoLive] = useState(false);
  const [AddonsCredit, setAddonsCredit] = useState(false);
  const [name, setName] = useState("");
  const [dashboardData, setDashboardData] = useState<any>({});
  const [academicsWidth, setAcademicsWidth] = useState("0%");
  const [financeWidth, setFinanceWidth] = useState("0%");
  const [courseData, setCourseData] = useState<any>([]);

  const dashboardHandler = async () => {
    try {
      const response = await getDashboard();
      setDashboardData(response.data.data);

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

  const coursesHandler = async (id: any) => {
    try {
      setLoading(true);
      const response = await getCoursesInstructor({
        instructorId: id,
      });
      setCourseData(response.data.data);
      setLoading(false);
    } catch (error) {
      console.log(error);
      setLoading(false);
    }
  };

  useEffect(() => {
    const userDetails = (getItem("userDetails") as {
      id: string;
      name: string;
    }) || { id: "", name: "" };
    coursesHandler(userDetails?.id);
    setName(userDetails?.name);
  }, []);

  useEffect(() => {
    dashboardHandler();
  }, []);

  return (
    <div className="container mx-auto px-4 md:px-6 xl:px-0 my-32">
      <div className="bg-[#111111] p-6 rounded-[24px]">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 items-center">
          <div>
            <h3 className="text-2xl text-white font-pepi">
              Hi, {name ? name : "User"}!
            </h3>
            <p className="text-base text-white">
              Track your earning and courses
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
                Total Active Courses
              </p>
            </div>
          </div>
          <div className="bg-[#FEE6C2] h-auto xl:h-[196px]  p-4 rounded-[20px] flex items-center px-7">
            <div>
              <h3 className="text-[40px] text-[#111111] font-semibold font-pepi pt-3">
                Rs.{" "}
                <CountUp
                  start={0}
                  end={dashboardData?.earning || 0}
                  duration={2.5}
                  separator=","
                />
              </h3>
              <p className="text-[20px] font-medium text-[#111111] mt-3">
                Total Earning
              </p>
            </div>
          </div>
          <div className="bg-[#F0F752] h-auto xl:h-[196px]  p-4 rounded-[20px] flex items-center px-7">
            <div>
              <h3 className="text-[40px] text-[#111111] font-semibold font-pepi pt-3">
                Rs.{" "}
                <CountUp
                  start={0}
                  end={dashboardData?.todaysEarning || 0}
                  duration={2.5}
                  separator=","
                />
              </h3>
              <p className="text-[20px] font-medium text-[#111111] mt-3">
                Today's Earning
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
              Go Live/Schedule Live
            </h4>
          </div>
          <div className="gap-4 md:gap-2 flex flex-col md:flex-row w-full md:w-auto">
            <a
              className="primary-button w-full md:w-auto"
              href="javascript://"
              onClick={() => setAddonsCredit(true)}
            >
              View Scheduled Live
            </a>
            <a
              className="secondary-button"
              href="javascript://"
              onClick={() => setModGoLive(true)}
            >
              Go Live
            </a>
          </div>
        </div>
      </div>

      <div className="mt-8">
        <h4 className="text-2xl text-[#111111] font-medium font-pepi mb-5">
          Rejected Courses
        </h4>

        <div className="border border-[#FF4242] rounded-[20px] p-5 bg-[#FFF7F7]">
          <div className="flex flex-col sm:flex-row gap-4">
            <div>
              <Image
                className="w-full h-[200px] sm:w-[87px] sm:h-[87px] object-cover rounded-[10px]"
                src={ovHero}
                alt="OV Hero Img"
              />
            </div>
            <div className="sm:flex-1">
              <div>
                <h5 className="text-[18px] text-[#111111] font-semibold">
                  Artificial Intelligence in Project Management
                </h5>
                <p className="text-sm text-[#696E6A] mt-2">Daniel Bourke</p>
              </div>
              <p className="text-sm text-[#FF4242] mt-3">
                Status: Not Submitted
              </p>
            </div>
          </div>
          <div className="p-5 rounded-[10px] border border-[#D6DCD8] mt-4 block">
            <div className="flex flex-col sm:flex-row justify-between items-center gap-6">
              <div className="text-center sm:text-left">
                <h5 className="text-sm text-[#696E6A]">Reason</h5>
                <p className=" text-base text-[#111111] font-medium">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                  Aenean nisl sapien, tristique vitae enim quis.
                </p>
              </div>
              <div className="flex gap-2 flex-col sm:flex-row w-full md:w-auto">
                <a
                  href="javascript://"
                  className="primary-button whitespace-nowrap w-full md:w-auto">
                  View Course
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-8 flex flex-col lg:flex-row gap-5">
        <div className="border border-[#D6DCD8] rounded-[10px] px-5 sm:px-6  py-8 flex-1">
          <div className="flex flex-col md:flex-row justify-between items-center mb-5 gap-4">
            <h4 className="text-2xl text-[#111111] font-medium font-pepi">
              Student’s Enrollment
            </h4>
            <a
              href="javascript://"
              className="primary-button whitespace-nowrap custom-btn-bg w-full md:w-auto"
            >
              Upload Course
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
                    <th className="text-[#696E6A] text-sm font-medium border-b border-b-[#D6DCD8] py-2 pl-5 text-left">
                      Subject
                    </th>
                    <th className="text-[#696E6A] text-sm font-medium border-b border-b-[#D6DCD8] text-right py-2">
                      No of courses
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="py-2">
                      <div className="flex gap-2 items-center">
                        <span className="w-[12px] h-[12px] rounded-full bg-[#0F431F] block"></span>{" "}
                        <p className="text-sm text-[#111111]">Academics</p>
                      </div>
                    </td>
                    <td className="py-2 text-right">
                      {dashboardData?.academics}
                    </td>
                  </tr>
                  <tr>
                    <td className="py-2">
                      <div className="flex gap-2 items-center">
                        <span className="w-[12px] h-[12px] rounded-full bg-[#D3F98B] block"></span>{" "}
                        <p className="text-sm text-[#111111]">Finance</p>
                      </div>
                    </td>
                    <td className="py-2 text-right">
                      {dashboardData?.finance}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
        <div className="border border-[#D6DCD8] rounded-[10px] px-5 sm:px-6  py-8 flex-1">
          <h4 className="text-2xl text-[#111111] font-medium font-pepi mb-5">
            Student’s Enrollment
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
                <p className="text-sm text-white font-bold pl-8 whitespace-nowrap">
                  Academics ({parseInt(academicsWidth)}%) :-{" "}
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
                <p className="text-sm text-[#0F431F] font-bold pl-8 whitespace-nowrap">
                  Finance ({parseInt(financeWidth)}%) :-{" "}
                  {dashboardData?.studentsEnrollmentFinance}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* You might also like section start */}
      <div className="mt-12">
        <div className="flex space-x-3 mb-4">
          <div className="flex-1">
            <h4 className="text-[24px] font-medium font-pepi">
              Hot-Selling Courses
            </h4>
          </div>
          <div>
            <button
              className="text-base font-bold text-[#0F431F]"
              onClick={() => router.push("/instructor/courses")}
            >
              See all
            </button>
          </div>
        </div>
        <div className="pt-14">
          <MyCourseInstructor data={courseData} loading={loading} />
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
        <GoLive isOpen={ModGoLive} onClose={() => setModGoLive(false)} />
      )}
    </div>
  );
};

export default page;
