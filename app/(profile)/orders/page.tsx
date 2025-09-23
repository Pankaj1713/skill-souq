"use client";

import React, { useState } from "react";
import Image from "next/image";

import coinIcon from "../../../public/coin-icon.svg";
import backArrow from "../../../public/back-arrow-dark-icon.svg";
import BackButtton from "@/components/auth/BackButtton";

const overview = () => {
  const [FollowingTotal, setFollowingTotal] = useState(false);
  return (
    <div>
      <h2 className="hidden sm:block capitalize text-2xl text-[#111111]	font-medium font-pep mb-6">Orders</h2>
      <BackButtton title="Orders"/>

      {/* table start */}
      <div>
        <div className="bg-white rounded-3xl overflow-x-auto border border-[#D6DCD8]">
          <table className="w-full border-collapse text-sm">
            <thead>
              <tr>
                <th className="bg-[#F4F4F4] text-sm text-[#696E6A] font-medium p-4 text-left whitespace-nowrap">
                  Sr. no.
                </th>
                <th className="bg-[#F4F4F4] text-sm text-[#696E6A] font-medium p-4 text-left whitespace-nowrap">
                  Order id
                </th>
                <th className="bg-[#F4F4F4] text-sm text-[#696E6A] font-medium p-4 text-left whitespace-nowrap">
                  Date & Time
                </th>
                <th className="bg-[#F4F4F4] text-sm text-[#696E6A] font-medium p-4 text-left whitespace-nowrap">
                  No. of courses
                </th>
                <th className="bg-[#F4F4F4] text-sm text-[#696E6A] font-medium p-4 text-left whitespace-nowrap">
                  Total amount
                </th>
                <th className="bg-[#F4F4F4] text-sm text-[#696E6A] font-medium p-4 text-left whitespace-nowrap">
                  Coins used
                </th>
                <th className="bg-[#F4F4F4] text-sm text-[#696E6A] font-medium pr-4 text-left whitespace-nowrap">
                  Action
                </th>
              </tr>
            </thead>
            <tbody>
              <tr className="hover:bg-gray-100">
                <td className="p-4 text-[#111111] text-[16px] font-semibold whitespace-nowrap">
                  1
                </td>
                <td className="p-4 text-[#111111] text-[16px] font-semibold whitespace-nowrap">
                  #2345
                </td>
                <td className="p-4 text-[#111111] text-[16px] font-semibold whitespace-nowrap">
                  29/Apr/2025, 10:30PM
                </td>
                <td className="p-4 text-[#111111] text-[16px] font-semibold whitespace-nowrap">
                  5
                </td>
                <td className="p-4 text-[#111111] text-[16px] font-semibold whitespace-nowrap">
                  Rs. 1000
                </td>
                <td className="p-4 text-[#111111] text-[16px] font-semibold whitespace-nowrap">
                  20
                </td>
                <td>
                  <Image src={coinIcon} alt="Coin Icon" />
                </td>
              </tr>
              <tr className="bg-[#ECF0ED] hover:bg-gray-100">
                <td className="p-4 text-[#111111] text-[16px] font-semibold whitespace-nowrap">
                  2
                </td>
                <td className="p-4 text-[#111111] text-[16px] font-semibold whitespace-nowrap">
                  #4534
                </td>
                <td className="p-4 text-[#111111] text-[16px] font-semibold">
                  29/Apr/2025, 10:30PM
                </td>
                <td className="p-4 text-[#111111] text-[16px] font-semibold whitespace-nowrap">
                  3
                </td>
                <td className="p-4 text-[#111111] text-[16px] font-semibold whitespace-nowrap">
                  Rs. 2000
                </td>
                <td className="p-4 text-[#111111] text-[16px] font-semibold whitespace-nowrap">
                  20
                </td>
                <td>
                  {" "}
                  <Image src={coinIcon} alt="Coin Icon" />
                </td>
              </tr>
              <tr className="hover:bg-gray-100">
                <td className="p-4 text-[#111111] text-[16px] font-semibold whitespace-nowrap">
                  3
                </td>
                <td className="p-4 text-[#111111] text-[16px] font-semibold whitespace-nowrap">
                  #9009
                </td>
                <td className="p-4 text-[#111111] text-[16px] font-semibold whitespace-nowrap">
                  29/Apr/2025, 10:30PM
                </td>
                <td className="p-4 text-[#111111] text-[16px] font-semibold whitespace-nowrap">
                  6
                </td>
                <td className="p-4 text-[#111111] text-[16px] font-semibold whitespace-nowrap">
                  Rs. 3000
                </td>
                <td className="p-4 text-[#111111] text-[16px] font-semibold whitespace-nowrap">
                  20
                </td>
                <td>
                  {" "}
                  <Image src={coinIcon} alt="Coin Icon" />
                </td>
              </tr>
              <tr className="bg-[#ECF0ED] hover:bg-gray-100">
                <td className="p-4 text-[#111111] text-[16px] font-semibold whitespace-nowrap">
                  4
                </td>
                <td className="p-4 text-[#111111] text-[16px] font-semibold whitespace-nowrap">
                  #1345
                </td>
                <td className="p-4 text-[#111111] text-[16px] font-semibold whitespace-nowrap">
                  29/Apr/2025, 10:30PM
                </td>
                <td className="p-4 text-[#111111] text-[16px] font-semibold whitespace-nowrap">
                  2
                </td>
                <td className="p-4 text-[#111111] text-[16px] font-semibold whitespace-nowrap">
                  Rs. 4000
                </td>
                <td className="p-4 text-[#111111] text-[16px] font-semibold whitespace-nowrap">
                  20
                </td>
                <td>
                  {" "}
                  <Image src={coinIcon} alt="Coin Icon" />
                </td>
              </tr>
              <tr className="hover:bg-gray-100">
                <td className="p-4 text-[#111111] text-[16px] font-semibold whitespace-nowrap">
                  5
                </td>
                <td className="p-4 text-[#111111] text-[16px] font-semibold whitespace-nowrap">
                  #4321
                </td>
                <td className="p-4 text-[#111111] text-[16px] font-semibold whitespace-nowrap">
                  29/Apr/2025, 10:30PM
                </td>
                <td className="p-4 text-[#111111] text-[16px] font-semibold whitespace-nowrap">
                  6
                </td>
                <td className="p-4 text-[#111111] text-[16px] font-semibold whitespace-nowrap">
                  Rs. 5000
                </td>
                <td className="p-4 text-[#111111] text-[16px] font-semibold whitespace-nowrap">
                  20
                </td>
                <td>
                  {" "}
                  <Image src={coinIcon} alt="Coin Icon" />
                </td>
              </tr>
              <tr className="bg-[#ECF0ED] hover:bg-gray-100">
                <td className="p-4 text-[#111111] text-[16px] font-semibold whitespace-nowrap">
                  6
                </td>
                <td className="p-4 text-[#111111] text-[16px] font-semibold whitespace-nowrap">
                  #9865
                </td>
                <td className="p-4 text-[#111111] text-[16px] font-semibold whitespace-nowrap">
                  29/Apr/2025, 10:30PM
                </td>
                <td className="p-4 text-[#111111] text-[16px] font-semibold whitespace-nowrap">
                  1
                </td>
                <td className="p-4 text-[#111111] text-[16px] font-semibold whitespace-nowrap">
                  Rs. 6000
                </td>
                <td className="p-4 text-[#111111] text-[16px] font-semibold whitespace-nowrap">
                  20
                </td>
                <td>
                  {" "}
                  <Image src={coinIcon} alt="Coin Icon" />
                </td>
              </tr>
              <tr className="hover:bg-gray-100">
                <td className="p-4 text-[#111111] text-[16px] font-semibold whitespace-nowrap">
                  7
                </td>
                <td className="p-4 text-[#111111] text-[16px] font-semibold whitespace-nowrap">
                  #7383
                </td>
                <td className="p-4 text-[#111111] text-[16px] font-semibold whitespace-nowrap">
                  29/Apr/2025, 10:30PM
                </td>
                <td className="p-4 text-[#111111] text-[16px] font-semibold whitespace-nowrap">
                  5
                </td>
                <td className="p-4 text-[#111111] text-[16px] font-semibold whitespace-nowrap">
                  Rs. 7000
                </td>
                <td className="p-4 text-[#111111] text-[16px] font-semibold whitespace-nowrap">
                  20
                </td>
                <td>
                  {" "}
                  <Image src={coinIcon} alt="Coin Icon" />
                </td>
              </tr>
              <tr className="bg-[#ECF0ED] hover:bg-gray-100">
                <td className="p-4 text-[#111111] text-[16px] font-semibold whitespace-nowrap">
                  8
                </td>
                <td className="p-4 text-[#111111] text-[16px] font-semibold whitespace-nowrap">
                  #0984
                </td>
                <td className="p-4 text-[#111111] text-[16px] font-semibold">
                  29/Apr/2025, 10:30PM
                </td>
                <td className="p-4 text-[#111111] text-[16px] font-semibold whitespace-nowrap">
                  4
                </td>
                <td className="p-4 text-[#111111] text-[16px] font-semibold whitespace-nowrap">
                  Rs. 8000
                </td>
                <td className="p-4 text-[#111111] text-[16px] font-semibold whitespace-nowrap">
                  20
                </td>
                <td>
                  {" "}
                  <Image src={coinIcon} alt="Coin Icon" />
                </td>
              </tr>
              <tr className="hover:bg-gray-100">
                <td className="p-4 text-[#111111] text-[16px] font-semibold whitespace-nowrap">
                  9
                </td>
                <td className="p-4 text-[#111111] text-[16px] font-semibold whitespace-nowrap">
                  #9840
                </td>
                <td className="p-4 text-[#111111] text-[16px] font-semibold">
                  29/Apr/2025, 10:30PM
                </td>
                <td className="p-4 text-[#111111] text-[16px] font-semibold whitespace-nowrap">
                  2
                </td>
                <td className="p-4 text-[#111111] text-[16px] font-semibold whitespace-nowrap">
                  Rs. 9000
                </td>
                <td className="p-4 text-[#111111] text-[16px] font-semibold whitespace-nowrap">
                  20
                </td>
                <td>
                  {" "}
                  <Image src={coinIcon} alt="Coin Icon" />
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
      {/* table end */}
    </div>
  );
};

export default overview;
