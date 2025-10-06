"use client";

import { useEffect, useState, useRef } from "react";
import Link from "next/link";
import { useParams, usePathname, useRouter } from "next/navigation";
import { FiSearch } from "react-icons/fi";
import Image from "next/image"; 
import deleteIcon from "../../public/delete-icon.svg"
function MyComponent() {
  <><Image src={deleteIcon} alt="deleteIcon Icon" /></>
}
import {
  Chat,
  ChatBlack,
  Language,
  LanguageWhite,
  Notification,
  NotificationBlack,
  Wallet,
  WalletBlack,
} from "../../app/assets/svg";
import { Cart } from "../../app/assets/svg";
import { CartWhite } from "../../app/assets/svg";
import { Button } from "../ui/button";
import { useAppSelector } from "@/store/store";
import LanguageSelectorModal from "./languageSelector";
import { useLocalGetItem } from "@/lib/localStorage";
import socketServices from "@/lib/services/SocketServices";

const Header = ({ tokenValue }: { tokenValue: string }) => {
  const pathname = usePathname();
  const param = useParams();
  const router = useRouter();
  const getItem = useLocalGetItem();
  const [token, setToken] = useState(tokenValue);
  const [isDark, setIsDark] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [fullName, setFullName] = useState("");
  const [image, setImage] = useState("");
  const [isSidebarOpen, setSidebarOpen] = useState(false);
  const [langMenuOpen, setLangMenuOpen] = useState(false);
  const [hover, setHover] = useState(false);
  const [hoverLanguage, setHoverLanguage] = useState(false);
  const [hoverChat, setHoverChat] = useState(false);
  const [hoverNotification, setHoverNotification] = useState(false);
  const [hoverWallet, setHoverWallet] = useState(false);
  const [socketConnected, setSocketConnected] = useState(false);
  const [localIsLoggedIn, setLocalIsLoggedIn] = useState(false);
  
  // Notification flyover state and refs
  const [isFlyoverOpen, setIsFlyoverOpen] = useState(false);
  const flyoverRef = useRef(null);
  const notificationIconRef = useRef(null);

  const { isLoggedInValue, profileUpdate } = useAppSelector(
    (state) => state.auth
  );

  useEffect(() => {
    if (tokenValue) {
      setToken(tokenValue);
    } else {
      const token: any = localStorage.getItem("auth-token");
      setToken(token);
    }
  }, [isLoggedInValue]);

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

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (localStorage.getItem("theme") === "dark") {
      document.documentElement.classList.add("dark");
      setIsDark(true);
    }
  }, []);

  // Handle click outside for notification flyover
  useEffect(() => {
    if (!isFlyoverOpen) return;
    
    function handleClickOutside(event) {
      if (
        flyoverRef.current &&
        !flyoverRef.current.contains(event.target) &&
        notificationIconRef.current &&
        !notificationIconRef.current.contains(event.target)
      ) {
        setIsFlyoverOpen(false);
      }
    }
    
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isFlyoverOpen]);

  const toggleDarkMode = () => {
    const html = document.documentElement;
    if (html.classList.contains("dark")) {
      html.classList.remove("dark");
      localStorage.setItem("theme", "light");
      setIsDark(false);
    } else {
      html.classList.add("dark");
      localStorage.setItem("theme", "dark");
      setIsDark(true);
    }
  };

  useEffect(() => {
    const loggedIn: any = getItem("loggedIn") || false;
    if (loggedIn || isLoggedInValue || profileUpdate) {
      const userDetails = (getItem("userDetails") as {
        name: string;
        email: string;
        image: string;
      }) || { name: "", email: "", image: "" };

      setImage(userDetails?.image);
      setFullName(userDetails.name);
      setLocalIsLoggedIn(loggedIn);
    }
  }, [isLoggedInValue, profileUpdate]);

  const getInitial = (name: string) => name?.charAt(0)?.toUpperCase() || "?";

  const handleLinkClick = () => {
    if (isSidebarOpen) {
      toggleSidebar();
    }
  };

  const toggleSidebar = () => {
    setSidebarOpen(!isSidebarOpen);
  };

  useEffect(() => {
    if (localIsLoggedIn) {
      const token = localStorage.getItem("auth-token");
      socketServices.initializeSocket(
        JSON.parse(token || "")
      );
  
      return () => {
        socketServices.disconnect();
      };
    }
  }, [localIsLoggedIn]);

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50  py-4 transition-all duration-300 text-gray-800 dark:text-white ${
        isScrolled
          ? token && pathname === "/"
            ? "bg-primary dark:bg-gray-900/80 backdrop-blur-md"
            : "bg-primary"
          : "bg-transparent"
      }`}
    >
      {!token || pathname !== "/" ? (
        <div className="container mx-auto px-3 md:px-6 xl:px-0">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-8">
              <Link
                href="/"
                className="flex items-center gap-1 text-xl font-medium font-circular"
              >
                {" "}
                <Image
                  src={isScrolled ? "/logo-white.svg" : "/logo.svg"}
                  alt="Logo"
                  width={24}
                  height={24}
                />
                <span
                  className={`font-circular font-bold text-2xl ${
                    isScrolled ? "text-white" : "text-black"
                  }`}
                >
                  SkillSouq
                </span>
              </Link>

              <div
                className={`relative hidden md:block rounded-sm ${
                  isScrolled ? "bg-[#0C3B1B]" : "bg-primary/10"
                }`}
              >
                <input
                  type="text"
                  placeholder="What do you want to learn?"
                  className={`font-semibold ps-10 pr-4 py-4 bg-transparent dark:bg-gray-800 rounded-full outline-none w-80 text-sm dark:text-white dark:placeholder:text-gray-400 ${
                    isScrolled
                      ? "text-white placeholder:text-white"
                      : "placeholder:text-primary text-primary"
                  }`}
                />
                <FiSearch
                  className={`font-semibold absolute start-3 top-5 dark:text-gray-400 ${
                    isScrolled ? "text-white" : "text-primary"
                  }`}
                />
              </div>
            </div>

            <div className="hidden md:flex items-center gap-6">
              <nav className="flex items-center gap-6 font-medium text-white">
                <Link
                  href="/podcasts"
                  className={`
                    ${
                      pathname === "/podcasts"
                        ? isScrolled
                          ? "text-white bg-[#0C3B1B]"
                          : "text-primary bg-primary/10"
                        : isScrolled
                        ? "hover:text-white hover:bg-secondary hover:rounded-sm"
                        : "text-gray-700 hover:text-white hover:bg-primary hover:rounded-sm"
                    }`}
                >
                  Podcasts
                </Link>

                <Link
                  href="/courses"
                  className={`flex items-center gap-1 px-3 py-3 rounded-sm transition-all duration-200
                    ${
                      pathname === "/courses" || param?.slug
                        ? isScrolled
                          ? "text-white bg-[#0C3B1B]"
                          : "text-primary bg-primary/10"
                        : isScrolled
                        ? "hover:text-white hover:bg-secondary hover:rounded-sm"
                        : "text-gray-700 hover:text-white hover:bg-primary hover:rounded-sm"
                    }`}
                >
                  Courses
                </Link>

                <Link
                  href="/pricing"
                  className={`flex items-center gap-1 px-3 py-3 rounded-sm transition-all duration-200
                    ${
                      pathname === "/pricing"
                        ? isScrolled
                          ? "text-white bg-[#0C3B1B]"
                          : "text-primary bg-primary/10"
                        : isScrolled
                        ? "hover:text-white hover:bg-secondary hover:rounded-sm"
                        : "text-gray-700 hover:text-white hover:bg-primary hover:rounded-sm"
                    }`}
                >
                  Pricing
                </Link>

                {token && (
                  <Link
                    href="/instructor/dashboard"
                    className={`flex items-center gap-1 px-3 py-3 rounded-sm transition-all duration-200
                  hover:text-white hover:bg-primary hover:rounded-sm ${
                    isScrolled ? "" : "text-gray-700"
                  }`}
                  >
                    Switch to Instructor
                  </Link>
                )}

                {token && (
                  <Link
                    href="/cart"
                    className={`flex items-center gap-1 px-3 py-3 rounded-sm transition-all duration-200
                      ${
                        pathname === "/cart"
                          ? isScrolled
                            ? "text-white bg-[#0C3B1B]"
                            : "text-primary bg-primary/10"
                          : isScrolled
                          ? "hover:text-white hover:bg-secondary hover:rounded-sm"
                          : "text-gray-700 hover:text-white hover:bg-primary hover:rounded-sm"
                      }`}
                    onMouseEnter={() => setHoverNotification(true)}
                    onMouseLeave={() => setHoverNotification(false)}
                  >
                    {hoverNotification || isScrolled ? Notification : NotificationBlack}
                  </Link>
                )}

                {token && (
                  <Link
                    href="/chat"
                    className={`flex items-center gap-1 px-3 py-3 rounded-sm transition-all duration-200
                      ${
                        pathname === "/chat"
                          ? isScrolled
                            ? "text-white bg-[#0C3B1B]"
                            : "text-primary bg-primary/10"
                          : isScrolled
                          ? "hover:text-white hover:bg-secondary hover:rounded-sm"
                          : "text-gray-700 hover:text-white hover:bg-primary hover:rounded-sm"
                      }`}
                    onMouseEnter={() => setHoverChat(true)}
                    onMouseLeave={() => setHoverChat(false)}
                  >
                    {hoverChat || isScrolled ? Chat : ChatBlack}
                  </Link>
                )}

                {token && (
                  <div
                  className={`flex items-center gap-1 px-3 py-3 rounded-sm transition-all duration-200 cursor-pointer
                    ${
                      langMenuOpen
                        ? isScrolled
                          ? "text-white bg-[#0C3B1B]"
                          : "text-primary bg-primary/10"
                        : isScrolled
                        ? "hover:text-white hover:bg-secondary hover:rounded-sm"
                        : "text-gray-700 hover:text-white hover:bg-primary hover:rounded-sm"
                    }`}
                    onMouseEnter={() => setHoverWallet(true)}
                    onMouseLeave={() => setHoverWallet(false)}
                  >
                    {hoverWallet || isScrolled ? Wallet : WalletBlack}
                  </div>
                )}

                <Link
                  href={"/cart"}
                  className={`flex items-center gap-1 px-3 py-3 rounded-sm transition-all duration-200
                    ${
                      pathname === "/cart"
                        ? isScrolled
                          ? "text-white bg-[#0C3B1B]"
                          : "text-primary bg-primary/10"
                        : isScrolled
                        ? "hover:text-white hover:bg-secondary hover:rounded-sm"
                        : "text-gray-700 hover:text-white hover:bg-primary hover:rounded-sm"
                    }`}
                  onMouseEnter={() => setHover(true)}
                  onMouseLeave={() => setHover(false)}
                >
                  {hover || isScrolled ? CartWhite : Cart}
                </Link>
                <div
                  className={`flex items-center gap-1 px-3 py-3 rounded-sm transition-all duration-200 cursor-pointer
                    ${
                      langMenuOpen
                        ? isScrolled
                          ? "text-white bg-[#0C3B1B]"
                          : "text-primary bg-primary/10"
                        : isScrolled
                        ? "hover:text-white hover:bg-secondary hover:rounded-sm"
                        : "text-gray-700 hover:text-white hover:bg-primary hover:rounded-sm"
                    }`}
                  onClick={() => setLangMenuOpen(!langMenuOpen)}
                  onMouseEnter={() => setHoverLanguage(true)}
                  onMouseLeave={() => setHoverLanguage(false)}
                >
                  {hoverLanguage || isScrolled ? LanguageWhite : Language}
                </div>

                {!token && (
                  <Button
                    variant="primary"
                    className={`px-8 py-4 ${
                      isScrolled ? "text-primary bg-white hover:bg-black hover:text-white" : "text-white hover:bg-[#D3F98B] hover:text-primary"
                    }`}
                    onClick={() => {
                      router.push("/login");
                    }}
                  >
                    Get Started
                  </Button>
                )}
                {token && (
                  <div className="hidden md:flex items-center gap-2 cursor-pointer">
                    {image ? (
                      <img
                        src={image}
                        alt="User Profile"
                        className="w-8 h-8 rounded-full"
                      />
                    ) : (
                      <Link
                        href={"/profile"}
                        className={`w-8 h-8 mx-auto rounded-full ${
                          isScrolled
                            ? "bg-white text-primary"
                            : "bg-primary text-white"
                        } flex items-center justify-center text-xl font-semibold`}
                      >
                        {getInitial(fullName)}
                      </Link>
                    )}
                  </div>
                )}
              </nav>
            </div>

            <div className="md:hidden flex gap-4">
              <Link
                href={"/cart"}
                className={`flex items-center gap-1 transition-all duration-200
                    ${
                      pathname === "/cart"
                        ? isScrolled
                          ? "text-white"
                          : "text-primary"
                        : isScrolled
                        ? ""
                        : "text-gray-700"
                    }`}
              >
                {isScrolled ? CartWhite : Cart}
              </Link>
              <button
                className={`flex items-center gap-1 transition-all duration-200 ${
                  isScrolled ? "text-white" : "text-gray-700"
                }`}
                onClick={toggleSidebar}
              >
                <svg
                  className="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M4 6h16M4 12h16m-7 6h7"
                  ></path>
                </svg>
              </button>
            </div>
          </div>
        </div>
      ) : (
        <div className="container mx-auto px-3 md:px-6 xl:px-0">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-8">
              <Link
                href="/"
                className="flex items-center gap-1 text-xl font-medium font-circular"
              >
                {" "}
                <Image
                  src="/logo-white.svg"
                  alt="Logo"
                  width={24}
                  height={24}
                />
                <span className="font-circular font-bold text-white text-2xl">
                  SkillSouq
                </span>
              </Link>

              <div className="relative hidden md:block bg-[#0C3B1B] rounded-sm">
                <input
                  type="text"
                  placeholder="What do you want to learn?"
                  className="ps-10 pe-4 py-4 bg-transparent dark:bg-gray-800 rounded-full outline-none w-80 text-sm text-white dark:text-white placeholder:text-gray-300 dark:placeholder:text-gray-400"
                />
                <FiSearch className="absolute right-3 top-5 text-white dark:text-gray-400" />
              </div>
            </div>

            <div className="hidden md:flex items-center gap-6">
              <nav className="flex items-center gap-6 font-medium text-white">
                <Link
                  href="/podcasts"
                  className={`flex items-center gap-1 px-3 py-3 rounded-md transition-all duration-200
                hover:text-white hover:bg-primary hover:rounded-md ${
                  isScrolled
                    ? "hover:text-white hover:bg-secondary hover:rounded-sm"
                    : ""
                }`}
                >
                  Podcasts
                </Link>

                <Link
                  href="/courses"
                  className={`flex items-center gap-1 px-3 py-3 rounded-md transition-all duration-200
                hover:text-white hover:bg-primary hover:rounded-md ${
                  isScrolled
                    ? "hover:text-white hover:bg-secondary hover:rounded-sm"
                    : ""
                }`}
                >
                  Courses
                </Link>

                <Link
                  href="/pricing"
                  className={`flex items-center gap-1 px-3 py-3 rounded-md transition-all duration-200
                hover:text-white hover:bg-primary hover:rounded-md ${
                  isScrolled
                    ? "hover:text-white hover:bg-secondary hover:rounded-sm"
                    : ""
                }`}
                >
                  Pricing
                </Link>

                <Link
                  href="/instructor/dashboard"
                  className={`flex items-center gap-1 px-3 py-3 rounded-md transition-all duration-200
                  hover:text-white hover:bg-primary hover:rounded-md ${
                    isScrolled
                      ? "hover:text-white hover:bg-secondary hover:rounded-sm"
                      : ""
                  }`}
                >
                  Switch to Instructor
                </Link>
              </nav>

              {/* Notification Icon with Toggle */}
              <div ref={notificationIconRef}>
                <button
                  type="button"
                  className={`notification-icon flex items-center gap-1 px-3 py-3 rounded-sm transition-all duration-200
                    ${
                      isScrolled
                        ? "hover:text-white hover:bg-secondary hover:rounded-sm"
                        : "text-gray-700 hover:text-white hover:bg-primary hover:rounded-sm"
                    }`}
                  onClick={() => setIsFlyoverOpen((prev) => !prev)}
                  onMouseEnter={() => setHover(true)}
                  onMouseLeave={() => setHover(false)}
                >
                  {hover || isScrolled ? Notification : Notification}
                </button>
              </div>

              {/* Notification Flyover Panel */}
              <div
                ref={flyoverRef}
                className={`notification-flyover bg-white fixed top-0 bottom-0 z-10 w-[496px] h-screen ltr:rounded-tl-[32px] rtl:rounded-tr-[32px] ltr:rounded-bl-[32px] rtl:rounded-br-[32px] transition-all duration-300 ease-in-out ${
                  isFlyoverOpen ? "end-0" : "end-[-496px]"
                }`}
              >
                  <div className="px-[50px] pt-[50px] overflow-y-auto h-[93vh]">
                    <div>
                      <div className="flex pb-[20px] space-x-3 border-b border-b-[#E5E5E5]">
                        <div className="flex-1">
                          <h4 className="text-[24px] font-medium">Notification</h4>
                        </div>
                        <div className="pt-2">
                          <button className="text-base font-medium text-[#0F431F] underline transition-colors duration-300 hover:text-black">Clear all</button>
                        </div>
                      </div>
                      
                      <div className="flex space-x-3 mt-4">
                        <div className="flex-1">
                          <h4 className="text-lg font-bold mb-4">Unread Notifications</h4>
                        </div>
                        <div>
                          <button className="text-base font-medium text-[#0F431F] underline transition-colors duration-300 hover:text-black">Mark all as read</button>
                        </div>
                      </div>
                
                      <div className="space-y-4">
                        <div className="flex border rounded-[12px] p-[20px] items-center gap-3">
                          <div className="flex-1 space-y-2">
                            <h6 className="text-base text-[#111111] font-semibold">Lorem ipsum dolor sit amet.</h6>
                            <p className="text-sm text-[#696E6A] font-semibold">Duis ultrices porta tortor tristique tristique.</p>
                            <span className="text-[12px] text-[#696E6A] block">10:00 AM</span>
                          </div>
                          <div>
                            <button className="w-10 h-10 rounded-full inline-flex justify-center transition-colors duration-300 hover:bg-red-200">
                              <Image src={deleteIcon} alt="Delete Icon" />
                            </button>
                          </div>
                        </div>
                
                        <div className="flex border rounded-[12px] p-[20px] items-center gap-3">
                          <div className="flex-1 space-y-2">
                            <h6 className="text-base text-[#111111] font-semibold">Lorem ipsum dolor sit amet.</h6>
                            <p className="text-sm text-[#696E6A] font-semibold">Duis ultrices porta tortor tristique tristique.</p>
                            <span className="text-[12px] text-[#696E6A] block">10:00 AM</span>
                          </div>
                          <div>
                            <button className="w-10 h-10 rounded-full inline-flex justify-center transition-colors duration-300 hover:bg-red-200">
                              <Image src={deleteIcon} alt="Delete Icon" />
                            </button>
                          </div>
                        </div>
                
                        <div className="flex border rounded-[12px] p-[20px] items-center gap-3">
                          <div className="flex-1 space-y-2">
                            <h6 className="text-base text-[#111111] font-semibold">Lorem ipsum dolor sit amet.</h6>
                            <p className="text-sm text-[#696E6A] font-semibold">Duis ultrices porta tortor tristique tristique.</p>
                            <span className="text-[12px] text-[#696E6A] block">10:00 AM</span>
                          </div>
                          <div>
                            <button className="w-10 h-10 rounded-full inline-flex justify-center transition-colors duration-300 hover:bg-red-200">
                              <Image src={deleteIcon} alt="Delete Icon" />
                            </button>
                          </div>
                        </div>
                      </div>
                
                      <div className="flex space-x-3 mb-3 mt-6">
                        <div className="flex-1">
                          <h4 className="text-lg font-bold mb-1">Previous Notifications</h4>
                        </div>
                      </div>
                
                      <div className="space-y-4">
                        <div className="flex border rounded-[12px] p-[20px] items-center gap-3">
                          <div className="flex-1 space-y-2">
                            <h6 className="text-base text-[#111111] font-semibold">Lorem ipsum dolor sit amet.</h6>
                            <p className="text-sm text-[#696E6A] font-semibold">Duis ultrices porta tortor tristique tristique.</p>
                            <span className="text-[12px] text-[#696E6A] block">10:00 AM</span>
                          </div>
                          <div>
                            <button className="w-10 h-10 rounded-full inline-flex justify-center transition-colors duration-300 hover:bg-red-200">
                              <Image src={deleteIcon} alt="Delete Icon" />
                            </button>
                          </div>
                        </div>
                
                        <div className="flex border rounded-[12px] p-[20px] items-center gap-3">
                          <div className="flex-1 space-y-2">
                            <h6 className="text-base text-[#111111] font-semibold">Lorem ipsum dolor sit amet.</h6>
                            <p className="text-sm text-[#696E6A] font-semibold">Duis ultrices porta tortor tristique tristique.</p>
                            <span className="text-[12px] text-[#696E6A] block">10:00 AM</span>
                          </div>
                          <div>
                            <button className="w-10 h-10 rounded-full inline-flex justify-center transition-colors duration-300 hover:bg-red-200">
                              <Image src={deleteIcon} alt="Delete Icon" />
                            </button>
                          </div>
                        </div>
                
                        <div className="flex border rounded-[12px] p-[20px] items-center gap-3">
                          <div className="flex-1 space-y-2">
                            <h6 className="text-base text-[#111111] font-semibold">Lorem ipsum dolor sit amet.</h6>
                            <p className="text-sm text-[#696E6A] font-semibold">Duis ultrices porta tortor tristique tristique.</p>
                            <span className="text-[12px] text-[#696E6A] block">10:00 AM</span>
                          </div>
                          <div>
                            <button className="w-10 h-10 rounded-full inline-flex justify-center transition-colors duration-300 hover:bg-red-200">
                              <Image src={deleteIcon} alt="Delete Icon" />
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
              </div>
                </div>
              <Link
                href="/chat"
                className={`flex items-center gap-1 px-3 py-3 rounded-sm transition-all duration-200
                    ${
                      isScrolled
                        ? "hover:text-white hover:bg-secondary hover:rounded-sm"
                        : "text-gray-700 hover:text-white hover:bg-primary hover:rounded-sm"
                    }`}
                onMouseEnter={() => setHover(true)}
                onMouseLeave={() => setHover(false)}
              >
                {hover || isScrolled ? Chat : Chat}
              </Link>

              <div
                className={`flex items-center gap-1 px-3 py-3 rounded-sm transition-all duration-200 cursor-pointer
                    ${
                      isScrolled
                        ? "hover:text-white hover:bg-secondary hover:rounded-sm"
                        : "text-gray-700 hover:text-white hover:bg-primary hover:rounded-sm"
                    }`}
                onClick={() => setLangMenuOpen(!langMenuOpen)}
                onMouseEnter={() => setHoverLanguage(true)}
                onMouseLeave={() => setHoverLanguage(false)}
              >
                {hoverLanguage || isScrolled ? Wallet : Wallet}
              </div>

              <Link
                href="/cart"
                className={`flex items-center gap-1 px-3 py-3 rounded-sm transition-all duration-200
                    ${
                      isScrolled
                        ? "hover:text-white hover:bg-secondary hover:rounded-sm"
                        : "text-gray-700 hover:text-white hover:bg-primary hover:rounded-sm"
                    }`}
                onMouseEnter={() => setHover(true)}
                onMouseLeave={() => setHover(false)}
              >
                {hover || isScrolled ? CartWhite : CartWhite}
              </Link>

              <div
                className={`flex items-center gap-1 px-3 py-3 rounded-sm transition-all duration-200 cursor-pointer
                    ${
                      isScrolled
                        ? "hover:text-white hover:bg-secondary hover:rounded-sm"
                        : "text-gray-700 hover:text-white hover:bg-primary hover:rounded-sm"
                    }`}
                onClick={() => setLangMenuOpen(!langMenuOpen)}
                onMouseEnter={() => setHoverLanguage(true)}
                onMouseLeave={() => setHoverLanguage(false)}
              >
                {hoverLanguage || isScrolled ? LanguageWhite : LanguageWhite}
              </div>

              <Link
                className="hidden md:flex items-center gap-2 cursor-pointer"
                href={"/profile"}
              >
                {image ? (
                  <img
                    src={image}
                    alt="User Profile"
                    className="w-8 h-8 rounded-full"
                  />
                ) : (
                  <div
                    className={`w-8 h-8 mx-auto rounded-full ${
                      isScrolled
                        ? "bg-white text-primary"
                        : "bg-primary text-white"
                    } flex items-center justify-center text-xl font-semibold`}
                  >
                    {getInitial(fullName)}
                  </div>
                )}
              </Link>
            </div>
            <div className="md:hidden flex gap-4">
              <Link
                href={"/cart"}
                className={`flex items-center gap-1 transition-all duration-200`}
              >
                {isScrolled ? CartWhite : CartWhite}
              </Link>
              <button
                className={`flex items-center gap-1 transition-all duration-200 ${
                  isScrolled ? "text-white" : "text-white"
                }`}
                onClick={toggleSidebar}
              >
                <svg
                  className="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M4 6h16M4 12h16m-7 6h7"
                  ></path>
                </svg>
              </button>
            </div>
          </div>
        </div>
      )}
      <div
        className={`fixed top-0 left-0 w-3/4 h-full bg-white shadow-lg z-40 transform ${
          isSidebarOpen ? "translate-x-0" : "-translate-x-full"
        } transition-transform duration-300 ease-in-out`}
      >
        <div className="p-4 flex flex-col h-full">
          <div className="flex items-center justify-between mb-8">
            <Link
              href="/"
              className="flex items-center gap-1 text-xl font-medium font-circular"
            >
              {" "}
              <Image src="/logo.svg" alt="Logo" width={24} height={24} />
              <span className="font-circular font-bold text-black text-2xl">
                SkillSouq
              </span>
            </Link>
            <button
              onClick={toggleSidebar}
              className="text-2xl font-bold text-secondary"
            >
              &times;
            </button>
          </div>

          <div className="flex-1">
            <Link
              href={"/podcasts"}
              onClick={handleLinkClick}
              className="flex items-center text-textGray font-bold mb-4 p-2 gap-2 rounded-lg hover:bg-gray-300 hover:text-black transition-all duration-500"
            >
              <span>Podcast</span>
            </Link>

            <Link
              href={"/courses"}
              onClick={handleLinkClick}
              className="flex items-center text-textGray font-bold mb-4 p-2 gap-2 rounded-lg hover:bg-gray-300 hover:text-black transition-all duration-500"
            >
              <span>Courses</span>
            </Link>
            <Link
              href={"/pricing"}
              onClick={handleLinkClick}
              className="flex items-center text-textGray font-bold mb-4 p-2 gap-2 rounded-lg hover:bg-gray-300 hover:text-black transition-all duration-500"
            >
              <span>Pricing</span>
            </Link>
            {token && (
              <Link
                href={"/profile"}
                onClick={handleLinkClick}
                className="flex items-center text-textGray font-bold mb-4 p-2 gap-2 rounded-lg hover:bg-gray-300 hover:text-black transition-all duration-500"
              >
                <span>Profile</span>
              </Link>
            )}
            {token && (
              <Link
                href={"/instructor/dashboard"}
                onClick={handleLinkClick}
                className="flex items-center text-textGray font-bold mb-4 p-2 gap-2 rounded-lg hover:bg-gray-300 hover:text-black transition-all duration-500"
              >
                <span>Switch to Instructor</span>
              </Link>
            )}
          </div>

          {token ? (
            <>
              <div className="flex items-center gap-2 cursor-pointer justify-between w-full">
                <div className="flex items-center gap-2 cursor-pointer">
                  {image ? (
                    <img
                      src={image}
                      alt="User Profile"
                      className="w-8 h-8 rounded-full"
                    />
                  ) : (
                    <div className="w-8 h-8 mx-auto rounded-full bg-primary text-yellow-700 flex items-center justify-center text-xl font-semibold">
                      {getInitial(fullName)}
                    </div>
                  )}

                  <p className="text-md font-bold text-[#1D1E1C]">{fullName}</p>
                </div>
              </div>
            </>
          ) : (
            <Button
              className="md:hidden font-bold cursor-pointer text-white"
              onClick={() => router.push("/login")}
            >
              Register/Login
            </Button>
          )}
        </div>
      </div>
      {langMenuOpen && (
        <LanguageSelectorModal
          isOpen={langMenuOpen}
          onClose={() => setLangMenuOpen(false)}
        />
      )}
    </header>
  );
};

export default Header;
