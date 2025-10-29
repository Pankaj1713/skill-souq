"use client";

import React from 'react'
import Image from 'next/image';
import COURSES from "@/components/common/common";
import CourseCard from "@/components/card/CourseCard";
import walletIcon from "../../../public/wallet-icon.svg"
import useTranslation from "@/hooks/useTranslation";


const page = () => {
    const { t } = useTranslation();

  return (
    <div className="container mx-auto px-4 md:px-6 xl:px-0 my-20">
      <h4 className="text-[24px] font-medium mb-7 font-pepi">{t('UPDATE.SHOPPING_CART_PAGE.HEADING')}</h4>

      <div className="grid grid-cols-1 lg:grid-cols-[55%_45%] xl:grid-cols-[70%_30%] mb-[50px] gap-4">
        {/* left section start */}
        <div>
          {/* horizontal card start */}
          <div className="list-card rounded-xl border grid grid-cols-1 xl:grid-cols-[40%_60%] mb-5">
            <img src="/heroSection/heroImage.png" alt="Artificial Intelligence in Project Management" className="w-full h-[200px] object-cover border-r rounded-md" />
            <div className="p-4 h-[200px] flex flex-col justify-between">
              <div>
                <h3 className="font-semibold text-lg">{t('UPDATE.SHOPPING_CART_PAGE.ARTIFICIAL_INTELLIGENCE_IN_PROJECT_MANAGEMENT')}</h3>
                <p className="text-textGray text-sm mt-2">{t('UPDATE.SHOPPING_CART_PAGE.DANIEL_BOURKE')}</p>
                <p className="text-primary text-lg font-semibold mt-2">{t('UPDATE.SHOPPING_CART_PAGE.RS2685')}</p>
              </div>
              <div className="flex space-x-6">
                <div>
                  <button className="font-bold text-[#0F431F] underline">{t('UPDATE.SHOPPING_CART_PAGE.REMOVE')}</button>
                </div>
                <div>
                  <button className="font-bold text-[#0F431F] underline">{t('UPDATE.SHOPPING_CART_PAGE.ADD_TO_WISHLIST')}</button>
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
                <h3 className="font-semibold text-lg">{t('UPDATE.SHOPPING_CART_PAGE.ARTIFICIAL_INTELLIGENCE_IN_PROJECT_MANAGEMENT')}</h3>
                <p className="text-textGray text-sm mt-2">{t('UPDATE.SHOPPING_CART_PAGE.DANIEL_BOURKE')}</p>
                <p className="text-primary text-lg font-semibold mt-2">{t('UPDATE.SHOPPING_CART_PAGE.RS2685')}</p>
              </div>
              <div className="flex space-x-6">
                <div>
                  <button className="font-bold text-[#0F431F] underline">{t('UPDATE.SHOPPING_CART_PAGE.REMOVE')}</button>
                </div>
                <div>
                  <button className="font-bold text-[#0F431F] underline">{t('UPDATE.SHOPPING_CART_PAGE.ADD_TO_WISHLIST')}</button>
                </div>
              </div>
            </div>
          </div>
          {/* Repeat card 3 */}
          <div className="list-card rounded-xl border grid grid-cols-1 xl:grid-cols-[40%_60%] mb-5">
            <img src="/heroSection/heroImage.png" alt="Artificial Intelligence in Project Management" className="w-full h-[200px] object-cover border-r rounded-md" />
            <div className="p-4 h-[200px] flex flex-col justify-between">
              <div>
                <h3 className="font-semibold text-lg">{t('UPDATE.SHOPPING_CART_PAGE.ARTIFICIAL_INTELLIGENCE_IN_PROJECT_MANAGEMENT')}</h3>
                <p className="text-textGray text-sm mt-2">{t('UPDATE.SHOPPING_CART_PAGE.DANIEL_BOURKE')}</p>
                <p className="text-primary text-lg font-semibold mt-2">{t('UPDATE.SHOPPING_CART_PAGE.RS2685')}</p>
              </div>
              <div className="flex space-x-6">
                <div>
                  <button className="font-bold text-[#0F431F] underline">{t('UPDATE.SHOPPING_CART_PAGE.REMOVE')}</button>
                </div>
                <div>
                  <button className="font-bold text-[#0F431F] underline">{t('UPDATE.SHOPPING_CART_PAGE.ADD_TO_WISHLIST')}</button>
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
              <p className="text-sm">{t('UPDATE.SHOPPING_CART_PAGE.TOTAL')}</p>
              <p className="text-lg font-bold">{t('UPDATE.SHOPPING_CART_PAGE.RS_8055')}</p>
            </div>

            {/* Coins Section */}
            <div className="space-y-2">
              <label className="flex items-center space-x-2 rtl:space-x-reverse">
                <input type="checkbox" className="accent-white w-4 h-4" />
                <span className="text-sm">
                  {t('UPDATE.SHOPPING_CART_PAGE.USE')} <strong className="font-bold">{t('UPDATE.SHOPPING_CART_PAGE.20_COINS')}</strong> {t('UPDATE.SHOPPING_CART_PAGE.AND_PAY')} <strong className="font-bold">{t('UPDATE.SHOPPING_CART_PAGE.RS_8000')}</strong>
                </span>
              </label>
              <input
                type="text"
                placeholder={t('UPDATE.SHOPPING_CART_PAGE.COINS_PLACEHOLDER')}
                className="w-full text-sm py-3 px-4 h-[50px] rounded-md bg-[#0A3A19] placeholder-[#696E6A] text-white outline-none"
              />
              <div className="flex items-center text-sm space-x-2 rtl:space-x-reverse">
                <span>
                  <Image src={walletIcon} alt="wallet Icon" />
                </span>
                <span>{t('UPDATE.SHOPPING_CART_PAGE.AVAILABLE_BALANCE')}<strong>{t('UPDATE.SHOPPING_CART_PAGE.20_COINS')}</strong></span>
              </div>
            </div>

            {/* Checkout Button */}
            <button className="w-full bg-white text-[#0F431F] text-sm font-bold py-3 rounded-md flex items-center justify-center space-x-2 hover:bg-[#dff5e6] transition-colors duration-200">
              <span>{t('UPDATE.SHOPPING_CART_PAGE.PROCEED_TO_CHECKOUT')}</span>
              <span>
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M7.5 5L12.5 10L7.5 15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
            </button>

            <hr className="border-[#356143]" />

            {/* Promotions Section */}
            <div>
              <p className="text-center text-lg font-bold">{t('UPDATE.SHOPPING_CART_PAGE.PROMOTIONS')}</p>
              <div className="mt-3 flex">
                <input
                  type="text"
                  placeholder="Enter coupon"
                  className="flex-1 w-full text-sm py-3 px-4 h-[50px] rounded-tl-[5px] rounded-bl-[5px] rounded-tr-none rounded-br-none bg-[#0A3A19] placeholder-[#696E6A] text-white outline-none"
                />
                <button className="text-sm bg-[#0A3A19] px-4 rounded-r-md text-white font-semibold underline">{t('UPDATE.SHOPPING_CART_PAGE.APPLY')}</button>
              </div>
            </div>
          </div>
        </div>
        {/* right section end */}
      </div>

      {/* You might also like section start */}
      <div>
        <div className="flex space-x-3 mb-4">
          <div className="flex-1">
            <h4 className="text-[24px] font-medium font-pepi">{t('UPDATE.SHOPPING_CART_PAGE.YOU_MIGHT_ALSO_LIKE')}</h4>
          </div>
          <div>
            <button className="text-base font-bold text-[#0F431F]">{t('UPDATE.SHOPPING_CART_PAGE.SEE_ALL')}</button>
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