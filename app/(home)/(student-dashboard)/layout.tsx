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
        <div className="container mx-auto">
          <div defaultValue="Overview" className="grid grid-cols-1 lg:grid-cols-[18%_82%]" >
            {/* Left Side links */}
            <div className="custom-vertical-tabs flex flex-col rounded-none border-r border-r-[#D6DCD8] mb-4 lg:mb-0">
              <div className="overflow-x-auto mt-8">
                <div className="flex flex-row lg:flex-col">
                  <Link href='/podcast-details-mgmt'
                    className="links-trigger-custom" data-state="active">
                    <p className="max-w-[190px] whitespace-nowrap lg:whitespace-normal">Video: Introduction to TCP/IP</p>
                    <p className="text-sm text-[#696E6A] font-[400] mt-1">5 mins</p>
                  </Link> 
                  <Link href='/graded-assignment'
                    className="links-trigger-custom">
                   <p className="max-w-[190px] whitespace-nowrap lg:whitespace-normal">Graded Assignment: My PC's Internet & Gateway</p>  
                    <p className="text-sm text-[#696E6A] font-[400] mt-1">30 mins</p>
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
