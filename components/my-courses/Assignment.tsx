"use client";
import React from "react";
import { useRouter } from "next/navigation";
import useTranslation from "@/hooks/useTranslation";

import { toast } from "sonner";

const Assignment = ({ data, allVideosWithSection }: any) => {
  const { t } = useTranslation();

  const router = useRouter();

  const allTrue = allVideosWithSection.every((item: any) => item.isCompleted);

  console.log(data, "data");

  return (
    <div>
      <div className="hidden sm:flex flex-col sm:flex-row justify-between mt-8 mb-4 gap-4">
        <div className="flex gap-2 text-sm text-[#696E6A]">
          <div className="text-[#0F431F] underline">{data?.title}</div> &gt;{" "}
          <div className="text-[#0F431F] underline">{t('UPDATE.MY_COURSES_ASSIGNMENT_PAGE.ASSIGNMENT')}</div>{" "}
        </div>
      </div>
      <h4 className="text-lg text-[#111111] font-semibold">{data?.title}</h4>

      <div className="flex flex-col sm:flex-row gap-6 mt-6">
        <div className="bg-[#ECF0ED] p-5 flex-1 rounded-[12px] ">
          <h6 className="text-lg text-[#111111] font-semibold border-b border-b-[#C6CAC7] pb-4">
            {t('UPDATE.MY_COURSES_ASSIGNMENT_PAGE.ASSIGNMENT_DETAILS')}
          </h6>

          {/* <div className="space-y-2 mt-4">
            <p className="text-base text-[#111111] font-semibold">Due</p>
            <p className="text-sm text-[#696E6A]">May 10, 11:59AM IST</p>
          </div> */}

          <div className="space-y-2 mt-4">
            <p className="text-base text-[#111111] font-semibold">{t('UPDATE.MY_COURSES_ASSIGNMENT_PAGE.ATTEMPTS')}</p>
            <p className="text-sm text-[#696E6A]">
              {/* 2 left (3 attempts every 8 hours) */}
              {data?.attempts}
            </p>
          </div>
          <div className="mt-12">
            <div
              className="primary-button w-full cursor-pointer"
              onClick={() => {
                if(data?.percentage >= 95) {
                  router.push(`/certificate/${data?._id}`);
                }
                else if (allTrue) {
                  router.push(`/my-course/assignment/${data?._id}`);
                } else {
                  toast.error(
                    t('UPDATE.MY_COURSES_ASSIGNMENT_PAGE.COMPLETE_ALL_VEDIOS')
                  );
                }
              }}
            >
              { data?.percentage >= 95 ? "View Certificate" : data?.attempts === 0 ? t('UPDATE.MY_COURSES_ASSIGNMENT_PAGE.GET_STARTED') : t('UPDATE.MY_COURSES_ASSIGNMENT_PAGE.RETRY')}
            </div>
          </div>
        </div>
        {data?.attempts > 0 && (
          <div className="border border-[#D6DCD8] p-5 flex-1 rounded-[12px] ">
            <div className="border-b border-b-[#C6CAC7] pb-3">
              <h6 className="text-lg text-[#111111] font-semibold">
                {t('UPDATE.MY_COURSES_ASSIGNMENT_PAGE.YOUR_GRADES')}
              </h6>
              <p className="text-sm text-[#696E6A] mt-2">
                  {t('UPDATE.MY_COURSES_ASSIGNMENT_PAGE.KEEP_YOUR_HIGHEST')}
              </p>
            </div>
            <div className="space-y-2 mt-4">
              <p className="text-[60px] text-[#111111] font-semibold">
                {data?.obtainedMarks}
                <span className="text-[40px]">/{data?.totalMarks}</span>
              </p>
              <p className="text-base text-[#0F431F] font-semibold">
                {t('UPDATE.MY_COURSES_ASSIGNMENT_PAGE.KEEP_IT_UP')}
              </p>
            </div>
          </div>
        )}
      </div>
      {/* <div className="flex justify-between mt-4">
        <div>
          <div className="flex gap-6 items-center">
            <div>
              <a className="flex gap-2 items-center" href="javascript://">
                <span>
                  <Image src={likeIcon} alt="Like Icon" />
                </span>
                <span className="text-[#111111] text-sm hidden sm:block transition-colors duration-300 hover:text-[#0F431F]">
                  Like
                </span>
              </a>
            </div>
            <div>
              <a className="flex gap-2 items-center" href="javascript://">
                <span>
                  <Image src={shareIcon} alt="Share Icon" />
                </span>
                <span className="text-[#111111] text-sm hidden sm:block transition-colors duration-300 hover:text-[#0F431F]">
                  Share
                </span>
              </a>
            </div>
          </div>
        </div>
        <div>
          <div>
            <a href="javascript://" className="flex items-center gap-2">
              <svg
                width="15"
                height="16"
                viewBox="0 0 15 16"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M7.42742 0C7.72722 0 8.00138 0.169417 8.13548 0.437625L8.70833 1.58333H13.4583C13.8956 1.58333 14.25 1.93778 14.25 2.375V11.0833C14.25 11.5206 13.8956 11.875 13.4583 11.875H8.40592C8.10611 11.875 7.83196 11.7056 7.69785 11.4374L7.125 10.2917H1.58333V15.0417H0V0H7.42742ZM6.93809 1.58333H1.58333V8.70833H8.10358L8.89525 10.2917H12.6667V3.16667H7.72975L6.93809 1.58333Z"
                  fill="#111111"
                />
              </svg>
              <span className="text-sm hidden sm:block text-[#111111] underline transition-colors duration-300 hover:text-[#0F431F]">
                Report an issue
              </span>
            </a>
          </div>
        </div>
      </div> */}
    </div>
  );
};

export default Assignment;
