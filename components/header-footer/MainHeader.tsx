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
import { Cart } from "../../app/assets/svg";
import { CartWhite } from "../../app/assets/svg";
import { Dark } from "../../app/assets/svg";
import { Button } from "../ui/button";
import { auth } from "@/lib/firebaseConfig";
import { useAppSelector } from "@/store/store";
import LanguageSelectorModal from "./languageSelector";
import { useLocalGetItem } from "@/lib/localStorage";

const Header = ({ tokenValue }: { tokenValue: string }) => {
  const pathname = usePathname();
  const router = useRouter();
  const getItem = useLocalGetItem();
  const [token, setToken] = useState(tokenValue);
  const [isDark, setIsDark] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [fullName, setFullName] = useState("");
  const [image, setImage] = useState("");

  const { isLoggedInValue, profileUpdate } = useAppSelector(
    (state) => state.auth
  );
  const [langMenuOpen, setLangMenuOpen] = useState(false);

  useEffect(() => {
    if (tokenValue) {
      setToken(tokenValue);
    } else {
      const token: any = localStorage.getItem("auth-token");
      setToken(token);
    }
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
    const loggedIn: any = getItem("loggedIn") || false;
    if (loggedIn || isLoggedInValue || profileUpdate) {
      const userDetails = (getItem("userDetails") as {
        name: string;
        email: string;
        image: string;
      }) || { name: "", email: "", image: "" };

      setImage(userDetails?.image);
      setFullName(userDetails.name);
    }
  }, [isLoggedInValue, profileUpdate]);

  const logoutUser = async () => {
    localStorage.clear();
    Object.keys(Cookies.get()).forEach((cookieName) => {
      Cookies.remove(cookieName);
    });
    try {
      await signOut(auth);
      router.push("/");
      window.location.reload();
      console.log("User logged out successfully.");
    } catch (error) {
      console.error("Logout error:", error);
    }
  };

  const getInitial = (name: string) => name?.charAt(0)?.toUpperCase() || "?";

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50  py-4 transition-all duration-300 text-gray-800 dark:text-white px-4 ${
        isScrolled
          ? token && pathname === "/"
            ? "bg-primary dark:bg-gray-900/80 backdrop-blur-md"
            : "bg-white/80"
          : "bg-transparent"
      }`}
    >
      {!token || pathname !== "/" ? (
        <div className="container mx-auto px-4 md:px-6 xl:px-0">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Link
                href="/"
                className="flex items-center gap-1 text-xl font-medium font-circular"
              >
                {" "}
                <Image src="/logo.svg" alt="Logo" width={20} height={20} />
                <span className="font-circular font-bold">SkillSouq</span>
              </Link>

              <div className="relative hidden md:block">
                <input
                  type="text"
                  placeholder="What do you want to learn?"
                  className="pl-10 pr-4 py-2 bg-transparent dark:bg-gray-800 rounded-full outline-none w-80 text-sm text-gray-900 dark:text-white placeholder:text-gray-500 dark:placeholder:text-gray-400"
                />
                <FiSearch className="absolute left-3 top-2.5 text-gray-500 dark:text-gray-400" />
              </div>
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
              <nav className="flex items-center gap-6 font-medium">
                <Link
                  href="/podcasts"
                  className={`flex items-center gap-1 px-3 py-2 rounded-md transition-all duration-200
                   ${
                     pathname === "/podcasts"
                       ? "text-primary bg-primary/10"
                       : "text-gray-700"
                   }
                   hover:text-white hover:bg-primary hover:rounded-md`}
                >
                  Podcast
                </Link>

                <Link
                  href="/courses"
                  className={`flex items-center gap-1 px-3 py-2 rounded-md transition-all duration-200
                    ${
                      pathname === "/courses"
                        ? "text-primary bg-primary/10"
                        : "text-gray-700"
                    }
                   hover:text-white hover:bg-primary hover:rounded-md`}
                >
                  Courses
                </Link>

                <Link
                  href="/pricing"
                  className={`flex items-center gap-1 px-3 py-2 rounded-md transition-all duration-200
                    ${
                      pathname === "/pricing"
                        ? "text-primary bg-primary/10"
                        : "text-gray-700"
                    }
                   hover:text-white hover:bg-primary hover:rounded-md`}
                >
                  Pricing
                </Link>

                {/* <button onClick={toggleDarkMode}>
                  {isDark ? (
                    <MdOutlineLightMode size={22} title="Light mode" />
                  ) : (
                    <MdOutlineDarkMode size={22} title="Dark mode" />
                  )}
                </button> */}

                {<Link href={token ? "/cart" : "/login"}>{Cart}</Link>}
                {/* <div
                  className="relative cursor-pointer"
                  onClick={() => setLangMenuOpen(!langMenuOpen)}
                >
                  {Language}
                </div> */}

                {!token && (
                  <Button
                    variant="primary"
                    className="px-8 py-4"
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
                            ? "bg-primary text-white"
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
          </div>
        </div>
      ) : (
        <div className="container mx-auto px-4 md:px-6 xl:px-0">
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
                  width={20}
                  height={20}
                />
                <span className="font-circular font-bold text-white">
                  SkillSouq
                </span>
              </Link>

              <div className="relative hidden md:block bg-[#0C3B1B] rounded-sm">
                <input
                  type="text"
                  placeholder="What do you want to learn?"
                  className="pl-10 pr-4 py-4 bg-transparent dark:bg-gray-800 rounded-full outline-none w-80 text-sm text-white dark:text-white placeholder:text-gray-500 dark:placeholder:text-gray-400"
                />
                <FiSearch className="absolute left-3 top-5 text-white dark:text-gray-400" />
              </div>
            </div>

            <div className="md:hidden flex items-center gap-4">
              <button onClick={toggleDarkMode}>
                {isDark ? (
                  Dark
                ) : (
                  <MdOutlineDarkMode size={22} title="Dark mode" />
                )}
              </button>
              <button onClick={() => setMenuOpen(!menuOpen)}>
                {menuOpen ? <FiX size={24} /> : <FiMenu size={24} />}
              </button>
            </div>

            <div className="hidden md:flex items-center gap-6">
              <nav className="flex items-center gap-6 font-medium text-white">
                <Link
                  href="/podcasts"
                  className={`flex items-center gap-1 px-3 py-2 rounded-md transition-all duration-200
                hover:text-white hover:bg-primary hover:rounded-md`}
                >
                  Podcast
                </Link>

                <Link
                  href="/courses"
                  className={`flex items-center gap-1 px-3 py-2 rounded-md transition-all duration-200
                hover:text-white hover:bg-primary hover:rounded-md`}
                >
                  Courses
                </Link>

                <Link
                  href="/pricing"
                  className={`flex items-center gap-1 px-3 py-2 rounded-md transition-all duration-200
                hover:text-white hover:bg-primary hover:rounded-md`}
                >
                  Pricing
                </Link>

                <Link
                  href="/instructor/dashboard"
                  className={`flex items-center gap-1 px-3 py-2 rounded-md transition-all duration-200
                  hover:text-white hover:bg-primary hover:rounded-md`}
                >
                  Switch to Instructor
                </Link>
              </nav>

              <Link href="/cart">{CartWhite}</Link>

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
          </div>
        </div>
      )}
      {menuOpen && (
        <div className="md:hidden mt-4 bg-white dark:bg-gray-900 p-4 rounded shadow-sm">
          <nav className="flex flex-col gap-4 text-sm font-medium">
            <Link
              href="#"
              className="flex items-center gap-2 hover:text-primary"
            >
              Podcast
            </Link>
            <Link
              href="/courses"
              className="flex items-center gap-2 hover:text-primary"
            >
              Courses
            </Link>
            <Link
              href="#"
              className="flex items-center gap-2 hover:text-primary"
            >
              Pricing
            </Link>
            <div className="flex items-center gap-4 mt-4">
              <FiShoppingCart size={22} className="cursor-pointer" />
              <FiGlobe size={22} className="cursor-pointer" />
              <Button variant="primary">Get Started</Button>
            </div>
          </nav>
        </div>
      )}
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
