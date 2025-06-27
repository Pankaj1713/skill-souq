"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { signOut } from "firebase/auth";
import { usePathname, useRouter } from "next/navigation";
import { FiSearch, FiShoppingCart, FiMenu, FiX } from "react-icons/fi";
import { MdOutlineDarkMode, MdOutlineLightMode } from "react-icons/md";
import Image from "next/image";
import Cookies from "js-cookie";

import { Button } from "../ui/button";
import ReviewImage from "../../app/assets/images/login-image.svg";
import { auth } from "@/lib/firebaseConfig";
import { useAppSelector } from "@/store/store";

const Header = ({ tokenValue }: { tokenValue: string }) => {
  const [token, setToken] = useState(tokenValue);
  const router = useRouter();
  const [isDark, setIsDark] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();
  const { isLoggedInValue } = useAppSelector((state) => state.auth);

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

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 px-6 md:px-12 py-4 transition-all duration-300 text-gray-800 dark:text-white ${
        isScrolled
          ? token && pathname === "/"
            ? "bg-primary dark:bg-gray-900/80 backdrop-blur-md"
            : "bg-white/80"
          : "bg-transparent"
      }`}
    >
      {!token || pathname !== "/" ? (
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

          <div className="md:hidden flex items-center gap-4">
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
          </div>

          <div className="hidden md:flex items-center gap-6">
            <nav className="flex items-center gap-6 font-medium">
              <Link
                href="/podcast"
                className={`flex items-center gap-1 px-3 py-2 rounded-md transition-all duration-200
    ${pathname === "/podcast" ? "text-primary bg-primary/10" : "text-gray-700"}
    hover:text-white hover:bg-primary hover:rounded-md`}
              >
                Podcast
              </Link>

              <Link
                href="/courses"
                className={`flex items-center gap-1 px-3 py-2 rounded-md transition-all duration-200
    ${pathname === "/courses" ? "text-primary bg-primary/10" : "text-gray-700"}
    hover:text-white hover:bg-primary hover:rounded-md`}
              >
                Courses
              </Link>

              <Link
                href="/pricing"
                className={`flex items-center gap-1 px-3 py-2 rounded-md transition-all duration-200
    ${pathname === "/pricing" ? "text-primary bg-primary/10" : "text-gray-700"}
    hover:text-white hover:bg-primary hover:rounded-md`}
              >
                Pricing
              </Link>
            </nav>

            <div className="flex items-center gap-4">
              {/* <button onClick={toggleDarkMode}>
                {isDark ? (
                  <MdOutlineLightMode size={22} title="Light mode" />
                ) : (
                  <MdOutlineDarkMode size={22} title="Dark mode" />
                )}
              </button> */}
              {token && (
                <div
                  className={`flex items-center gap-1 hover:text-[#D3F98B] cursor-pointer`}
                  onClick={logoutUser}
                >
                  Log out
                </div>
              )}
              {
                <Link href={token ? "/cart" : "/login"}>
                  <FiShoppingCart size={22} className="cursor-pointer" />
                </Link>
              }
              <div className="relative">
                {/* <FiGlobe
                  size={22}
                  className="cursor-pointer"
                  onClick={() => setLangMenuOpen(!langMenuOpen)}
                /> */}
                {/* {langMenuOpen && (
                  <LanguageSelector
                    isOpen={langMenuOpen}
                    onClose={() => setLangMenuOpen(false)}
                  />
                )} */}
              </div>

              {token && (
                <Image
                  src={ReviewImage}
                  alt="Smile Decoration"
                  className="w-10 h-10 object-cover rounded-full"
                />
              )}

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
            </div>
          </div>
        </div>
      ) : (
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-8">
            <Link
              href="/"
              className="flex items-center gap-1 text-xl font-medium font-circular"
            >
              {" "}
              <Image src="/logo-white.svg" alt="Logo" width={20} height={20} />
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
                <MdOutlineLightMode size={22} title="Light mode" />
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
                href="/podcast"
                className={`flex items-center gap-1 hover:text-[#D3F98B]`}
              >
                Podcast
              </Link>

              <Link
                href="/courses"
                className={`flex items-center gap-1 hover:text-[#D3F98B]`}
              >
                Courses
              </Link>

              <Link
                href="/pricing"
                className={`flex items-center gap-1 hover:text-[#D3F98B]`}
              >
                Pricing
              </Link>
              <div
                className={`flex items-center gap-1 hover:text-[##D3F98B] cursor-pointer`}
                onClick={logoutUser}
              >
                Log out
              </div>
            </nav>

            <div className="flex items-center gap-4">
              {/* <button onClick={toggleDarkMode}>
                {isDark ? (
                  <MdOutlineLightMode size={22} title="Light mode" />
                ) : (
                  <MdOutlineDarkMode
                    size={22}
                    title="Dark mode"
                    color="white"
                  />
                )}
              </button> */}
              <Link href="/cart">
                <FiShoppingCart
                  size={22}
                  className="cursor-pointer"
                  color="white"
                />
              </Link>

              <div className="relative">
                {/* <FiGlobe
                  size={22}
                  className="cursor-pointer"
                  onClick={() => setLangMenuOpen(!langMenuOpen)}
                  color="white"
                />
                {langMenuOpen && (
                  <LanguageSelector
                    isOpen={langMenuOpen}
                    onClose={() => setLangMenuOpen(false)}
                  />
                )} */}
              </div>

              <Image
                src={ReviewImage}
                alt="Smile Decoration"
                className="w-10 h-10 object-cover rounded-full"
              />
            </div>
          </div>
        </div>
      )}

      {/* {menuOpen && (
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
      )} */}
    </header>
  );
};

export default Header;
