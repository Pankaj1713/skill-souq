import React from 'react'

import Image from 'next/image';
import viewEyeIcon from "../../../public/view-eye-green-icon.svg";
import Link from 'next/link';

function MyComponent() {
  <><Image src={viewEyeIcon} alt="View Eye Icon" /></>
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <div className="mt-[72px] border-t border-[#D6DCD8]">
        <div className="container mx-auto px-4 md:px-6 xl:px-0">
          <div className="flex flex-col xl:flex-row gap-5 items-center justify-between py-8">
            <h3 className="text-[36px] text-[#111111] font-medium max-w-full xl:max-w-[400px] font-pepi leading-tight">Artificial Intelligence In Project Management</h3>
            <div className="flex flex-col sm:flex-row gap-2 w-full sm:w-auto">
              <div className="flex items-center justify-between mr-4">
                <span className="text-base text-[#0F431F] font-semibold flex items-center gap-2 border border-[#0F431F] rounded p-1 min-w-[67px] h-30px">
                  <i><Image src={viewEyeIcon} alt="View Eye Icon" /></i><span>100</span>
                </span>
              </div>
              <a className="primary-button w-full sm:w-auto" href="">Mark as Inactive</a>
              <a className="outline-secondary-button w-full sm:w-auto" href="">Preview Listing</a>
              <a className="outline-secondary-button alert-btn w-full sm:w-auto" href="">Delete Course</a>
            </div>
          </div>
        </div>
        <div className="container mx-auto">
          <div defaultValue="Overview" className="grid grid-cols-1 lg:grid-cols-[18%_82%]" >
            {/* Left Side links */}
            <div className="custom-vertical-tabs flex flex-col rounded-none border-r border-r-[#D6DCD8] mb-4 lg:mb-0">

              <div className="overflow-x-auto">
                <div className="flex flex-row lg:flex-col">
                  <Link href='/course-details'
                    className="links-trigger-custom" data-state="active">
                    Course Details
                  </Link>

                  <Link href='/course-outline'
                    className="links-trigger-custom">
                    Course Outline
                  </Link>

                  <Link href='/requirements'
                    className="links-trigger-custom">
                    Requirements
                  </Link>


                  <Link href='/price'
                    className="links-trigger-custom">
                    Price
                  </Link>

                  <Link href='/reviews'
                    className="links-trigger-custom">
                    Reviews
                  </Link>

                  <Link href='/earning'
                    className="links-trigger-custom">
                    Earning
                  </Link>



                </div>
              </div>
            </div>

            {/* Right Side Content */}
            <div className="flex-1 px-4 md:px-6 xl:pl-8 xl:pr-0 mb-20">
              {children}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
