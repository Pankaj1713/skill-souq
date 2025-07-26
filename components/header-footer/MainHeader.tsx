"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { FiSearch, FiShoppingCart, FiGlobe, FiMenu, FiX } from "react-icons/fi";
import { MdOutlineDarkMode, MdOutlineLightMode } from "react-icons/md";
import Image from "next/image";

import { Button } from "../ui/button";
import LanguageSelector from "./languageSelector";

const Header = () => {
  const router = useRouter();
  const [isDark, setIsDark] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [langMenuOpen, setLangMenuOpen] = useState(false);
  const pathname = usePathname();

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

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50  py-4 transition-all duration-300 text-gray-800 dark:text-white ${
        isScrolled
          ? "bg-white/80 dark:bg-gray-900/80 backdrop-blur-md"
          : "bg-transparent"
      }`}
    >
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
              className={`flex items-center gap-1 hover:text-primary ${
                pathname === "/podcast" ? "text-primary" : ""
              }`}
            >
              Podcast
            </Link>

            <Link
              href="/courses"
              className={`flex items-center gap-1 hover:text-primary ${
                pathname === "/courses" ? "text-primary" : ""
              }`}
            >
              Courses
            </Link>

            <Link
              href="/pricing"
              className={`flex items-center gap-1 hover:text-primary ${
                pathname === "/pricing" ? "text-primary" : ""
              }`}
            >
              Pricing
            </Link>
          </nav>

          <div className="flex items-center gap-4">
            <button onClick={toggleDarkMode}>
              {isDark ? (
                <MdOutlineLightMode size={22} title="Light mode" />
              ) : (
                <MdOutlineDarkMode size={22} title="Dark mode" />
              )}
            </button>
            <FiShoppingCart size={22} className="cursor-pointer" />
            {/* <FiGlobe size={22} className="cursor-pointer" /> */}
            <div className="relative">
              <FiGlobe
                size={22}
                className="cursor-pointer"
                onClick={() => setLangMenuOpen(!langMenuOpen)}
              />
              {langMenuOpen && (
                <LanguageSelector
                  isOpen={langMenuOpen}
                  onClose={() => setLangMenuOpen(false)}
                />
              )}
            </div>

            <Button variant="primary" className="px-8 py-4" onClick={()=>{router.push("/login")}}>
              Get Started
            </Button>
          </div>
        </div>
      </div>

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
      </div>
    </header>
  );
};

export default Header;
