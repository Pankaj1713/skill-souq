"use client";

import React from 'react'
import Image from 'next/image';
import COURSES from "@/components/common/common";
import CourseCard from "@/components/card/CourseCard"; 
import coinIcon from "../../../public/coin-icon-3.svg"
import useTranslation from "@/hooks/useTranslation";

const page = () => {
    const { t } = useTranslation();

  return (
    <div className="container mx-auto px-4 md:px-6 xl:px-0 my-20">
      <h4 className="text-[24px] font-medium mb-7 font-pepi">{t('UPDATE.HOME_ORDER_HISTORY_PAGE.ORDER_HISTORY')} (#4532)</h4>

      <div className="grid grid-cols-1 lg:grid-cols-[55%_45%] xl:grid-cols-[70%_30%] mb-[50px] gap-4">
        {/* left section start */}
        <div>
          {/* horizontal card start */}
          <div className="list-card rounded-xl border grid grid-cols-1 xl:grid-cols-[40%_60%] mb-5">
            <img src="/heroSection/heroImage.png" alt="Artificial Intelligence in Project Management" className="w-full h-[200px] object-cover border-r rounded-md" />
            <div className="p-4 h-[200px] flex flex-col justify-between">
              <div>
                <h3 className="font-semibold text-lg">Artificial Intelligence in Project Management</h3>
                <p className="text-textGray text-sm mt-2">Daniel Bourke</p>
                <p className="text-primary text-lg font-semibold mt-2">Rs 2,685</p>
              </div>
              <div className="flex space-x-6">
                <div>
                  <button className="font-bold text-[#0F431F] underline">Remove</button>
                </div>
                <div>
                  <button className="font-bold text-[#0F431F] underline">Add to wishlist</button>
                </div>
              </div>
            </div>
          </div>
          {/* horizontal card end */}
          {/* Repeat card 2 */}
          <div className="list-card rounded-xl border grid grid-cols-1 xl:grid-cols-[40%_60%] mb-5">
            <img src="/heroSection/heroImage.png" alt="Artificial Intelligence in Project Management" className="w-full h-[200px] object-cover border-r rounded-md" />
            <div className="p-4 h-[200px] flex flex-col justify-between">
              <div>
                <h3 className="font-semibold text-lg">Artificial Intelligence in Project Management</h3>
                <p className="text-textGray text-sm mt-2">Daniel Bourke</p>
                <p className="text-primary text-lg font-semibold mt-2">Rs 2,685</p>
              </div>
              <div className="flex space-x-6">
                <div>
                  <button className="font-bold text-[#0F431F] underline">Remove</button>
                </div>
                <div>
                  <button className="font-bold text-[#0F431F] underline">Add to wishlist</button>
                </div>
              </div>
            </div>
          </div>
          {/* Repeat card 3 */}
          <div className="list-card rounded-xl border grid grid-cols-1 xl:grid-cols-[40%_60%] mb-5">
            <img src="/heroSection/heroImage.png" alt="Artificial Intelligence in Project Management" className="w-full h-[200px] object-cover border-r rounded-md" />
            <div className="p-4 h-[200px] flex flex-col justify-between">
              <div>
                <h3 className="font-semibold text-lg">Artificial Intelligence in Project Management</h3>
                <p className="text-textGray text-sm mt-2">Daniel Bourke</p>
                <p className="text-primary text-lg font-semibold mt-2">Rs 2,685</p>
              </div>
              <div className="flex space-x-6">
                <div>
                  <button className="font-bold text-[#0F431F] underline">Remove</button>
                </div>
                <div>
                  <button className="font-bold text-[#0F431F] underline">Add to wishlist</button>
                </div>
              </div>
            </div>
          </div>
          {/* horizontal card end */}
        </div>
        {/* left section end */}

        {/* right section start */}
        <div>
          <div className="bg-[#0F431F] text-white rounded-[10px] p-6 space-y-6 w-full">
            {/* Total Section */}
            <div>
              <p className="text-sm">Total Price</p>
              <p className="text-lg font-bold mt-2">Rs 8,055</p>
              <div className="flex gap-x-2 mt-3"><div><Image src={coinIcon} alt="wallet Icon" /></div><p className="text-sm "><strong>20</strong> coins used</p>  </div>
            </div>
 
          </div>
        </div>
        {/* right section end */}
      </div>

      {/* You might also like section start */}
      <div>
        <div className="flex space-x-3 mb-4">
          <div className="flex-1">
            <h4 className="text-[24px] font-medium font-pepi">{t('UPDATE.HOME_ORDER_HISTORY_PAGE.YOU_MIGHT_ALSO_LIKE')}</h4>
          </div>
          <div>
            <button className="text-base font-bold text-[#0F431F]">{t('UPDATE.HOME_ORDER_HISTORY_PAGE.SEE_ALL')}</button>
          </div>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-4 gap-6">
          {COURSES.map((course) => (
            <CourseCard course={course} key={course.id} link="/"/>
          ))}
        </div>
      </div>
      {/* You might also like section end */}
    </div>

  )
}

export default page