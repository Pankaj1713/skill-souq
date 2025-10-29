"use client";

import React from 'react'
import useTranslation from "@/hooks/useTranslation";

import Image from 'next/image';
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import educatorThumbImg from "../../../../public/educator-thumb-img.png";
import Link from 'next/link';


const CourseEarning = ({ courseDetails }: any) => {
    const { t } = useTranslation();

  return (
    <div>
      <h4 className="text-2xl text-[#111111] font-medium font-pepi mb-5">Earning</h4>
          {/* table start */}
      <div>
        <div className="bg-white rounded-3xl overflow-x-auto border border-[#D6DCD8]">
          <table className="w-full border-collapse text-sm">
            <thead>
              <tr>
                <th className="bg-[#F4F4F4] text-sm text-[#696E6A] font-medium p-4 text-start whitespace-nowrap">{t('UPDATE.COURSE_EARNINGS.SR_NO')}</th>
                <th className="bg-[#F4F4F4] text-sm text-[#696E6A] font-medium p-4 text-start whitespace-nowrap">{t('UPDATE.COURSE_EARNINGS.STUDENT_NAME')}</th>
                <th className="bg-[#F4F4F4] text-sm text-[#696E6A] font-medium p-4 text-start whitespace-nowrap">{t('UPDATE.COURSE_EARNINGS.DATE_AND_TIME')}</th>
                <th className="bg-[#F4F4F4] text-sm text-[#696E6A] font-medium p-4 text-start whitespace-nowrap">{t('UPDATE.COURSE_EARNINGS.TOTAL_EARNING')}</th>
              </tr>
            </thead>
            <tbody>
              <tr className="hover:bg-gray-100">
                <td className="p-4 text-[#111111] text-[16px] font-semibold whitespace-nowrap">1</td>
                <td>
                  <div className="flex gap-2 items-center px-4">
                    <span className="w-[24px] h-[24px] rounded-full bg-[#D9D9D9]"></span>
                    <p className="text-[#111111] text-[16px] font-semibold whitespace-nowrap">John Doe</p>
                  </div>
                </td>
                <td className="p-4 text-[#111111] text-[16px] font-semibold whitespace-nowrap">29/Apr/2025, 10:30PM, 10:30PM</td>
                <td className="p-4 text-[#111111] text-[16px] font-semibold whitespace-nowrap">Rs. 1000</td>

              </tr>
              <tr className="bg-[#ECF0ED] hover:bg-gray-100">
                <td className="p-4 text-[#111111] text-[16px] font-semibold whitespace-nowrap">2</td>
                 <td>
                  <div className="flex gap-2 items-center px-4">
                    <span className="w-[24px] h-[24px] rounded-full bg-[#D9D9D9]"></span>
                    <p className="text-[#111111] text-[16px] font-semibold whitespace-nowrap">John Doe</p>
                  </div>
                </td>
                <td className="p-4 text-[#111111] text-[16px] font-semibold whitespace-nowrap">29/Apr/2025, 10:30PM, 10:30PM</td>
                
                <td className="p-4 text-[#111111] text-[16px] font-semibold whitespace-nowrap">Rs. 1000</td>

              </tr>
              <tr className="hover:bg-gray-100">
                <td className="p-4 text-[#111111] text-[16px] font-semibold whitespace-nowrap">3</td>
                 <td>
                  <div className="flex gap-2 items-center px-4">
                    <span className="w-[24px] h-[24px] rounded-full bg-[#D9D9D9]"></span>
                    <p className="text-[#111111] text-[16px] font-semibold whitespace-nowrap">John Doe</p>
                  </div>
                </td>
                <td className="p-4 text-[#111111] text-[16px] font-semibold whitespace-nowrap">29/Apr/2025, 10:30PM, 10:30PM</td>
                 
                <td className="p-4 text-[#111111] text-[16px] font-semibold whitespace-nowrap">Rs. 2000</td>

              </tr>
              <tr className="bg-[#ECF0ED] hover:bg-gray-100">
                <td className="p-4 text-[#111111] text-[16px] font-semibold whitespace-nowrap">4</td>
                 <td>
                  <div className="flex gap-2 items-center px-4">
                    <span className="w-[24px] h-[24px] rounded-full bg-[#D9D9D9]"></span>
                    <p className="text-[#111111] text-[16px] font-semibold whitespace-nowrap">John Doe</p>
                  </div>
                </td>
                <td className="p-4 text-[#111111] text-[16px] font-semibold whitespace-nowrap">29/Apr/2025, 10:30PM</td>
                 
                <td className="p-4 text-[#111111] text-[16px] font-semibold whitespace-nowrap">Rs. 5000</td>

              </tr>
              <tr className="hover:bg-gray-100">
                <td className="p-4 text-[#111111] text-[16px] font-semibold whitespace-nowrap">5</td>
                 <td>
                  <div className="flex gap-2 items-center px-4">
                    <span className="w-[24px] h-[24px] rounded-full bg-[#D9D9D9]"></span>
                    <p className="text-[#111111] text-[16px] font-semibold whitespace-nowrap">John Doe</p>
                  </div>
                </td>
                <td className="p-4 text-[#111111] text-[16px] font-semibold whitespace-nowrap">29/Apr/2025, 10:30PM</td>
                 
                <td className="p-4 text-[#111111] text-[16px] font-semibold whitespace-nowrap">Rs. 1000</td>

              </tr>
              <tr className="bg-[#ECF0ED] hover:bg-gray-100">
                <td className="p-4 text-[#111111] text-[16px] font-semibold whitespace-nowrap">6</td>
                 <td>
                  <div className="flex gap-2 items-center px-4">
                    <span className="w-[24px] h-[24px] rounded-full bg-[#D9D9D9]"></span>
                    <p className="text-[#111111] text-[16px] font-semibold whitespace-nowrap">John Doe</p>
                  </div>
                </td>
                <td className="p-4 text-[#111111] text-[16px] font-semibold whitespace-nowrap">29/Apr/2025, 10:30PM</td>
                
                <td className="p-4 text-[#111111] text-[16px] font-semibold whitespace-nowrap">Rs. 1000</td>

              </tr>
              <tr className="hover:bg-gray-100">
                <td className="p-4 text-[#111111] text-[16px] font-semibold whitespace-nowrap">7</td>
                 <td>
                  <div className="flex gap-2 items-center px-4">
                    <span className="w-[24px] h-[24px] rounded-full bg-[#D9D9D9]"></span>
                    <p className="text-[#111111] text-[16px] font-semibold whitespace-nowrap">John Doe</p>
                  </div>
                </td>
                <td className="p-4 text-[#111111] text-[16px] font-semibold whitespace-nowrap">29/Apr/2025, 10:30PM</td>
                <td className="p-4 text-[#111111] text-[16px] font-semibold whitespace-nowrap">Rs. 3000</td>
              </tr>
              <tr className="bg-[#ECF0ED] hover:bg-gray-100">
                <td className="p-4 text-[#111111] text-[16px] font-semibold whitespace-nowrap">8</td>
                 <td>
                  <div className="flex gap-2 items-center px-4">
                    <span className="w-[24px] h-[24px] rounded-full bg-[#D9D9D9]"></span>
                    <p className="text-[#111111] text-[16px] font-semibold whitespace-nowrap">John Doe</p>
                  </div>
                </td>
                <td className="p-4 text-[#111111] text-[16px] font-semibold whitespace-nowrap">29/Apr/2025, 10:30PM</td>
                <td className="p-4 text-[#111111] text-[16px] font-semibold whitespace-nowrap">Rs. 2500</td>
              </tr>
              <tr className="hover:bg-gray-100">
                <td className="p-4 text-[#111111] text-[16px] font-semibold whitespace-nowrap">9</td>
                 <td>
                  <div className="flex gap-2 items-center px-4">
                    <span className="w-[24px] h-[24px] rounded-full bg-[#D9D9D9]"></span>
                    <p className="text-[#111111] text-[16px] font-semibold whitespace-nowrap">John Doe</p>
                  </div>
                </td>
                <td className="p-4 text-[#111111] text-[16px] font-semibold whitespace-nowrap">29/Apr/2025, 10:30PM</td>
                <td className="p-4 text-[#111111] text-[16px] font-semibold whitespace-nowrap">Rs. 3500</td>

              </tr>
            </tbody>
          </table>
        </div>
      </div>
      {/* table end */}
    </div>
  )
}

export default CourseEarning