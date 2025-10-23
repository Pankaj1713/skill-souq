"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import useTranslation from "@/hooks/useTranslation";

import ovHero from "../../../public/ov-hero-img.png";
import bell from "../../../public/bell-img.svg";
import TotalFollowing from "@/components/modal/TotalFollowing";
import BackButtton from "@/components/auth/BackButtton";
import {
  getDashboardDetailsApi,
  getFollowingListApi,
} from "@/api/user/ApiService";
import { useRouter } from "next/navigation";

const overview = () => {
  const { t } = useTranslation();
  const router = useRouter();

  const [FollowingTotal, setFollowingTotal] = useState(false);
  const [dashboardData, setDashboardData] = useState<any>({});
  const [followingData, setFollowingData] = useState<any>({
    data: [],
    totalRecords: 0,
  });
  const [isLoading, setIsLoading] = useState(true);

  const getDashboardDetails = async () => {
    try {
      setIsLoading(true);
      const [dashboardRes, followingRes] = await Promise.all([
        getDashboardDetailsApi(),
        getFollowingListApi(),
      ]);

      setDashboardData(dashboardRes.data.data);
      setFollowingData({
        data: followingRes.data.data || [],
        totalRecords: followingRes.data.totalRecords || 0,
      });
    } catch (error) {
      console.error("Error fetching data:", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    getDashboardDetails();
  }, []);

  return (
    <div>
      <h2 className="hidden sm:block capitalize text-2xl text-[#111111]	font-medium font-pep mb-6 mt-4">
        {t("UPDATE.PAGE_AFTER_LOGIN.OVERVIEW")}
      </h2>
      <BackButtton title="Overview" />
      {/* Choose From A Variety Of Courses section start */}
      <div className="bg-[#F7F6F4] rounded-[10px] flex lg:flex-row overflow-hidden flex-col-reverse">
        <div className="p-5 sm:p-8 flex-1">
          <h5 className="text-lg text-[#111111] font-medium">
            {t("UPDATE.PAGE_AFTER_LOGIN.CHOOSE_FROM_A")}
          </h5>
          <p className="text-sm text-[#696E6A] mt-2">
            {t("UPDATE.PAGE_AFTER_LOGIN.STARTING")}
          </p>
          <div className="mt-4">
            <button
              className="primary-button w-full md:w-auto"
              onClick={() => router.push("/courses")}
            >
              {t("UPDATE.PAGE_AFTER_LOGIN.EXPLORE_COURSES")}
            </button>
          </div>
        </div>
        <div>
          <Image
            className="w-full lg:w-auto lg:h-[213px] object-cover"
            src={ovHero}
            alt="OV Hero Img"
          />
        </div>
      </div>
      {/* Choose From A Variety Of Courses section end */}

      {/* Track And Grow Your Achievements section start */}

      <div className="flex flex-col sm:flex-row gap-3 mt-5">
        <div className="flex-1  border border-[#D6DCD8] rounded-[10px] p-5">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
            <div className="flex flex-col sm:flex-row items-center gap-8 pl-0 lg:pl-6">
              <div>
                {" "}
                <Image className="" src={bell} alt="Bell Img" />
              </div>
              <div className="max-w-[322px]">
                <h4 className="text-[18px] text-[#111111] font-medium mb-4">
                  {t("UPDATE.PAGE_AFTER_LOGIN.TRACK_AND_GROW")}
                </h4>
                <p className="text-sm text-[#111111] font-medium mb-1">
                  {t("UPDATE.PAGE_AFTER_LOGIN.SET_A_STUDY_REMINDER")}
                </p>
                <p className="text-sm text-[#696E6A]">
                  {t("UPDATE.PAGE_AFTER_LOGIN.WE_WILL_HELP_YOU")}
                </p>
              </div>
            </div>
            <div className="space-y-1 w-full lg:w-auto">
              <span className="text-sm text-[#696E6A] bg-[#F7F6F4] py-[13px] px-[32px] rounded-[5px] block text-center">
                {t("UPDATE.PAGE_AFTER_LOGIN.LEARN_7_DAYS")}
              </span>
              <span className="text-sm text-[#696E6A] bg-[#F7F6F4] py-[13px] px-[32px] rounded-[5px] block text-center">
                {t("UPDATE.PAGE_AFTER_LOGIN.LEARN_5_DAYS")}
              </span>
              <span className="text-sm text-[#696E6A] bg-[#F7F6F4] py-[13px] px-[32px] rounded-[5px] block text-center">
                {t("UPDATE.PAGE_AFTER_LOGIN.LEARN_1_DAY")}
              </span>
            </div>
          </div>
        </div>
        <div className="border border-[#D6DCD8] rounded-[10px] flex items-center justify-center cursor-pointer hover:border-black transition-colors duration-300">
          <div
            className="text-center p-5"
            onClick={() => setFollowingTotal(true)}
          >
            <h5 className="text-[24px] text-[#111111] font-semibold">
              {followingData.totalRecords}
            </h5>
            <p className="text-[#696E6A] text-sm">
              {t("UPDATE.PAGE_AFTER_LOGIN.TOTAL_FOLLOWING")}
            </p>
          </div>
        </div>
      </div>

      {/* Track And Grow Your Achievements section end */}

      {/* Learning Statistics section start */}
      <div className="mt-7">
        <h4 className="text-[18px] text-[#111111] font-medium">
          {t("UPDATE.PAGE_AFTER_LOGIN.LEARNING_STATISTICS")}
        </h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mt-3">
          <div className="border border-[#D6DCD8] rounded-[10px] px-5 sm:px-6  py-8">
            <h4 className="text-[18px] text-[#111111] font-medium ">
              {t("UPDATE.PAGE_AFTER_LOGIN.COURSES_PROGRESS")}
            </h4>
            <div className="space-y-5 mt-6">
              {dashboardData?.categoryWiseCompletion?.length > 0 ? (
                dashboardData.categoryWiseCompletion.map(
                  (category: any, index: number) => {
                    const percentage = parseFloat(category.percentage || 0);
                    const isHighProgress = percentage >= 70;
                    return (
                      <div
                        key={index}
                        className="w-full bg-[#F3F6F4] rounded-[8px] h-[70px] mb-2"
                      >
                        <div
                          className={`${
                            isHighProgress ? "bg-[#D3F98B]" : "bg-[#0F431F]"
                          } h-[70px] rounded-[8px] flex items-center`}
                          style={{ width: `${percentage}%` }}
                        >
                          <p
                            className={`text-sm ${
                              isHighProgress ? "text-[#0F431F]" : "text-white"
                            } font-bold ps-8`}
                          >
                            {category.category} {percentage}%
                          </p>
                        </div>
                      </div>
                    );
                  }
                )
              ) : (
                <p className="text-sm text-[#696E6A]">
                  {t("UPDATE.PAGE_AFTER_LOGIN.NO_COURSE")}
                </p>
              )}
            </div>
          </div>
          <div className="border border-[#D6DCD8] rounded-[10px] px-5 sm:px-6 py-8">
            <h4 className="text-[18px] text-[#111111] font-medium ">
              {t("UPDATE.PAGE_AFTER_LOGIN.LEARNING_PROGRESS")}
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 mt-6">
              <div className="pe-0 xl:pe-8">
                <h6 className="text-[#696E6A] text-sm">
                  {t("UPDATE.PAGE_AFTER_LOGIN.TOTAL_LEARNING")}
                </h6>
                <p className="text-sm text-black mt-1">
                  {Math.round((dashboardData?.totalLearningTime || 0) / 60)}{" "}
                  Mins
                </p>
                <div className="w-full bg-[#F7F6F4] rounded-full h-1 mt-4">
                  <div
                    className="bg-[#5AC485] h-1 rounded-full"
                    style={{ width: `${dashboardData?.timePercentage || 0}%` }}
                  ></div>
                </div>
              </div>

              <div className="pe-0 xl:pe-8">
                <h6 className="text-[#696E6A] text-sm">
                  {t("UPDATE.PAGE_AFTER_LOGIN.COURSES_COMPLETED")}
                </h6>
                <p className="text-sm text-black mt-1">
                  {dashboardData?.coursesCompleted || 0}
                </p>
                <div className="w-full bg-[#F7F6F4] rounded-full h-1 mt-4">
                  <div
                    className="bg-[#5AC485] h-1 rounded-full"
                    style={{
                      width: `${
                        dashboardData?.overallCompletionPercentage || 0
                      }%`,
                    }}
                  ></div>
                </div>
              </div>

              <div className="pe-0 xl:pe-8">
                <h6 className="text-[#696E6A] text-sm">
                  {t("UPDATE.PAGE_AFTER_LOGIN.COURSE_COMPLETION")}
                </h6>
                <p className="text-sm text-black mt-1">
                  {dashboardData?.overallCompletionPercentage || 0} %
                </p>
                <div className="w-full bg-[#F7F6F4] rounded-full h-1 mt-4">
                  <div
                    className="bg-[#5AC485] h-1 rounded-full"
                    style={{
                      width: `${
                        dashboardData?.overallCompletionPercentage || 0
                      }%`,
                    }}
                  ></div>
                </div>
              </div>

              <div className="pe-0 xl:pe-8">
                <h6 className="text-[#696E6A] text-sm">
                  {t("UPDATE.PAGE_AFTER_LOGIN.COURSE_IN_PROGRESS")}
                </h6>
                <p className="text-sm text-black mt-1">
                  {dashboardData?.overallInProgressPercentage || 0} %
                </p>
                <div className="w-full bg-[#F7F6F4] rounded-full h-1 mt-4">
                  <div
                    className="bg-[#5AC485] h-1 rounded-full"
                    style={{
                      width: `${
                        dashboardData?.overallInProgressPercentage || 0
                      }%`,
                    }}
                  ></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Learning Statistics section end */}
      {FollowingTotal && (
        <TotalFollowing
          isOpen={FollowingTotal}
          onClose={() => setFollowingTotal(false)}
          onFollowUpdate={getDashboardDetails}
          followingData={followingData}
        />
      )}
    </div>
  );
};

export default overview;
