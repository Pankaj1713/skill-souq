"use client";

import React, { useState } from "react";

import Image from "next/image";
import coinIcon from "../../../public/coin-icon.svg";
import BackButtton from "@/components/auth/BackButtton";

const overview = () => {
  const [FollowingTotal, setFollowingTotal] = useState(false);
  return (
    <div>
      <h2 className="hidden sm:block capitalize text-2xl text-[#111111]	font-medium font-pep mb-6 mt-4">Wallet</h2>
      <BackButtton title="Wallet"/>

      {/* coin card start */}

      <div className="flex flex-col sm:flex-row items-start  sm:items-start border border-[#D6DCD8] rounded-[10px] p-5 gap-5">
        <div className="flex-1 w-full md:w-auto text-center sm:text-start">
          <h6 className="text-base text-[#696E6A] font-semibold">
            Available coins to gift:-
          </h6>
          <div className="flex items-center justify-center sm:justify-start space-x-2 rtl:space-x-reverse mt-1">
            <div>
              <Image src={coinIcon} alt="Coin Icon" />
            </div>
            <p className="text-2xl font-semibold text-[#111111]">100</p>
          </div>
        </div>

        <div className="w-full sm:w-auto">
          <button className="primary-button w-full sm:w-auto">
            Buy More Coins
          </button>
        </div>
      </div>
      {/* coin card end */}

      {/* table start */}
      <div className="mt-8">
        <h4 className="text-lg text-[#111111] font-semibold mb-3">
          Transaction History
        </h4>
        <div className="bg-white rounded-3xl overflow-x-auto border border-[#D6DCD8]">
          <table className="w-full border-collapse text-sm">
            <thead>
              <tr>
                <th className="bg-[#F4F4F4] text-sm text-[#696E6A] font-medium p-4 text-start whitespace-nowrap">
                  Sr. no.
                </th>
                <th className="bg-[#F4F4F4] text-sm text-[#696E6A] font-medium p-4 text-start whitespace-nowrap">
                  Date
                </th>
                <th className="bg-[#F4F4F4] text-sm text-[#696E6A] font-medium p-4 text-start whitespace-nowrap">
                  Status
                </th>
                <th className="bg-[#F4F4F4] text-sm text-[#696E6A] font-medium p-4 text-start whitespace-nowrap">
                  Credited by/debited for
                </th>
                <th className="bg-[#F4F4F4] text-sm text-[#696E6A] font-medium p-4 text-start whitespace-nowrap">
                  Coins
                </th>
              </tr>
            </thead>
            <tbody>
              <tr className="hover:bg-gray-100">
                <td className="p-4 text-[#111111] text-[16px] font-semibold whitespace-nowrap">
                  1
                </td>
                <td className="p-4 text-[#111111] text-[16px] font-semibold whitespace-nowrap">
                  29/Apr/2025
                </td>
                <td className="p-4 text-[#111111] text-[16px] font-semibold whitespace-nowrap">
                  <span className="px-3 py-1 rounded text-sm font-medium tracking-wide bg-[#0F431F] text-white whitespace-nowrap">
                    Credited
                  </span>
                </td>
                <td className="p-4 text-[#111111] text-[16px] font-semibold whitespace-nowrap">
                  Gifted
                </td>
                <td className="p-4 text-[#111111] text-[16px] font-semibold whitespace-nowrap">
                  20
                </td>
              </tr>
              <tr className="bg-[#ECF0ED] hover:bg-gray-100">
                <td className="p-4 text-[#111111] text-[16px] font-semibold whitespace-nowrap">
                  2
                </td>
                <td className="p-4 text-[#111111] text-[16px] font-semibold whitespace-nowrap">
                  29/Apr/2025
                </td>
                <td className="p-4 text-[#111111] text-[16px] font-semibold">
                  <span className="px-3 py-1 rounded text-sm font-medium tracking-wide bg-[#0F431F] text-white whitespace-nowrap">
                    Credited
                  </span>
                </td>
                <td className="p-4 text-[#111111] text-[16px] font-semibold whitespace-nowrap">
                  Buy
                </td>
                <td className="p-4 text-[#111111] text-[16px] font-semibold whitespace-nowrap">
                  20
                </td>
              </tr>
              <tr className="hover:bg-gray-100">
                <td className="p-4 text-[#111111] text-[16px] font-semibold whitespace-nowrap">
                  3
                </td>
                <td className="p-4 text-[#111111] text-[16px] font-semibold whitespace-nowrap">
                  29/Apr/2025
                </td>
                <td className="p-4 text-[#111111] text-[16px] font-semibold whitespace-nowrap">
                  <span className="px-3 py-1 rounded text-sm font-medium tracking-wide bg-[#FF4242] text-white whitespace-nowrap">
                    Debited
                  </span>
                </td>
                <td className="p-4 text-[#111111] text-[16px] font-semibold whitespace-nowrap">
                  Course purchase
                </td>
                <td className="p-4 text-[#111111] text-[16px] font-semibold whitespace-nowrap">
                  20
                </td>
              </tr>
              <tr className="bg-[#ECF0ED] hover:bg-gray-100">
                <td className="p-4 text-[#111111] text-[16px] font-semibold whitespace-nowrap">
                  4
                </td>
                <td className="p-4 text-[#111111] text-[16px] font-semibold whitespace-nowrap">
                  29/Apr/2025
                </td>
                <td className="p-4 text-[#111111] text-[16px] font-semibold whitespace-nowrap">
                  <span className="px-3 py-1 rounded text-sm font-medium tracking-wide bg-[#0F431F] text-white whitespace-nowrap">
                    Credited
                  </span>
                </td>
                <td className="p-4 text-[#111111] text-[16px] font-semibold whitespace-nowrap">
                  Buy
                </td>
                <td className="p-4 text-[#111111] text-[16px] font-semibold whitespace-nowrap">
                  20
                </td>
              </tr>
              <tr className="hover:bg-gray-100">
                <td className="p-4 text-[#111111] text-[16px] font-semibold whitespace-nowrap">
                  5
                </td>
                <td className="p-4 text-[#111111] text-[16px] font-semibold whitespace-nowrap">
                  29/Apr/2025
                </td>
                <td className="p-4 text-[#111111] text-[16px] font-semibold whitespace-nowrap">
                  <span className="px-3 py-1 rounded text-sm font-medium tracking-wide bg-[#FF4242] text-white whitespace-nowrap">
                    Debited
                  </span>
                </td>
                <td className="p-4 text-[#111111] text-[16px] font-semibold whitespace-nowrap">
                  Course purchase
                </td>
                <td className="p-4 text-[#111111] text-[16px] font-semibold whitespace-nowrap">
                  20
                </td>
              </tr>
              <tr className="bg-[#ECF0ED] hover:bg-gray-100">
                <td className="p-4 text-[#111111] text-[16px] font-semibold whitespace-nowrap">
                  6
                </td>
                <td className="p-4 text-[#111111] text-[16px] font-semibold whitespace-nowrap">
                  29/Apr/2025
                </td>
                <td className="p-4 text-[#111111] text-[16px] font-semibold whitespace-nowrap">
                  <span className="px-3 py-1 rounded text-sm font-medium tracking-wide bg-[#FF4242] text-white whitespace-nowrap">
                    Debited
                  </span>
                </td>
                <td className="p-4 text-[#111111] text-[16px] font-semibold whitespace-nowrap">
                  Course purchase
                </td>
                <td className="p-4 text-[#111111] text-[16px] font-semibold whitespace-nowrap">
                  20
                </td>
              </tr>
              <tr className="hover:bg-gray-100">
                <td className="p-4 text-[#111111] text-[16px] font-semibold whitespace-nowrap">
                  7
                </td>
                <td className="p-4 text-[#111111] text-[16px] font-semibold whitespace-nowrap">
                  29/Apr/2025
                </td>
                <td className="p-4 text-[#111111] text-[16px] font-semibold whitespace-nowrap">
                  <span className="px-3 py-1 rounded text-sm font-medium tracking-wide bg-[#0F431F] text-white whitespace-nowrap">
                    Credited
                  </span>
                </td>
                <td className="p-4 text-[#111111] text-[16px] font-semibold whitespace-nowrap">
                  Buy
                </td>
                <td className="p-4 text-[#111111] text-[16px] font-semibold whitespace-nowrap">
                  20
                </td>
              </tr>
              <tr className="bg-[#ECF0ED] hover:bg-gray-100">
                <td className="p-4 text-[#111111] text-[16px] font-semibold whitespace-nowrap">
                  8
                </td>
                <td className="p-4 text-[#111111] text-[16px] font-semibold whitespace-nowrap">
                  29/Apr/2025
                </td>
                <td className="p-4 text-[#111111] text-[16px] font-semibold">
                  <span className="px-3 py-1 rounded text-sm font-medium tracking-wide bg-[#0F431F] text-white whitespace-nowrap">
                    Credited
                  </span>
                </td>
                <td className="p-4 text-[#111111] text-[16px] font-semibold whitespace-nowrap">
                  Gifted
                </td>
                <td className="p-4 text-[#111111] text-[16px] font-semibold whitespace-nowrap">
                  20
                </td>
              </tr>
              <tr className="hover:bg-gray-100">
                <td className="p-4 text-[#111111] text-[16px] font-semibold whitespace-nowrap">
                  9
                </td>
                <td className="p-4 text-[#111111] text-[16px] font-semibold whitespace-nowrap">
                  29/Apr/2025
                </td>
                <td className="p-4 text-[#111111] text-[16px] font-semibold">
                  <span className="px-3 py-1 rounded text-sm font-medium tracking-wide bg-[#0F431F] text-white whitespace-nowrap">
                    Credited
                  </span>
                </td>
                <td className="p-4 text-[#111111] text-[16px] font-semibold whitespace-nowrap">
                  Gifted
                </td>
                <td className="p-4 text-[#111111] text-[16px] font-semibold whitespace-nowrap">
                  20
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
