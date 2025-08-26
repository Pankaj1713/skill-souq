import React from "react";
import { cookies } from "next/headers";
import Image from "next/image";

import educatorThumbImg from "../../public/educator-thumb-img.png";
import Link from "next/link";
import Header from "@/components/header-footer/MainHeader";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const cookieStore: any = cookies();
  const token = cookieStore.get("token")?.value;

  return (
    <>
      <Header tokenValue={token} />
      <div className="mx-auto">
        <div
          defaultValue="Overview"
          className="border-t border-[#D6DCD8] grid grid-cols-1 lg:grid-cols-[18%_82%] mt-[72px]"
        >
          {/* Left Side links */}
          <div className="custom-vertical-tabs flex flex-col border-r border-[#D6DCD8] rounded-none pl-8">
            <div className="text-center border-b border-[#E5E5E5] p-4">
              <div>
                <div>
                  <Image
                    className="w-[80px] h-[80px] mx-auto object-cover rounded-full"
                    src={educatorThumbImg}
                    alt="Thumb Img"
                  />
                </div>
                <h4 className="text-18px text-[#111111] font-medium mt-2">
                  John Doe
                </h4>
                <p className="text-[13px] text-[#111111] mt-1">
                  johndoe123@gmail.com
                </p>
              </div>
              <div className="mt-4">
                <a
                  href="/profile"
                  className="border border-[#0F431F] p-[10px] text-[#0F431F] text-sm font-bold rounded-[5px] block w-full  hover:border-black hover:text-black transition-colors duration-300"
                >
                  Edit Profile
                </a>
              </div>
              <div className="w-full block lg:hidden mt-4">
                <button className="bg-[#0F431F] text-sm text-white p-[15px] w-full">
                  Logout
                </button>
              </div>
            </div>
            <div className="overflow-x-auto mt-4">
              <div className="flex flex-row lg:flex-col">
                <Link
                  href="/overview"
                  className="links-trigger-custom"
                  data-state="active"
                >
                  Overview
                </Link>

                <Link href="/my-courses" className="links-trigger-custom">
                  My Courses
                </Link>
                <Link href="/orders" className="links-trigger-custom">
                  Orders
                </Link>

                <Link href="/watched-history" className="links-trigger-custom">
                  Watched History
                </Link>

                <Link href="/buy-gift-card" className="links-trigger-custom">
                  Buy a Gift Card
                </Link>
                <Link href="/wallet" className="links-trigger-custom">
                  Wallet
                </Link>
                <Link href="/referral" className="links-trigger-custom">
                  Referral
                </Link>
                <Link href="/rewards" className="links-trigger-custom">
                  Rewards
                </Link>
                <Link
                  href="/downloaded-courses"
                  className="links-trigger-custom"
                >
                  Downloaded Courses
                </Link>
                <Link href="/help-support" className="links-trigger-custom">
                  Help & Support
                </Link>
              </div>
            </div>

            <div className="w-full hidden lg:block bottom-0">
              <button className="bg-[#0F431F] text-sm text-white p-[15px] w-full">
                Logout
              </button>
            </div>
          </div>
          {/* Right Side Content */}
          <div className="flex-1 py-6 px-4 md:px-6 lg:px-8 mb-20">
            {children}
          </div>
        </div>
      </div>
    </>
  );
}
