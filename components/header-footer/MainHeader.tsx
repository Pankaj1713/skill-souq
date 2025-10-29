"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams, usePathname, useRouter } from "next/navigation";
import { FiSearch } from "react-icons/fi";
import Image from "next/image";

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
import { useAppSelector, useAppDispatch } from "@/store/store";
import {
  setProfile,
  setProfileLoading,
  setProfileError,
} from "@/store/slice/profileSlice";
import {
  getProfileApi,
  getSearchSuggestionsApi,
  searchApi,
} from "@/api/user/ApiService";
import LanguageSelectorModal from "./languageSelector";
import { useLocalGetItem } from "@/lib/localStorage";
import useTranslation from "@/hooks/useTranslation";

const Header = ({ tokenValue }: { tokenValue: string }) => {
  const { t } = useTranslation();
  const pathname = usePathname();
  const param = useParams();
  const router = useRouter();
  const dispatch = useAppDispatch();
  const getItem = useLocalGetItem();
  const [token, setToken] = useState(tokenValue);
  const [isDark, setIsDark] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [fullName, setFullName] = useState("");
  const [image, setImage] = useState("");
  const [isSidebarOpen, setSidebarOpen] = useState(false);
  const [langMenuOpen, setLangMenuOpen] = useState(false);
  const [walletPopupOpen, setWalletPopupOpen] = useState(false);
  const [hover, setHover] = useState(false);
  const [hoverLanguage, setHoverLanguage] = useState(false);
  const [hoverChat, setHoverChat] = useState(false);
  const [hoverNotification, setHoverNotification] = useState(false);
  const [hoverWallet, setHoverWallet] = useState(false);
  const [socketConnected, setSocketConnected] = useState(false);
  const [localIsLoggedIn, setLocalIsLoggedIn] = useState(false);
  const [searchDropdownOpen, setSearchDropdownOpen] = useState(false);
  const [searchSuggestions, setSearchSuggestions] = useState<{
    popularSearches: string[];
    topSearches: string[];
  }>({ popularSearches: [], topSearches: [] });
  const [searchLoading, setSearchLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState<{
    courses: any[];
    podcasts: any[];
  }>({ courses: [], podcasts: [] });
  const [selectedSuggestionIndex, setSelectedSuggestionIndex] = useState(-1);
  const [searchTimeout, setSearchTimeout] = useState<NodeJS.Timeout | null>(
    null
  );

  const { isLoggedInValue, profileUpdate } = useAppSelector(
    (state) => state.auth
  );
  const { profile, loading: profileLoading } = useAppSelector(
    (state) => state.profile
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
        id: string;
      }) || { name: "", email: "", image: "", id: "" };

      setImage(userDetails?.image);
      setFullName(userDetails.name);
      setLocalIsLoggedIn(loggedIn);
    }
  }, [isLoggedInValue, profileUpdate]);

  // Fetch profile data when user is logged in
  useEffect(() => {
    const fetchProfile = async () => {
      if (token && localIsLoggedIn) {
        try {
          dispatch(setProfileLoading(true));
          const response = await getProfileApi();
          dispatch(setProfile(response.data.data));
        } catch (error: any) {
          dispatch(setProfileError(error.message || "Failed to fetch profile"));
        }
      }
    };

    fetchProfile();
  }, [token, localIsLoggedIn, dispatch]);

  const getInitial = (name: string) => name?.charAt(0)?.toUpperCase() || "?";

  const handleLinkClick = () => {
    if (isSidebarOpen) {
      toggleSidebar();
    }
  };

  const toggleSidebar = () => {
    setSidebarOpen(!isSidebarOpen);
  };

  const handleWalletClick = () => {
    setWalletPopupOpen(!walletPopupOpen);
  };

  const handleSearchInputClick = async () => {
    if (!searchDropdownOpen) {
      setSearchDropdownOpen(true);
      setSearchLoading(true);
      try {
        const response = await getSearchSuggestionsApi();
        setSearchSuggestions(response.data.data);
      } catch (error) {
        console.error("Error fetching search suggestions:", error);
      } finally {
        setSearchLoading(false);
      }
    }
  };

  const handleSearchInputChange = async (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const query = e.target.value;
    setSearchQuery(query);
    setSelectedSuggestionIndex(-1);

    // Clear existing timeout
    if (searchTimeout) {
      clearTimeout(searchTimeout);
    }

    if (query.trim()) {
      setSearchLoading(true);

      // Debounce the search API call
      const timeout = setTimeout(async () => {
        try {
          const response = await searchApi({ search: query.trim(), limit: 10 });
          setSearchResults({
            courses: response.data.data || [],
            podcasts: [], // You can add podcast search here if needed
          });
        } catch (error) {
          console.error("Error searching:", error);
          setSearchResults({ courses: [], podcasts: [] });
        } finally {
          setSearchLoading(false);
        }
      }, 500); // 500ms debounce

      setSearchTimeout(timeout);
    } else {
      // Reset to original suggestions when query is empty
      setSearchLoading(true);
      setSearchResults({ courses: [], podcasts: [] });

      try {
        const response = await getSearchSuggestionsApi();
        setSearchSuggestions(response.data.data);
      } catch (error) {
        console.error("Error fetching search suggestions:", error);
      } finally {
        setSearchLoading(false);
      }
    }
  };

  const handleSearchKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    // Get all available items for navigation
    const allSuggestions = searchQuery.trim()
      ? [...searchResults.courses]
      : [
          ...searchSuggestions.popularSearches,
          ...searchSuggestions.topSearches,
        ];

    if (e.key === "ArrowDown") {
      e.preventDefault();
      setSelectedSuggestionIndex((prev) =>
        prev < allSuggestions.length - 1 ? prev + 1 : prev
      );
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setSelectedSuggestionIndex((prev) => (prev > 0 ? prev - 1 : -1));
    } else if (e.key === "Enter") {
      e.preventDefault();
      if (
        selectedSuggestionIndex >= 0 &&
        allSuggestions[selectedSuggestionIndex]
      ) {
        const selectedItem = allSuggestions[selectedSuggestionIndex];
        if (typeof selectedItem === "string") {
          // Handle text suggestions (Popular/Top searches)
          handleSearchSuggestionClick(selectedItem);
        } else {
          // Handle course objects - navigate to course page
          handleCourseClick(selectedItem);
        }
      } else if (searchQuery.trim()) {
        handleSearchSubmit();
      }
    } else if (e.key === "Escape") {
      setSearchDropdownOpen(false);
      setSelectedSuggestionIndex(-1);
    }
  };

  const handleSearchSubmit = () => {
    if (searchQuery.trim()) {
      router.push(`/courses?search=${encodeURIComponent(searchQuery.trim())}`);
      setSearchDropdownOpen(false);
      setSearchQuery("");
    }
  };

  const handleSearchSuggestionClick = async (suggestion: string) => {
    // Set the suggestion text in the input
    setSearchQuery(suggestion);
    setSelectedSuggestionIndex(-1);

    // Call search API with the suggestion
    setSearchLoading(true);
    try {
      const response = await searchApi({
        search: suggestion.trim(),
        limit: 10,
      });
      setSearchResults({
        courses: response.data.data || [],
        podcasts: [],
      });
    } catch (error) {
      console.error("Error searching:", error);
      setSearchResults({ courses: [], podcasts: [] });
    } finally {
      setSearchLoading(false);
    }

    // Keep dropdown open to show results
    // Don't close the dropdown, let user see the search results
  };

  const handleCourseClick = (course: any) => {
    // Navigate to course page using slug
    if (course.slug) {
      router.push(`/course/${course.slug}`);
      setSearchDropdownOpen(false);
    } else {
      // Fallback if no slug available
      console.error("Course slug not available");
    }
  };

  // Close wallet popup when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (walletPopupOpen) {
        const target = event.target as Element;
        if (!target.closest("[data-wallet-popup]")) {
          setWalletPopupOpen(false);
        }
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [walletPopupOpen]);

  // Close search dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchDropdownOpen) {
        const target = event.target as Element;
        if (!target.closest("[data-search-dropdown]")) {
          setSearchDropdownOpen(false);
        }
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [searchDropdownOpen]);

  // Cleanup timeout on unmount
  useEffect(() => {
    return () => {
      if (searchTimeout) {
        clearTimeout(searchTimeout);
      }
    };
  }, [searchTimeout]);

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
                  {t("UPDATE.HEADER.SKILLSOUQ")}
                </span>
              </Link>

              <div
                className={`relative hidden md:block rounded-sm ${
                  isScrolled ? "bg-[#0C3B1B]" : "bg-primary/10"
                }`}
                data-search-dropdown
              >
                <input
                  type="text"
                  placeholder={t("UPDATE.HEADER.SEARCH_PLACEHOLDER")}
                  value={searchQuery}
                  className={`font-semibold pl-10 pr-4 py-4 bg-transparent dark:bg-gray-800 rounded-full outline-none w-80 text-sm dark:text-white dark:placeholder:text-gray-400 ${
                    isScrolled
                      ? "text-white placeholder:text-white"
                      : "placeholder:text-primary text-primary"
                  }`}
                  onClick={handleSearchInputClick}
                  onChange={handleSearchInputChange}
                  onKeyDown={handleSearchKeyDown}
                />
                <FiSearch
                  className={`font-semibold absolute left-3 top-5 dark:text-gray-400 ${
                    isScrolled ? "text-white" : "text-primary"
                  }`}
                />

                {/* Search Dropdown */}
                {searchDropdownOpen && (
                  <>
                    {/* Dropdown */}
                    <div className="absolute top-full left-0 right-0 mt-2 bg-white dark:bg-gray-800 rounded-lg shadow-2xl border border-gray-200 dark:border-gray-600 z-50 backdrop-blur-sm bg-opacity-95 dark:bg-opacity-95 min-w-[320px] max-w-[400px]">
                      {searchLoading ? (
                        <div className="p-4 text-center text-gray-500 dark:text-gray-400">
                          <div className="flex items-center justify-center gap-2">
                            <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-primary"></div>
                            Loading...
                          </div>
                        </div>
                      ) : (
                        <div className="p-4">
                          {searchQuery.trim() ? (
                            // Show search results when user is typing
                            <>
                              {/* Search Results */}
                              {searchResults.courses.length > 0 && (
                                <div className="mb-4">
                                  <div className="flex items-center gap-2 mb-3">
                                    <FiSearch className="text-primary dark:text-gray-400" />
                                    <span className="text-sm font-semibold text-primary dark:text-gray-300">
                                      Search Results
                                    </span>
                                  </div>
                                  <div className="space-y-1">
                                    {searchResults.courses.map(
                                      (course, index) => {
                                        const globalIndex = index;
                                        const isSelected =
                                          selectedSuggestionIndex ===
                                          globalIndex;
                                        return (
                                          <button
                                            key={course._id || index}
                                            onClick={() =>
                                              handleCourseClick(course)
                                            }
                                            className={`flex items-center gap-3 w-full text-left px-3 py-2 text-sm text-gray-600 dark:text-gray-300 rounded-md transition-colors duration-200 ${
                                              isSelected
                                                ? "bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200"
                                                : "hover:bg-primary hover:text-white dark:hover:bg-gray-700"
                                            }`}
                                          >
                                            {/* Course Image */}
                                            <div className="flex-shrink-0 w-12 h-12 rounded-lg overflow-hidden">
                                              {course.courseImages &&
                                              course.courseImages.length > 0 ? (
                                                <img
                                                  src={course.courseImages[0]}
                                                  alt={
                                                    course.title || course.name
                                                  }
                                                  className="w-full h-full object-cover"
                                                  onError={(e) => {
                                                    e.currentTarget.style.display =
                                                      "none";
                                                    const nextElement = e
                                                      .currentTarget
                                                      .nextElementSibling as HTMLElement;
                                                    if (nextElement) {
                                                      nextElement.style.display =
                                                        "flex";
                                                    }
                                                  }}
                                                />
                                              ) : null}
                                              <div
                                                className="w-full h-full bg-gray-200 dark:bg-gray-700 flex items-center justify-center text-gray-500 dark:text-gray-400 text-xs"
                                                style={{
                                                  display:
                                                    course.courseImages &&
                                                    course.courseImages.length >
                                                      0
                                                      ? "none"
                                                      : "flex",
                                                }}
                                              >
                                                📚
                                              </div>
                                            </div>

                                            {/* Course Info */}
                                            <div className="flex-1 min-w-0">
                                              <div className="font-medium truncate">
                                                {course.title || course.name}
                                              </div>
                                              {course.instructor && (
                                                <div className="text-xs text-gray-500 dark:text-gray-400 truncate">
                                                  by{" "}
                                                  {course.instructor.name ||
                                                    course.instructor}
                                                </div>
                                              )}
                                            </div>
                                          </button>
                                        );
                                      }
                                    )}
                                  </div>
                                </div>
                              )}

                              {/* No Results */}
                              {searchResults.courses.length === 0 && (
                                <div className="text-center py-4 text-primary font-semibold dark:text-gray-400">
                                  <div className="text-sm">
                                    No results found for "{searchQuery}"
                                  </div>
                                  <div className="text-xs mt-1 text-primary font-semibold">
                                    Try a different search term
                                  </div>
                                </div>
                              )}
                            </>
                          ) : (
                            // Show suggestions when no search query
                            <>
                              {/* Popular Searches */}
                              {searchSuggestions.popularSearches.length > 0 && (
                                <div className="mb-4">
                                  <div className="flex items-center gap-2 mb-3">
                                    <svg
                                      width="14"
                                      height="20"
                                      viewBox="0 0 14 20"
                                      fill="none"
                                      xmlns="http://www.w3.org/2000/svg"
                                    >
                                      <path
                                        d="M7.06254 0.0649919C6.77291 -0.061993 6.48765 0.026842 6.30414 0.213729C6.12588 0.395269 6.03673 0.672342 6.09923 0.951696C6.1979 1.39264 6.25 1.85139 6.25 2.32261C6.25 3.39845 5.97885 4.15196 5.5123 4.7766C5.03803 5.41159 4.35149 5.92854 3.48466 6.51183C3.47103 6.521 3.45834 6.53149 3.44678 6.54314L3.34179 6.64894C1.48195 7.85049 0.25 9.9426 0.25 12.3226C0.25 16.0505 3.27208 19.0726 7 19.0726C10.7279 19.0726 13.75 16.0505 13.75 12.3226C13.75 11.2281 13.4893 10.1937 13.0264 9.27884C12.9887 9.20442 12.9164 9.15368 12.8336 9.14357C12.7508 9.13345 12.6684 9.16529 12.614 9.22846C12.5435 9.31021 12.4744 9.39089 12.4064 9.47039C11.5281 10.4966 10.8193 11.3247 9.36616 11.6946C9.30436 11.7104 9.26597 11.6987 9.23873 11.6817C9.20667 11.6616 9.1716 11.6216 9.14757 11.5578C9.09748 11.4246 9.11897 11.2549 9.22161 11.1436C9.99879 10.301 10.5509 9.1572 10.7482 7.53008C11.1177 4.48218 9.73249 1.23559 7.06254 0.0649919Z"
                                        fill="#0F431F"
                                      />
                                    </svg>

                                    <span className="text-sm font-semibold text-[#111111] dark:text-gray-300">
                                      Popular Searches
                                    </span>
                                  </div>
                                  <div className="space-y-1">
                                    {searchSuggestions.popularSearches.map(
                                      (suggestion, index) => {
                                        const globalIndex = index;
                                        const isSelected =
                                          selectedSuggestionIndex ===
                                          globalIndex;
                                        return (
                                          <button
                                            key={index}
                                            onClick={() =>
                                              handleSearchSuggestionClick(
                                                suggestion
                                              )
                                            }
                                            className={`block w-full text-left px-3 py-2 text-sm text-[#111111] dark:text-gray-300 rounded-md transition-colors duration-200 ${
                                              isSelected
                                                ? "bg-primary dark:bg-green-900 text-green-800 dark:text-green-200"
                                                : "hover:bg-primary hover:text-white dark:hover:bg-gray-700"
                                            }`}
                                          >
                                            {suggestion}
                                          </button>
                                        );
                                      }
                                    )}
                                  </div>
                                </div>
                              )}

                              {/* Top Searches */}
                              {searchSuggestions.topSearches.length > 0 && (
                                <div>
                                  <div className="flex items-center gap-2 mb-3">
                                    <svg
                                      width="24"
                                      height="24"
                                      viewBox="0 0 24 24"
                                      fill="none"
                                      xmlns="http://www.w3.org/2000/svg"
                                    >
                                      <path
                                        fillRule="evenodd"
                                        clipRule="evenodd"
                                        d="M14.6525 2.81776C14.6525 1.99328 14.155 1.34074 13.475 1.09898C12.8099 0.862554 12.0043 1.04272 11.521 1.71456L8.88041 4.991L6.73184 7.59138L3.34108 11.8102C3.31464 11.8431 3.29032 11.8776 3.26825 11.9136C2.91604 12.4874 2.94168 13.1651 3.16623 13.6773C3.39716 14.2041 3.93231 14.7392 4.73551 14.7392H8.24521V21.1538C8.24521 21.9993 8.76193 22.6335 9.43913 22.8818C10.084 23.1182 10.8382 22.9996 11.4143 22.5303C11.4696 22.4852 11.52 22.4343 11.5645 22.3785L16.2753 16.4718L18.3212 13.9718L18.3349 13.9546L19.6673 12.2512C19.6906 12.2215 19.7122 12.1904 19.732 12.1582C20.0842 11.5843 20.0585 10.9066 19.834 10.3944C19.603 9.86766 19.0679 9.3325 18.2647 9.3325H14.6525V2.81776Z"
                                        fill="#0F431F"
                                      />
                                    </svg>

                                    <span className="text-sm font-semibold text-[#111111] dark:text-gray-300">
                                      Top Searches
                                    </span>
                                  </div>
                                  <div className="space-y-1">
                                    {searchSuggestions.topSearches.map(
                                      (suggestion, index) => {
                                        const globalIndex =
                                          searchSuggestions.popularSearches
                                            .length + index;
                                        const isSelected =
                                          selectedSuggestionIndex ===
                                          globalIndex;
                                        return (
                                          <button
                                            key={index}
                                            onClick={() =>
                                              handleSearchSuggestionClick(
                                                suggestion
                                              )
                                            }
                                            className={`block w-full text-left px-3 py-2 text-sm text-[#111111] dark:text-gray-300 rounded-md transition-colors duration-200 ${
                                              isSelected
                                                ? "bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200"
                                                : "hover:bg-primary hover:text-white dark:hover:bg-gray-700"
                                            }`}
                                          >
                                            {suggestion}
                                          </button>
                                        );
                                      }
                                    )}
                                  </div>
                                </div>
                              )}
                            </>
                          )}
                        </div>
                      )}
                    </div>
                  </>
                )}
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
              <nav className="flex items-center gap-6 font-medium text-white">
                <Link
                  href="/podcasts"
                  className={`flex items-center gap-1 px-3 py-3 rounded-sm transition-all duration-200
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
                    {t("UPDATE.HEADER.SWITCH_TO_INSTRUCTOR")}
                  </Link>
                )}

                {token && (
                  <Link
                    href="/notification"
                    className={`flex items-center gap-1 px-3 py-3 rounded-sm transition-all duration-200
                      ${
                        pathname === "/notification"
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
                    {hoverNotification || isScrolled
                      ? Notification
                      : NotificationBlack}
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
                  <div className="relative" data-wallet-popup>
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
                      onClick={handleWalletClick}
                    >
                      {hoverWallet || isScrolled ? Wallet : WalletBlack}
                    </div>

                    {/* Small popup near wallet icon */}
                    {walletPopupOpen && profile && (
                      <div className="absolute top-full left-1/2 transform -translate-x-1/2 mt-2 bg-white dark:bg-gray-800 rounded-lg shadow-lg border border-gray-200 dark:border-gray-600 px-5 py-3 min-w-[180px] z-50">
                        <div className="">
                          <div className="text-[#696E6A] dark:text-[#696E6A] text-lg mb-1">
                            {t("UPDATE.HEADER.AVAILABLE_COINS")}
                          </div>
                          <div className="flex items-center gap-2">
                            <div className="w-6 h-6 rounded-full flex items-center justify-center">
                              <svg
                                width="24"
                                height="25"
                                viewBox="0 0 24 25"
                                fill="none"
                                xmlns="http://www.w3.org/2000/svg"
                              >
                                <g clipPath="url(#clip0_1768_3548)">
                                  <path
                                    d="M12 4.73047C7.71586 4.73047 4.23047 8.21586 4.23047 12.5C4.23047 16.7841 7.71586 20.2695 12 20.2695C16.2841 20.2695 19.7695 16.7841 19.7695 12.5C19.7695 8.21586 16.2841 4.73047 12 4.73047ZM15.5056 12.5L12 16.0056L8.49436 12.5L12 8.99436L15.5056 12.5Z"
                                    fill="#0F431F"
                                  />
                                  <path
                                    d="M20.4853 4.01469C18.2188 1.74823 15.2053 0.5 12 0.5C8.79469 0.5 5.78123 1.74823 3.51469 4.01469C1.24823 6.28123 0 9.29469 0 12.5C0 15.7053 1.24823 18.7188 3.51469 20.9853C5.78123 23.2518 8.79469 24.5 12 24.5C15.2053 24.5 18.2188 23.2518 20.4853 20.9853C22.7518 18.7188 24 15.7053 24 12.5C24 9.29469 22.7518 6.28123 20.4853 4.01469ZM12 21.6758C6.94045 21.6758 2.82422 17.5595 2.82422 12.5C2.82422 7.44045 6.94045 3.32422 12 3.32422C17.0595 3.32422 21.1758 7.44045 21.1758 12.5C21.1758 17.5595 17.0595 21.6758 12 21.6758Z"
                                    fill="#0F431F"
                                  />
                                </g>
                                <defs>
                                  <clipPath id="clip0_1768_3548">
                                    <rect
                                      width="24"
                                      height="24"
                                      fill="white"
                                      transform="translate(0 0.5)"
                                    />
                                  </clipPath>
                                </defs>
                              </svg>
                            </div>
                            <span className="text-[#111111] dark:text-blue-400 font-bold text-2xl">
                              {profile.wallet || 0}
                            </span>
                          </div>
                        </div>
                        {/* Arrow pointing up */}
                        <div className="absolute -top-1 left-1/2 transform -translate-x-1/2 w-2 h-2 bg-white dark:bg-gray-800 border-l border-t border-gray-200 dark:border-gray-600 rotate-45"></div>
                      </div>
                    )}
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
                      isScrolled
                        ? "text-primary bg-white hover:bg-black hover:text-white"
                        : "text-white hover:bg-[#D3F98B] hover:text-primary"
                    }`}
                    onClick={() => {
                      router.push("/login");
                    }}
                  >
                    {t("UPDATE.HEADER.BUTTON")}
                  </Button>
                )}
                {token && (
                  <div className="hidden md:flex items-center gap-2 cursor-pointer">
                    {image ? (
                      <img
                        src={image}
                        alt="User Profile"
                        className="w-8 h-8 rounded-full cursor-pointer"
                        onClick={() => router.push("/profile")}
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
                  {t("UPDATE.HEADER.SKILLSOUQ")}
                </span>
              </Link>

              <div
                className="relative hidden md:block bg-[#0C3B1B] rounded-sm"
                data-search-dropdown
              >
                <input
                  type="text"
                  placeholder={t("UPDATE.HEADER.SEARCH_PLACEHOLDER")}
                  value={searchQuery}
                  className="pl-10 pr-4 py-4 bg-transparent dark:bg-gray-800 rounded-full outline-none w-80 text-sm text-white dark:text-white placeholder:text-gray-300 dark:placeholder:text-gray-400"
                  onClick={handleSearchInputClick}
                  onChange={handleSearchInputChange}
                  onKeyDown={handleSearchKeyDown}
                />
                <FiSearch className="absolute left-3 top-5 text-white dark:text-gray-400" />

                {/* Search Dropdown */}
                {searchDropdownOpen && (
                  <>
                    {/* Dropdown */}
                    <div className="absolute top-full left-0 right-0 mt-2 bg-white dark:bg-gray-800 rounded-lg shadow-2xl border border-gray-200 dark:border-gray-600 z-50 backdrop-blur-sm bg-opacity-95 dark:bg-opacity-95 min-w-[320px] max-w-[400px]">
                      {searchLoading ? (
                        <div className="p-4 text-center text-gray-500 dark:text-gray-400">
                          <div className="flex items-center justify-center gap-2">
                            <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-primary"></div>
                            Loading...
                          </div>
                        </div>
                      ) : (
                        <div className="p-4">
                          {searchQuery.trim() ? (
                            // Show search results when user is typing
                            <>
                              {/* Search Results */}
                              {searchResults.courses.length > 0 && (
                                <div className="mb-4">
                                  <div className="flex items-center gap-2 mb-3">
                                    <FiSearch className="text-primary dark:text-gray-400" />
                                    <span className="text-sm font-semibold text-primary dark:text-gray-300">
                                      Search Results
                                    </span>
                                  </div>
                                  <div className="space-y-1">
                                    {searchResults.courses.map(
                                      (course, index) => {
                                        const globalIndex = index;
                                        const isSelected =
                                          selectedSuggestionIndex ===
                                          globalIndex;
                                        return (
                                          <button
                                            key={course._id || index}
                                            onClick={() =>
                                              handleCourseClick(course)
                                            }
                                            className={`flex items-center gap-3 w-full text-left px-3 py-2 text-sm text-gray-600 dark:text-gray-300 rounded-md transition-colors duration-200 ${
                                              isSelected
                                                ? "bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200"
                                                : "hover:bg-primary hover:text-white dark:hover:bg-gray-700"
                                            }`}
                                          >
                                            {/* Course Image */}
                                            <div className="flex-shrink-0 w-12 h-12 rounded-lg overflow-hidden">
                                              {course.courseImages &&
                                              course.courseImages.length > 0 ? (
                                                <img
                                                  src={course.courseImages[0]}
                                                  alt={
                                                    course.title || course.name
                                                  }
                                                  className="w-full h-full object-cover"
                                                  onError={(e) => {
                                                    e.currentTarget.style.display =
                                                      "none";
                                                    const nextElement = e
                                                      .currentTarget
                                                      .nextElementSibling as HTMLElement;
                                                    if (nextElement) {
                                                      nextElement.style.display =
                                                        "flex";
                                                    }
                                                  }}
                                                />
                                              ) : null}
                                              <div
                                                className="w-full h-full bg-gray-200 dark:bg-gray-700 flex items-center justify-center text-gray-500 dark:text-gray-400 text-xs"
                                                style={{
                                                  display:
                                                    course.courseImages &&
                                                    course.courseImages.length >
                                                      0
                                                      ? "none"
                                                      : "flex",
                                                }}
                                              >
                                                📚
                                              </div>
                                            </div>

                                            {/* Course Info */}
                                            <div className="flex-1 min-w-0">
                                              <div className="font-medium truncate">
                                                {course.title || course.name}
                                              </div>
                                              {course.instructor && (
                                                <div className="text-xs text-gray-500 dark:text-gray-400 truncate">
                                                  by{" "}
                                                  {course.instructor.name ||
                                                    course.instructor}
                                                </div>
                                              )}
                                            </div>
                                          </button>
                                        );
                                      }
                                    )}
                                  </div>
                                </div>
                              )}

                              {/* No Results */}
                              {searchResults.courses.length === 0 && (
                                <div className="text-center py-4 text-primary font-semibold dark:text-gray-400">
                                  <div className="text-sm">
                                    No results found for "{searchQuery}"
                                  </div>
                                  <div className="text-xs mt-1 text-primary font-semibold">
                                    Try a different search term
                                  </div>
                                </div>
                              )}
                            </>
                          ) : (
                            // Show suggestions when no search query
                            <>
                              {/* Popular Searches */}
                              {searchSuggestions.popularSearches.length > 0 && (
                                <div className="mb-4">
                                  <div className="flex items-center gap-2 mb-3">
                                    <svg
                                      width="14"
                                      height="20"
                                      viewBox="0 0 14 20"
                                      fill="none"
                                      xmlns="http://www.w3.org/2000/svg"
                                    >
                                      <path
                                        d="M7.06254 0.0649919C6.77291 -0.061993 6.48765 0.026842 6.30414 0.213729C6.12588 0.395269 6.03673 0.672342 6.09923 0.951696C6.1979 1.39264 6.25 1.85139 6.25 2.32261C6.25 3.39845 5.97885 4.15196 5.5123 4.7766C5.03803 5.41159 4.35149 5.92854 3.48466 6.51183C3.47103 6.521 3.45834 6.53149 3.44678 6.54314L3.34179 6.64894C1.48195 7.85049 0.25 9.9426 0.25 12.3226C0.25 16.0505 3.27208 19.0726 7 19.0726C10.7279 19.0726 13.75 16.0505 13.75 12.3226C13.75 11.2281 13.4893 10.1937 13.0264 9.27884C12.9887 9.20442 12.9164 9.15368 12.8336 9.14357C12.7508 9.13345 12.6684 9.16529 12.614 9.22846C12.5435 9.31021 12.4744 9.39089 12.4064 9.47039C11.5281 10.4966 10.8193 11.3247 9.36616 11.6946C9.30436 11.7104 9.26597 11.6987 9.23873 11.6817C9.20667 11.6616 9.1716 11.6216 9.14757 11.5578C9.09748 11.4246 9.11897 11.2549 9.22161 11.1436C9.99879 10.301 10.5509 9.1572 10.7482 7.53008C11.1177 4.48218 9.73249 1.23559 7.06254 0.0649919Z"
                                        fill="#0F431F"
                                      />
                                    </svg>

                                    <span className="text-sm font-semibold text-[#111111] dark:text-gray-300">
                                      Popular Searches
                                    </span>
                                  </div>
                                  <div className="space-y-1">
                                    {searchSuggestions.popularSearches.map(
                                      (suggestion, index) => {
                                        const globalIndex = index;
                                        const isSelected =
                                          selectedSuggestionIndex ===
                                          globalIndex;
                                        return (
                                          <button
                                            key={index}
                                            onClick={() =>
                                              handleSearchSuggestionClick(
                                                suggestion
                                              )
                                            }
                                            className={`block w-full text-left px-3 py-2 text-sm text-[#111111] dark:text-gray-300 rounded-md transition-colors duration-200 ${
                                              isSelected
                                                ? "bg-primary dark:bg-green-900 text-green-800 dark:text-green-200"
                                                : "hover:bg-primary hover:text-white dark:hover:bg-gray-700"
                                            }`}
                                          >
                                            {suggestion}
                                          </button>
                                        );
                                      }
                                    )}
                                  </div>
                                </div>
                              )}

                              {/* Top Searches */}
                              {searchSuggestions.topSearches.length > 0 && (
                                <div>
                                  <div className="flex items-center gap-2 mb-3">
                                    <svg
                                      width="24"
                                      height="24"
                                      viewBox="0 0 24 24"
                                      fill="none"
                                      xmlns="http://www.w3.org/2000/svg"
                                    >
                                      <path
                                        fillRule="evenodd"
                                        clipRule="evenodd"
                                        d="M14.6525 2.81776C14.6525 1.99328 14.155 1.34074 13.475 1.09898C12.8099 0.862554 12.0043 1.04272 11.521 1.71456L8.88041 4.991L6.73184 7.59138L3.34108 11.8102C3.31464 11.8431 3.29032 11.8776 3.26825 11.9136C2.91604 12.4874 2.94168 13.1651 3.16623 13.6773C3.39716 14.2041 3.93231 14.7392 4.73551 14.7392H8.24521V21.1538C8.24521 21.9993 8.76193 22.6335 9.43913 22.8818C10.084 23.1182 10.8382 22.9996 11.4143 22.5303C11.4696 22.4852 11.52 22.4343 11.5645 22.3785L16.2753 16.4718L18.3212 13.9718L18.3349 13.9546L19.6673 12.2512C19.6906 12.2215 19.7122 12.1904 19.732 12.1582C20.0842 11.5843 20.0585 10.9066 19.834 10.3944C19.603 9.86766 19.0679 9.3325 18.2647 9.3325H14.6525V2.81776Z"
                                        fill="#0F431F"
                                      />
                                    </svg>

                                    <span className="text-sm font-semibold text-[#111111] dark:text-gray-300">
                                      Top Searches
                                    </span>
                                  </div>
                                  <div className="space-y-1">
                                    {searchSuggestions.topSearches.map(
                                      (suggestion, index) => {
                                        const globalIndex =
                                          searchSuggestions.popularSearches
                                            .length + index;
                                        const isSelected =
                                          selectedSuggestionIndex ===
                                          globalIndex;
                                        return (
                                          <button
                                            key={index}
                                            onClick={() =>
                                              handleSearchSuggestionClick(
                                                suggestion
                                              )
                                            }
                                            className={`block w-full text-left px-3 py-2 text-sm text-[#111111] dark:text-gray-300 rounded-md transition-colors duration-200 ${
                                              isSelected
                                                ? "bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200"
                                                : "hover:bg-primary hover:text-white dark:hover:bg-gray-700"
                                            }`}
                                          >
                                            {suggestion}
                                          </button>
                                        );
                                      }
                                    )}
                                  </div>
                                </div>
                              )}
                            </>
                          )}
                        </div>
                      )}
                    </div>
                  </>
                )}
              </div>
            </div>
            {/* 
            <div className="md:hidden flex items-center gap-4">
              <button onClick={toggleDarkMode}>
                {isDark ? (
                  Dark
                ) : (
                  <MdOutlineDarkMode size={22} title="Dark mode" />
                )}
              </button>
            </div> */}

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
                  {t("UPDATE.HEADER.PODCASTS")}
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
                  {t("UPDATE.HEADER.COURSES")}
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
                  {t("UPDATE.HEADER.PRICING")}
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
                  {t("UPDATE.HEADER.SWITCH_TO_INSTRUCTOR")}
                </Link>
              </nav>

              <Link
                href="/notification"
                className={`flex items-center gap-1 px-3 py-3 rounded-sm transition-all duration-200
                    ${
                      isScrolled
                        ? "hover:text-white hover:bg-secondary hover:rounded-sm"
                        : "text-gray-700 hover:text-white hover:bg-primary hover:rounded-sm"
                    }`}
                onMouseEnter={() => setHover(true)}
                onMouseLeave={() => setHover(false)}
              >
                {hover || isScrolled ? Notification : Notification}
              </Link>

              <Link
                href="/chat"
                className={`flex items-center gap-1 px-3 py-3 rounded-sm transition-all duration-200
                    ${
                      isScrolled
                        ? "hover:text-white hover:bg-secondary hover:rounded-sm"
                        : "text-gray-700 hover:text-white hover:bg-primary hover:rounded-sm"
                    }`}
                onMouseEnter={() => setHoverChat(true)}
                onMouseLeave={() => setHoverChat(false)}
              >
                {hover || isScrolled ? Chat : Chat}
              </Link>

              <div className="relative" data-wallet-popup>
                <div
                  className={`flex items-center gap-1 px-3 py-3 rounded-sm transition-all duration-200 cursor-pointer
                      ${
                        isScrolled
                          ? "hover:text-white hover:bg-secondary hover:rounded-sm"
                          : "text-gray-700 hover:text-white hover:bg-primary hover:rounded-sm"
                      }`}
                  onClick={handleWalletClick}
                  onMouseEnter={() => setHoverLanguage(true)}
                  onMouseLeave={() => setHoverLanguage(false)}
                >
                  {hoverLanguage || isScrolled ? Wallet : Wallet}
                </div>

                {/* Small popup near wallet icon */}
                {walletPopupOpen && profile && (
                  <div className="absolute top-full left-1/2 transform -translate-x-1/2 mt-2 bg-white dark:bg-gray-800 rounded-lg shadow-lg border border-gray-200 dark:border-gray-600 px-5 py-3 min-w-[180px] z-50">
                    <div className="">
                      <div className="text-[#696E6A] dark:text-[#696E6A] text-lg mb-1">
                        {t("UPDATE.HEADER.AVAILABLE_COINS")}
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-6 h-6 rounded-full flex items-center justify-center">
                          <svg
                            width="24"
                            height="25"
                            viewBox="0 0 24 25"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                          >
                            <g clipPath="url(#clip0_1768_3548)">
                              <path
                                d="M12 4.73047C7.71586 4.73047 4.23047 8.21586 4.23047 12.5C4.23047 16.7841 7.71586 20.2695 12 20.2695C16.2841 20.2695 19.7695 16.7841 19.7695 12.5C19.7695 8.21586 16.2841 4.73047 12 4.73047ZM15.5056 12.5L12 16.0056L8.49436 12.5L12 8.99436L15.5056 12.5Z"
                                fill="#0F431F"
                              />
                              <path
                                d="M20.4853 4.01469C18.2188 1.74823 15.2053 0.5 12 0.5C8.79469 0.5 5.78123 1.74823 3.51469 4.01469C1.24823 6.28123 0 9.29469 0 12.5C0 15.7053 1.24823 18.7188 3.51469 20.9853C5.78123 23.2518 8.79469 24.5 12 24.5C15.2053 24.5 18.2188 23.2518 20.4853 20.9853C22.7518 18.7188 24 15.7053 24 12.5C24 9.29469 22.7518 6.28123 20.4853 4.01469ZM12 21.6758C6.94045 21.6758 2.82422 17.5595 2.82422 12.5C2.82422 7.44045 6.94045 3.32422 12 3.32422C17.0595 3.32422 21.1758 7.44045 21.1758 12.5C21.1758 17.5595 17.0595 21.6758 12 21.6758Z"
                                fill="#0F431F"
                              />
                            </g>
                            <defs>
                              <clipPath id="clip0_1768_3548">
                                <rect
                                  width="24"
                                  height="24"
                                  fill="white"
                                  transform="translate(0 0.5)"
                                />
                              </clipPath>
                            </defs>
                          </svg>
                        </div>
                        <span className="text-[#111111] dark:text-blue-400 font-bold text-2xl">
                          {profile.wallet || 0}
                        </span>
                      </div>
                    </div>
                    {/* Arrow pointing up */}
                    <div className="absolute -top-1 left-1/2 transform -translate-x-1/2 w-2 h-2 bg-white dark:bg-gray-800 border-l border-t border-gray-200 dark:border-gray-600 rotate-45"></div>
                  </div>
                )}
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
                {t("UPDATE.HEADER.SKILLSOUQ")}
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
              <span>{t("UPDATE.HEADER.PODCASTS")}</span>
            </Link>

            <Link
              href={"/courses"}
              onClick={handleLinkClick}
              className="flex items-center text-textGray font-bold mb-4 p-2 gap-2 rounded-lg hover:bg-gray-300 hover:text-black transition-all duration-500"
            >
              <span>{t("UPDATE.HEADER.COURSES")}</span>
            </Link>
            <Link
              href={"/pricing"}
              onClick={handleLinkClick}
              className="flex items-center text-textGray font-bold mb-4 p-2 gap-2 rounded-lg hover:bg-gray-300 hover:text-black transition-all duration-500"
            >
              <span>{t("UPDATE.HEADER.PRICING")}</span>
            </Link>
            {token && (
              <Link
                href={"/profile"}
                onClick={handleLinkClick}
                className="flex items-center text-textGray font-bold mb-4 p-2 gap-2 rounded-lg hover:bg-gray-300 hover:text-black transition-all duration-500"
              >
                <span>{t("UPDATE.HEADER.PROFILE")}</span>
              </Link>
            )}
            {token && (
              <Link
                href={"/instructor/dashboard"}
                onClick={handleLinkClick}
                className="flex items-center text-textGray font-bold mb-4 p-2 gap-2 rounded-lg hover:bg-gray-300 hover:text-black transition-all duration-500"
              >
                <span>{t("UPDATE.HEADER.SWITCH_TO_INSTRUCTOR")}</span>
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
              {t("UPDATE.HEADER.REGISTER_AND_LOGIN")}
            </Button>
          )}
        </div>
      </div>
      {langMenuOpen && (
        <LanguageSelectorModal
          isOpen={langMenuOpen}
          onClose={() => setLangMenuOpen(false)}
          onLanguageChange={(language) => {
            setLangMenuOpen(false);
          }}
        />
      )}
    </header>
  );
};

export default Header;
