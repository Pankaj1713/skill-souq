"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

import { Button } from "../ui/button";
import logo from "@/app/assets/images/home/BZYBE.svg";

const Navbar = () => {
  const [fullName, setFullName] = useState("");
  const [image, setImage] = useState("");
  const [emailAddress, setEmailAddress] = useState("");
  const [localIsLoggedIn, setLocalIsLoggedIn] = useState(false);

  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isSidebarOpen, setSidebarOpen] = useState(false);

  const toggleSidebar = () => {
    setSidebarOpen(!isSidebarOpen);
  };

  useEffect(() => {
    if (isSidebarOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [isSidebarOpen]);

  return (
    <>
      <nav className="custom_Container flex justify-between items-center p-4 bg-white shadow fixed top-0 left-0 right-0 z-50">
        <div className="flex justify-between items-center gap-12">
          <Link href="/">
            <img
              src={logo.src}
              alt="Logo"
              className="lg:w-[140px] md:w-[120px] w-[110px]"
            />
          </Link>
        </div>
        <div className="hidden md:flex items-center space-x-8">
          <Link
            href="/job-service"
            className="text-textGray font-bold flex justify-center items-center gap-2"
          >
            Search
          </Link>
          <Link
            href={localIsLoggedIn ? "/message" : "/login"}
            className="text-textGray font-bold flex justify-center items-center gap-2"
          >
             Message
          </Link>
          <Link
            href={localIsLoggedIn ? "/notification" : "/login"}
            className="text-textGray font-bold flex justify-center items-center gap-2"
          >
            Notification
          </Link>
          <Link
            href={localIsLoggedIn ? "/favorites" : "/login"}
            className="text-textGray font-bold flex justify-center items-center gap-2"
          >
            Favorite
          </Link>
        </div>
        {!localIsLoggedIn && (
          <Button
            className="hidden md:flex font-bold cursor-pointer text-white"
          >
            Register/Login
          </Button>
        )}
      </nav>
    </>
  );
};

export default Navbar;
