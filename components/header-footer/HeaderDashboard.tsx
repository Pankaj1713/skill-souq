"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { signOut } from "firebase/auth";
import { usePathname, useRouter } from "next/navigation";
import { FiSearch, FiShoppingCart, FiGlobe, FiMenu, FiX } from "react-icons/fi";
import { MdOutlineDarkMode, MdOutlineLightMode } from "react-icons/md";
import Image from "next/image";
import Cookies from "js-cookie";

import { Language } from "../../app/assets/svg";
import { Dark } from "../../app/assets/svg";
import { Button } from "../ui/button";
import { auth } from "@/lib/firebaseConfig";
import { useAppSelector } from "@/store/store";
import LanguageSelectorModal from "./languageSelector";
import { useLocalGetItem } from "@/lib/localStorage";
import socketServices from "@/lib/services/SocketServices";
import useTranslation from "@/hooks/useTranslation";

const HeaderDashboard = ({ tokenValue }: { tokenValue: string }) => {
    const { t } = useTranslation();

  const getItem = useLocalGetItem();
  const router = useRouter();
  const pathname = usePathname();
  const [token, setToken] = useState(tokenValue);
  const [isDark, setIsDark] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { isLoggedInValue } = useAppSelector((state) => state.auth);
  const [langMenuOpen, setLangMenuOpen] = useState(false);
  const [fullName, setFullName] = useState("");
  const [image, setImage] = useState("");
  const [isSidebarOpen, setSidebarOpen] = useState(false);
  const [localIsLoggedIn, setLocalIsLoggedIn] = useState(false);

  useEffect(() => {
    if (tokenValue) {
      setToken(tokenValue);
    } else {
      const token: any = localStorage.getItem("auth-token");
      setToken(token);
    }
    setLocalIsLoggedIn(true)
  }, [isLoggedInValue]);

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
    const loggedIn: any = getItem("loggedIn") || false;
    if (loggedIn || isLoggedInValue) {
      const userDetails = (getItem("userDetails") as {
        name: string;
        email: string;
        image: string;
      }) || { name: "", email: "", image: "" };

      setImage(userDetails?.image);
      setFullName(userDetails.name);
    }
  }, [isLoggedInValue]);

  const getInitial = (name: string) => name?.charAt(0)?.toUpperCase() || "?";

  const handleLinkClick = () => {
    if (isSidebarOpen) {
      toggleSidebar();
    }
  };

  const toggleSidebar = () => {
    setSidebarOpen(!isSidebarOpen);
  };


  return (
    <header
      className={`fixed top-0 left-0 w-full z-50  py-4 transition-all duration-300 text-gray-800 dark:text-white ${
        isScrolled
          ? "bg-primary dark:bg-gray-900/80 backdrop-blur-md"
          : "bg-transparent"
      }`}
    >
      <div className="container mx-auto px-4 md:px-6 xl:px-0">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link
              href="/instructor/dashboard"
              className="flex items-center gap-1 text-xl font-medium font-circular"
            >
              {" "}
              <Image
                src={isScrolled ? "/logo-white.svg" : "/logo.svg"}
                alt="Logo"
                width={20}
                height={20}
              />
              <span
                className={`font-circular font-bold ${
                  isScrolled ? "text-white" : "text-black"
                }`}
              >
                SkillSouq
              </span>
            </Link>
          </div>

          {/* <div className="md:hidden flex items-center gap-4">
            <button onClick={toggleDarkMode}>
              {isDark ? (
                <MdOutlineLightMode size={22} title="Light mode" />
              ) : (
                <MdOutlineDarkMode size={22} title="Dark mode" />
              )}
            </button>
            <button onClick={() => setMenuOpen(!menuOpen)}>
              {menuOpen ? <FiX size={24} /> : <FiMenu size={24} />}
            </button>
          </div> */}

          <div className="hidden md:flex items-center gap-6">
            <nav className="flex items-center gap-6 font-medium text-white">
              <Link
                href="/instructor/courses"
                className={`flex items-center gap-1 px-4 py-3 rounded-sm transition-all duration-200
                    ${
                      pathname === "/instructor/courses"
                        ? isScrolled
                          ? "text-white bg-[#0C3B1B]"
                          : "text-primary bg-primary/10"
                        : isScrolled
                        ? "hover:text-white hover:bg-secondary hover:rounded-sm"
                        : "text-gray-700 hover:text-white hover:bg-primary hover:rounded-sm"
                    }`}
              >
                {t('UPDATE.HEADER_DASHBOARD.COURSES')}
              </Link>

              <Link
                href="/instructor/podcasts"
                className={`flex items-center gap-1 px-4 py-3 rounded-sm transition-all duration-200
                    ${
                      pathname === "/instructor/podcasts"
                        ? isScrolled
                          ? "text-white bg-[#0C3B1B]"
                          : "text-primary bg-primary/10"
                        : isScrolled
                        ? "hover:text-white hover:bg-secondary hover:rounded-sm"
                        : "text-gray-700 hover:text-white hover:bg-primary hover:rounded-sm"
                    }`}
              >
                {t('UPDATE.HEADER_DASHBOARD.PODCASTS')}
              </Link>

              <Link
                href="/instructor/earnings"
                className={`flex items-center gap-1 px-4 py-3 rounded-sm transition-all duration-200
                    ${
                      pathname === "/instructor/earnings"
                        ? isScrolled
                          ? "text-white bg-[#0C3B1B]"
                          : "text-primary bg-primary/10"
                        : isScrolled
                        ? "hover:text-white hover:bg-secondary hover:rounded-sm"
                        : "text-gray-700 hover:text-white hover:bg-primary hover:rounded-sm"
                    }`}
              >
                {t('UPDATE.HEADER_DASHBOARD.EARNINGS')}
              </Link>

              <Link
                href="/"
                className={`flex items-center gap-1 px-4 py-3 rounded-md transition-all duration-200
                  hover:text-white hover:bg-primary hover:rounded-md ${
                    isScrolled
                      ? "hover:text-white hover:bg-secondary hover:rounded-sm"
                      : "text-gray-700 hover:text-white hover:bg-primary hover:rounded-sm"
                  }`}
              >
                Switch to Learner
              </Link>

              {/* <button onClick={toggleDarkMode}>
                  {isDark ? (
                    <MdOutlineLightMode size={22} title="Light mode" />
                  ) : (
                    <MdOutlineDarkMode size={22} title="Dark mode" />
                  )}
                </button> */}

              {/* <div
                  className="relative cursor-pointer"
                  onClick={() => setLangMenuOpen(!langMenuOpen)}
                >
                  {Language}
                </div> */}

              <div
                className="hidden md:flex items-center gap-2 cursor-pointer"
                onClick={() => router.push("/profile")}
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
              </div>
            </nav>
          </div>
          <div className="md:hidden">
            <button
              className="text-primary focus:outline-none"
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
              <Image src="/logo.svg" alt="Logo" width={20} height={20} />
              <span className="font-circular font-bold text-black">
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
              href={"/instructor/podcasts"}
              onClick={handleLinkClick}
              className="flex items-center text-textGray font-bold mb-4 p-2 gap-2 rounded-lg hover:bg-gray-300 hover:text-black transition-all duration-500"
            >
              <span>{t('UPDATE.HEADER_DASHBOARD.PODCASTS')}</span>
            </Link>

            <Link
              href={"/instructor/courses"}
              onClick={handleLinkClick}
              className="flex items-center text-textGray font-bold mb-4 p-2 gap-2 rounded-lg hover:bg-gray-300 hover:text-black transition-all duration-500"
            >
              <span>{t('UPDATE.HEADER_DASHBOARD.COURSES')}</span>
            </Link>
            <Link
              href={"/instructor/earnings"}
              onClick={handleLinkClick}
              className="flex items-center text-textGray font-bold mb-4 p-2 gap-2 rounded-lg hover:bg-gray-300 hover:text-black transition-all duration-500"
            >
              <span>{t('UPDATE.HEADER_DASHBOARD.EARNINGS')}</span>
            </Link>
            {token && (
              <Link
                href={"/profile"}
                onClick={handleLinkClick}
                className="flex items-center text-textGray font-bold mb-4 p-2 gap-2 rounded-lg hover:bg-gray-300 hover:text-black transition-all duration-500"
              >
                <span>{t('UPDATE.HEADER_DASHBOARD.PROFILE')}</span>
              </Link>
            )}
            {token && (
              <Link
                href={"/"}
                onClick={handleLinkClick}
                className="flex items-center text-textGray font-bold mb-4 p-2 gap-2 rounded-lg hover:bg-gray-300 hover:text-black transition-all duration-500"
              >
                <span>{t('UPDATE.HEADER_DASHBOARD.SWITCH_TO_LEARNER')}</span>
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
              {t('UPDATE.HEADER_DASHBOARD.REGISTER_AND_LOGIN')}
            </Button>
          )}
        </div>
      </div>
      {langMenuOpen && (
        <LanguageSelectorModal
          isOpen={langMenuOpen}
          onClose={() => setLangMenuOpen(false)}
          onLanguageChange={(language) => {
            console.log('Language changed to:', language);
            // Force a re-render of the header
            setLangMenuOpen(false);
          }}
        />
      )}
    </header>
  );
};

export default HeaderDashboard;
