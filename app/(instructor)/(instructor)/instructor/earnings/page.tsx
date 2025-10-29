"use client";

import React, { useEffect, useState, useCallback } from "react";
import Image from "next/image";

import filterIcon from "../../../../../public/fitler-icon.svg";
import coinIcon from "../../../../../public/coin-icon.svg";
import TableSkeletonLoader from "../../../../../components/loader/TableSkeletonLoader";
import {
  getEarningsList,
  withdrawMoney,
} from "../../../../../api/instructor/ApiService";
import {
  connectStripe,
  getProfileApi,
} from "../../../../../api/user/ApiService";
import {
  EarningsData,
  EarningsResponse,
} from "../../../../../types/common.types";
import WithdrawModal from "../../../../../components/modal/WithdrawModal";
import { Button } from "@/components/ui/button";

const page = () => {
  const [earningsData, setEarningsData] = useState<EarningsData[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [debouncedSearchTerm, setDebouncedSearchTerm] = useState("");
  const [isSearching, setIsSearching] = useState(false);
  const [isWithdrawModalOpen, setIsWithdrawModalOpen] = useState(false);
  const [connectAccountStatus, setConnectAccountStatus] = useState<
    boolean | null
  >(null);
  const [isConnecting, setIsConnecting] = useState(false);

  console.log(connectAccountStatus, "connectAccountStatus");

  useEffect(() => {
    const fetchEarnings = async () => {
      try {
        setLoading(true);
        const response = await getEarningsList();
        setEarningsData(response.data.data);
      } catch (error) {
        console.error("Error fetching earnings:", error);
      } finally {
        setLoading(false);
      }
    };

    const fetchProfile = async () => {
      try {
        const response = await getProfileApi();
        setConnectAccountStatus(
          response.data?.data?.connectAccountStatus || false
        );
      } catch (error) {
        console.error("Error fetching profile:", error);
        setConnectAccountStatus(false);
      }
    };

    fetchEarnings();
    fetchProfile();
  }, []);

  // Debounce search term
  useEffect(() => {
    setIsSearching(true);
    const timer = setTimeout(() => {
      setDebouncedSearchTerm(searchTerm);
      setIsSearching(false);
    }, 300); // 300ms delay

    return () => clearTimeout(timer);
  }, [searchTerm]);

  // Calculate totals
  const totalEarnings = earningsData.reduce(
    (sum, item) => sum + item.totalEarning,
    0
  );
  const totalStudents = earningsData.reduce(
    (sum, item) => sum + item.studentsEnrolled,
    0
  );

  // Calculate earnings by category
  const financeEarnings = earningsData
    .filter((item) => item._id.category === "Finance")
    .reduce((sum, item) => sum + item.totalEarning, 0);

  const academicEarnings = earningsData
    .filter((item) => item._id.category === "Academics")
    .reduce((sum, item) => sum + item.totalEarning, 0);

  // Filter data based on debounced search term
  const filteredData = earningsData.filter((item) =>
    item._id.courseName
      .toLowerCase()
      .includes(debouncedSearchTerm.toLowerCase())
  );

  // Handle withdraw money
  const handleWithdraw = async (amount: number) => {
    try {
      await withdrawMoney(amount);
      // Optionally refresh earnings data after successful withdrawal
      const response = await getEarningsList();
      setEarningsData(response.data.data);
    } catch (error) {
      console.error("Withdrawal error:", error);
      throw error;
    }
  };

  // Handle connect stripe
  const handleConnectStripe = async () => {
    try {
      setIsConnecting(true);
      const response = await connectStripe();
      // If the response contains a URL, open it in a new tab
      if (response.data?.data?.url) {
        window.open(response.data.data.url, "_blank");
        // Refresh profile data after connecting
        setTimeout(async () => {
          try {
            const profileResponse = await getProfileApi();
            setConnectAccountStatus(
              profileResponse.data?.data?.connectAccountStatus || false
            );
          } catch (error) {
            console.error("Error refreshing profile:", error);
          }
        }, 2000); // Wait 2 seconds before refreshing
      }
    } catch (error) {
      console.error("Stripe connection error:", error);
      alert("Failed to connect to Stripe. Please try again.");
    } finally {
      setIsConnecting(false);
    }
  };

  return (
    <div className="container mx-auto px-4 md:px-6 xl:px-0 my-32">
      <div className="flex mb-5">
        <div className="flex-1">
          <h3 className="text-4xl text-[#111111] font-medium font-pepi">
            Earnings
          </h3>
        </div>
        <div className="flex gap-3">
          <div className="flex flex-col gap-2">
            <Button
              className="bg-red-500 text-white"
              onClick={handleConnectStripe}
            >
              {isConnecting ? "Connecting..." : "Connect Stripe"}
            </Button>
          </div>
        </div>
      </div>

      <div className="bg-primary border border-blue-200 rounded-lg p-3 my-4">
        <div className="flex items-start gap-2">
          <div className="text-xs text-white">
            <p className="font-medium mb-1">
              Connection Status:{" "}
              {connectAccountStatus === true
                ? "Connected"
                : connectAccountStatus === false
                ? "Not Connected"
                : "Pending Review"}
            </p>
            <p className="text-white">
              {connectAccountStatus === true
                ? "Your Stripe account is connected and ready for payments"
                : connectAccountStatus === false
                ? "You have connected already, please wait for response from Stripe"
                : "Stripe is reviewing your account. This usually takes 1-2 business days."}
            </p>
          </div>
        </div>
      </div>

      <div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 items-center">
          <div className="bg-[#BFA8FF] h-auto xl:h-[196px] p-4 rounded-[20px] flex items-center px-7">
            <div>
              <h3 className="text-[40px] text-[#111111] font-semibold font-pepi pt-3">
                {totalStudents}
              </h3>
              <p className="text-[20px] font-medium text-[#111111] mt-3">
                Total Students
              </p>
            </div>
          </div>
          <div className="bg-[#FEE6C2] h-auto xl:h-[196px] p-4 rounded-[20px] flex items-center px-7">
            <div>
              <h3 className="text-[40px] text-[#111111] font-semibold font-pepi pt-3">
                Rs. {financeEarnings.toLocaleString()}
              </h3>
              <p className="text-[20px] font-medium text-[#111111] mt-3">
                Finance Courses Earning
              </p>
            </div>
          </div>
          <div className="bg-[#F0F752] h-auto xl:h-[196px] p-4 rounded-[20px] flex items-center px-7">
            <div>
              <h3 className="text-[40px] text-[#111111] font-semibold font-pepi pt-3">
                Rs. {academicEarnings.toLocaleString()}
              </h3>
              <p className="text-[20px] font-medium text-[#111111] mt-3">
                Academic Courses Earning
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-8">
        <h4 className="text-[24px] text-[#111111] font-medium mb-3">
          Users enrolled in the course ({totalStudents})
          {debouncedSearchTerm && (
            <span className="text-sm text-gray-600 ml-2">
              - Showing {filteredData.length} of {earningsData.length} courses
            </span>
          )}
        </h4>
        <div className="mb-6 mt-4 flex  gap-3">
          <div className="flex-1">
            <div className="relative flex-1">
              <input
                type="text"
                placeholder="Search a course by name..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="search-icon w-full h-[50px] pl-4 py-2 text-sm rounded-[5px] transition-colors duration-300 focus:outline-none focus:border focus:border-primary text-[#111111] bg-[#F7F6F4]"
              />
              {isSearching ? (
                <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-[#0F431F]"></div>
                </div>
              ) : searchTerm ? (
                <button
                  onClick={() => setSearchTerm("")}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  ✕
                </button>
              ) : null}
            </div>
          </div>
          {/* <div>
            <button
              className="text-sm text-[#0F431F] font-bold rounded-[5px] gap-2 border border-[#0F431F] py-[14px] px-[20px] min-w-fit md:min-w-[120px] inline-flex items-center duration-300 transition-colors hover:border-[#000000] hover:text-[#000000]"
            >
              <i>
                <Image src={filterIcon} alt="Filter Icon" />
              </i>
              <span className="hidden sm:block">Filter</span>
            </button>
          </div> */}
        </div>
      </div>

      {/* table start */}
      <div>
        <div className="bg-white rounded-3xl overflow-x-auto border border-[#D6DCD8]">
          <table className="w-full border-collapse text-sm">
            <thead>
              <tr>
                <th className="bg-[#F4F4F4] text-sm text-[#696E6A] font-medium p-4 text-start whitespace-nowrap">
                  Sr. no.
                </th>

                <th className="bg-[#F4F4F4] text-sm text-[#696E6A] font-medium p-4 text-start whitespace-nowrap">
                  Course Name
                </th>
                <th className="bg-[#F4F4F4] text-sm text-[#696E6A] font-medium p-4 text-start whitespace-nowrap">
                  Category
                </th>
                <th className="bg-[#F4F4F4] text-sm text-[#696E6A] font-medium p-4 text-start whitespace-nowrap">
                  Student’s Enrolled
                </th>
                <th className="bg-[#F4F4F4] text-sm text-[#696E6A] font-medium p-4 text-start whitespace-nowrap">
                  Total Earning
                </th>
                <th className="bg-[#F4F4F4] text-sm text-[#696E6A] font-medium peAdd New Podcast-4 text-start whitespace-nowrap">
                  Action
                </th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <TableSkeletonLoader rows={5} columns={6} />
              ) : filteredData.length === 0 ? (
                <tr>
                  <td colSpan={6} className="p-8 text-center text-gray-500">
                    No earnings data found
                  </td>
                </tr>
              ) : (
                filteredData.map((item, index) => (
                  <tr
                    key={item._id.courseId}
                    className={
                      index % 2 === 0
                        ? "hover:bg-gray-100"
                        : "bg-[#ECF0ED] hover:bg-gray-100"
                    }
                  >
                    <td className="p-4 text-[#111111] text-[16px] font-semibold whitespace-nowrap">
                      {index + 1}
                    </td>
                    <td className="p-4 text-[#111111] text-[16px] font-semibold whitespace-nowrap">
                      {item._id.courseName}
                    </td>
                    <td className="p-4 text-[#111111] text-[16px] font-semibold whitespace-nowrap">
                      {item._id.category}
                    </td>
                    <td className="p-4 text-[#111111] text-[16px] font-semibold whitespace-nowrap">
                      {item.studentsEnrolled}
                    </td>
                    <td className="p-4 text-[#111111] text-[16px] font-semibold whitespace-nowrap">
                      Rs. {item.totalEarning.toLocaleString()}
                    </td>
                    <td>
                      <Image src={coinIcon} alt="Coin Icon" />
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
      {/* table end */}

      {/* Withdraw Modal */}
      <WithdrawModal
        isOpen={isWithdrawModalOpen}
        onClose={() => setIsWithdrawModalOpen(false)}
        onWithdraw={handleWithdraw}
        availableBalance={totalEarnings}
      />
    </div>
  );
};

export default page;
