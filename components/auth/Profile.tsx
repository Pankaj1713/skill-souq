"use client";

import React, { useEffect, useState } from "react";
import ProfileCard from "./ProfileCard";
import ProfileSidebar from "./ProfileSidebar";
import Logout from "./Logout";
import { useAppDispatch, useAppSelector } from "@/store/store";
import { setSidebarOpen } from "@/store/slice/authSlice";

const Profile = ({ children }: any) => {
  const dispatch = useAppDispatch();
  const { isSidebarOpen } = useAppSelector((state) => state.auth);

  useEffect(() => {
    if (window.innerWidth < 1024) {
      dispatch(setSidebarOpen(true));
    } else {
      dispatch(setSidebarOpen(false));
    }
  }, []);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[18%_82%] mt-[72px] border-t border-[#D6DCD8]">
      {/* Sidebar */}
      <div
        className={`sidebar-mob-design custom-vertical-tabs ${
          isSidebarOpen ? "block" : "hidden"
        } lg:flex flex-col border-r border-[#D6DCD8] pl-0 md:pl-8 sticky top-[72px] h-[calc(100vh-72px)]`}
      >
        <ProfileCard />
        <ProfileSidebar />
        <div className="mt-auto">
          <Logout />
        </div>
      </div>

      {/* Content */}
      <div
        className={`${
          isSidebarOpen ? "hidden" : "block"
        } lg:block flex-1 py-6 px-4 md:px-6 lg:px-8 overflow-y-auto min-h-screen`}
      >
        {children}
      </div>
    </div>
  );
};

export default Profile;
