"use client";

import Image from "next/image";
import Link from "next/link";
import React, { useEffect, useRef, useState } from "react";
import useTranslation from "@/hooks/useTranslation";

import EducatorImage from "../../app/assets/images/Educator.svg";
import { followUser, getInstructorDeetails } from "@/api/user/ApiService";
import { Button } from "../ui/button";
import { toast } from "sonner";

const Educator = ({ data, setTotalsReviews, detail }: any) => {
    const { t } = useTranslation();

  const [followLoading, setFollowLoading] = useState(false);
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  // Close dropdown if clicked outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (ref.current && !ref.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);
  const [instuctorData, setInstuctorData] = useState<any>({});

  const instructorHandler = async () => {
    try {
      const response = await getInstructorDeetails(data?.instructor?._id);
      setInstuctorData(response.data.data);
      setTotalsReviews(response.data.data.totalReviews);
      setFollowLoading(false);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    instructorHandler();
  }, []);

  const handleFollow = async () => {
    const token = localStorage.getItem("auth-token");
    if (!token) {
      toast.error("Please login to follow this profile");
      return;
    }
    setFollowLoading(true);
    try {
      const response = await followUser(instuctorData?._id);

      if (!instuctorData?.isFollow) {
        toast.success("Followed successfully!");
      } else {
        toast.success("Unfollowed successfully!");
      }
      instructorHandler();
    } catch (error) {
      console.log(error);
      setFollowLoading(false);
    }
  };

  const getInitial = (name: string) => name?.charAt(0)?.toUpperCase() || "?";

  return (
    <section>
      <div className="flex flex-col md:flex-row gap-2 md:gap-8 md:items-center">
        <div className="flex flex-row gap-4 justify-start items-center">
          {data?.instructor?.image ? (
            <img
              className="w-[40px] h-[40px] md:w-[200px] md:h-[200px] object-cover rounded-[10px]"
              src={data?.instructor?.image}
              alt="Educator Img"
            />
          ) : (
            <div className="w-[60px] h-[60px] md:w-[200px] md:h-[200px] object-cover rounded-[10px] bg-primary text-white md:mx-auto flex items-center justify-center text-[40px] md:text-[100px] font-semibold">
              {getInitial(instuctorData?.name)}
            </div>
          )}
          <Link
            className={`block md:hidden text-sm font-semibold text-secondary ${
              detail ? "" : "underline"
            }`}
            href={`/instructor/profile/${instuctorData?._id}`}
          >
            {instuctorData?.name}
            {/* <span className="font-normal">Founder of zerotomastery.io</span> */}
          </Link>
        </div>
        <div className="flex-1">
          <div className="flex justify-between items-center">
            <Link
              className={`text-sm font-semibold text-secondary hidden md:block ${
                detail ? "" : "underline"
              }`}
              href={`/instructor/profile/${instuctorData?._id}`}
            >
              {instuctorData?.name}
              {/* <span className="font-normal">Founder of zerotomastery.io</span> */}
            </Link>
            {detail && (
              <div className="relative" ref={ref}>
                {/* SVG button */}
                {/* <div
                  className="flex items-center gap-2 cursor-pointer"
                  onClick={() => setOpen((prev) => !prev)}
                >
                  <svg
                    width="25"
                    height="25"
                    viewBox="0 0 25 25"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M12.4998 3.125C11.354 3.125 10.4165 4.0625 10.4165 5.20833C10.4165 6.35417 11.354 7.29167 12.4998 7.29167C13.6457 7.29167 14.5832 6.35417 14.5832 5.20833C14.5832 4.0625 13.6457 3.125 12.4998 3.125ZM12.4998 17.7083C11.354 17.7083 10.4165 18.6458 10.4165 19.7917C10.4165 20.9375 11.354 21.875 12.4998 21.875C13.6457 21.875 14.5832 20.9375 14.5832 19.7917C14.5832 18.6458 13.6457 17.7083 12.4998 17.7083ZM12.4998 10.4167C11.354 10.4167 10.4165 11.3542 10.4165 12.5C10.4165 13.6458 11.354 14.5833 12.4998 14.5833C13.6457 14.5833 14.5832 13.6458 14.5832 12.5C14.5832 11.3542 13.6457 10.4167 12.4998 10.4167Z"
                      fill="black"
                    />
                  </svg>
                </div> */}

                {/* Dropdown */}
                {open && (
                  <div className="absolute right-0 mt-2 w-48 bg-white border border-gray-300 rounded shadow-lg z-10">
                    <button
                      className="flex gap-2 items-center justify-start w-full text-start px-4 py-2 text-sm text-[#111111] hover:bg-gray-100"
                      onClick={() => alert("Report this profile clicked")}
                    >
                      <svg
                        width="19"
                        height="19"
                        viewBox="0 0 19 19"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          d="M9.80242 2.375C10.1022 2.375 10.3764 2.54442 10.5105 2.81263L11.0833 3.95833H15.8333C16.2706 3.95833 16.625 4.31278 16.625 4.75V13.4583C16.625 13.8956 16.2706 14.25 15.8333 14.25H10.7809C10.4811 14.25 10.207 14.0806 10.0729 13.8124L9.5 12.6667H3.95833V17.4167H2.375V2.375H9.80242ZM9.31309 3.95833H3.95833V11.0833H10.4786L11.2702 12.6667H15.0417V5.54167H10.1048L9.31309 3.95833Z"
                          fill="#111111"
                        />
                      </svg>
                      <span> {t('UPDATE.COURSE_DETAILS_EDUCATOR.REPORT_THIS_PROFILE')}</span>
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
          {instuctorData?.bio && (
            <p className="text-sm text-black mt-2">{instuctorData?.bio}</p>
          )}
          <div className="border-b border-[#e5e5e5] mt-4"></div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4 text-sm text-paragraph">
            {/* <div>
              Company
              <br />
              {instuctorData?.company ? instuctorData?.company : "-"}
            </div> */}
            <div>
              {t('UPDATE.COURSE_DETAILS_EDUCATOR.NO_OF_COURSES')}
              <br />
              {instuctorData?.totalCourses ? instuctorData?.totalCourses : "0"}
            </div>
            <div>
              {t('UPDATE.COURSE_DETAILS_EDUCATOR.NO_OF_LEARNERS')}
              <br />
              {instuctorData?.learners ? instuctorData?.learners : "0"}
            </div>
            <div>
              {t('UPDATE.COURSE_DETAILS_EDUCATOR.REVIEWED_BY')}
              <br />
              {instuctorData?.totalReviews ? instuctorData?.totalReviews : "0"}
            </div>
          </div>
          {detail && (
            <div className="mt-4 flex justify-between items-center px-4 md:px-6 lg:px-12 py-8  border border-gray-200 rounded-lg">
              <div className="">
                <h3 className="text-2xl text-[#111111] font-semibold">
                  {instuctorData?.followers}
                </h3>
                <p className="text-[#696E6A]">Followers</p>
              </div>
              <Button
                variant="primary"
                className="px-8 md:px-12 lg:px-16 py-6"
                onClick={handleFollow}
              >
                {followLoading
                  ? t('UPDATE.COURSE_DETAILS_EDUCATOR.LOADING')
                  : instuctorData?.isFollow
                  ? t('UPDATE.COURSE_DETAILS_EDUCATOR.FOLLOWING')
                  : t('UPDATE.COURSE_DETAILS_EDUCATOR.FOLLOW')}
              </Button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default Educator;
