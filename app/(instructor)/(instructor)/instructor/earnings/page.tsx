import React from "react";
import Image from "next/image";

import filterIcon from "../../../../../public/fitler-icon.svg";
import coinIcon from "../../../../../public/coin-icon.svg";

const page = () => {
  return (
    <div className="container mx-auto px-4 md:px-6 xl:px-0 my-32">
      <div className="flex mb-5">
        <div className="flex-1">
          <h3 className="text-4xl text-[#111111] font-medium font-pepi">
            Earnings
          </h3>
        </div>
        <div>
          <a className="primary-button" href="javascript://">
            Withdraw Money
          </a>
        </div>
      </div>
      <div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 items-center">
          <div className="bg-[#BFA8FF] h-auto xl:h-[196px] p-4 rounded-[20px] flex items-center px-7">
            <div>
              <h3 className="text-[40px] text-[#111111] font-semibold font-pepi pt-3">
                30
              </h3>
              <p className="text-[20px] font-medium text-[#111111] mt-3">
                Total Earning
              </p>
            </div>
          </div>
          <div className="bg-[#FEE6C2] h-auto xl:h-[196px] p-4 rounded-[20px] flex items-center px-7">
            <div>
              <h3 className="text-[40px] text-[#111111] font-semibold font-pepi pt-3">
                Rs. 20,000
              </h3>
              <p className="text-[20px] font-medium text-[#111111] mt-3">
                Finance Courses Earning
              </p>
            </div>
          </div>
          <div className="bg-[#F0F752] h-auto xl:h-[196px] p-4 rounded-[20px] flex items-center px-7">
            <div>
              <h3 className="text-[40px] text-[#111111] font-semibold font-pepi pt-3">
                Rs. 10,000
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
          Users enrolled in the course (100)
        </h4>
        <div className="mb-6 mt-4 flex  gap-3">
          <div className="flex-1">
            <input
              type="text"
              placeholder="Search a course by name..."
              className="search-icon w-full h-[50px] px-10 py-2 text-sm  rounded-[5px] transition-colors duration-300 focus:outline-none  focus:border focus:border-primary text-[#111111] bg-[#F7F6F4]"
            />
          </div>
          <div>
            <a
              className="text-sm text-[#0F431F] font-bold rounded-[5px] gap-2 border border-[#0F431F] py-[14px] px-[20px] min-w-fit md:min-w-[120px] inline-flex items-center duration-300 transition-colors hover:border-[#000000] hover:text-[#000000]"
              href="javascript://"
            >
              <i>
                <Image src={filterIcon} alt="Filter Icon" />
              </i>
              <span className="hidden sm:block">Filter</span>
            </a>
          </div>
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
              <tr className="hover:bg-gray-100">
                <td className="p-4 text-[#111111] text-[16px] font-semibold whitespace-nowrap">
                  1
                </td>

                <td className="p-4 text-[#111111] text-[16px] font-semibold whitespace-nowrap">
                  Artificial Intelligence In Project Management
                </td>
                <td className="p-4 text-[#111111] text-[16px] font-semibold whitespace-nowrap">
                  Academic
                </td>

                <td className="p-4 text-[#111111] text-[16px] font-semibold whitespace-nowrap">
                  20
                </td>
                <td className="p-4 text-[#111111] text-[16px] font-semibold whitespace-nowrap">
                  Rs. 1000
                </td>
                <td>
                  <Image src={coinIcon} alt="Coin Icon" />
                </td>
              </tr>
              <tr className="bg-[#ECF0ED] hover:bg-gray-100">
                <td className="p-4 text-[#111111] text-[16px] font-semibold whitespace-nowrap">
                  2
                </td>

                <td className="p-4 text-[#111111] text-[16px] font-semibold">
                  Artificial Intelligence In Project Management
                </td>
                <td className="p-4 text-[#111111] text-[16px] font-semibold whitespace-nowrap">
                  Academic
                </td>

                <td className="p-4 text-[#111111] text-[16px] font-semibold whitespace-nowrap">
                  20
                </td>
                <td className="p-4 text-[#111111] text-[16px] font-semibold whitespace-nowrap">
                  Rs. 2000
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
                  Artificial Intelligence In Project Management
                </td>
                <td className="p-4 text-[#111111] text-[16px] font-semibold whitespace-nowrap">
                  Finance
                </td>

                <td className="p-4 text-[#111111] text-[16px] font-semibold whitespace-nowrap">
                  20
                </td>
                <td className="p-4 text-[#111111] text-[16px] font-semibold whitespace-nowrap">
                  Rs. 3000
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
                  Artificial Intelligence In Project Management
                </td>
                <td className="p-4 text-[#111111] text-[16px] font-semibold whitespace-nowrap">
                  Finance
                </td>

                <td className="p-4 text-[#111111] text-[16px] font-semibold whitespace-nowrap">
                  20
                </td>
                <td className="p-4 text-[#111111] text-[16px] font-semibold whitespace-nowrap">
                  Rs. 4000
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
                  Artificial Intelligence In Project Management
                </td>
                <td className="p-4 text-[#111111] text-[16px] font-semibold whitespace-nowrap">
                  Finance
                </td>

                <td className="p-4 text-[#111111] text-[16px] font-semibold whitespace-nowrap">
                  20
                </td>
                <td className="p-4 text-[#111111] text-[16px] font-semibold whitespace-nowrap">
                  Rs. 5000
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
                  Artificial Intelligence In Project Management
                </td>
                <td className="p-4 text-[#111111] text-[16px] font-semibold whitespace-nowrap">
                  Academic
                </td>

                <td className="p-4 text-[#111111] text-[16px] font-semibold whitespace-nowrap">
                  20
                </td>
                <td className="p-4 text-[#111111] text-[16px] font-semibold whitespace-nowrap">
                  Rs. 6000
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
                  Artificial Intelligence In Project Management
                </td>
                <td className="p-4 text-[#111111] text-[16px] font-semibold whitespace-nowrap">
                  Finance
                </td>

                <td className="p-4 text-[#111111] text-[16px] font-semibold whitespace-nowrap">
                  20
                </td>
                <td className="p-4 text-[#111111] text-[16px] font-semibold whitespace-nowrap">
                  Rs. 7000
                </td>
                <td>
                  {" "}
                  <Image src={coinIcon} alt="Coin Icon" />
                </td>
              </tr>
              <tr className="bg-[#ECF0ED] hover:bg-gray-100">
                <td className="p-4 text-[#111111] text-[16px] font-semibold whitespace-nowrap">
                  Academic
                </td>

                <td className="p-4 text-[#111111] text-[16px] font-semibold">
                  Artificial Intelligence In Project Management
                </td>
                <td className="p-4 text-[#111111] text-[16px] font-semibold whitespace-nowrap">
                  Finance
                </td>

                <td className="p-4 text-[#111111] text-[16px] font-semibold whitespace-nowrap">
                  20
                </td>
                <td className="p-4 text-[#111111] text-[16px] font-semibold whitespace-nowrap">
                  Rs. 8000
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

                <td className="p-4 text-[#111111] text-[16px] font-semibold">
                  Artificial Intelligence In Project Management
                </td>
                <td className="p-4 text-[#111111] text-[16px] font-semibold whitespace-nowrap">
                  Finance
                </td>

                <td className="p-4 text-[#111111] text-[16px] font-semibold whitespace-nowrap">
                  20
                </td>
                <td className="p-4 text-[#111111] text-[16px] font-semibold whitespace-nowrap">
                  Rs. 9000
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

export default page;
