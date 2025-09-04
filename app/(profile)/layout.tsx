import React from "react";
import { cookies } from "next/headers";
import Link from "next/link";
import { usePathname } from "next/navigation";

import Header from "@/components/header-footer/MainHeader";
import ProfileCard from "@/components/auth/ProfileCard";
import Logout from "@/components/auth/Logout";
import ProfileSidebar from "@/components/auth/ProfileSidebar";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const cookieStore: any = cookies();
  const token = cookieStore.get("token")?.value;

  return (
    <>
      <Header tokenValue={token} />
      <div className="mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-[18%_82%] mt-[72px] border-t border-[#D6DCD8]">
          {/* Sidebar fixed/sticky */}
          <div className="sidebar-mob-design custom-vertical-tabs hidden lg:flex flex-col border-r border-[#D6DCD8] pl-0 md:pl-8 sticky top-[72px] h-[calc(100vh-72px)]">
            <ProfileCard />

            <ProfileSidebar />

            {/* Logout stays at bottom */}
            <div className="mt-auto">
              <Logout />
            </div>
          </div>

          {/* Children content scrollable */}
          <div className="flex-1 py-6 px-4 md:px-6 lg:px-8 overflow-y-auto min-h-screen">
            {children}
          </div>
        </div>
      </div>
    </>
  );
}
