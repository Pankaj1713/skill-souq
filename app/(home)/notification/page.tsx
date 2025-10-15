"use client";

import React from 'react'
import Image from 'next/image';
import deleteIcon from "../../../public/delete-icon.svg"
import useTranslation from "@/hooks/useTranslation";

function MyComponent() {
  <><Image src={deleteIcon} alt="Delete Icon" /></>
}
const page = () => {
    const { t } = useTranslation();

  return (

    <div className="container mx-auto px-4 md:px-6 xl:px-0 my-20 lg:my-24 lg:w-[650px]">
      <div className="flex space-x-3">
        <div className="flex-1">
          <h4 className="text-[24px] font-medium">{t('UPDATE.NOTIFICATION_PAGE.NOTIFICATION')}</h4>
        </div>
        <div>
          <button className="text-base font-medium text-[#0F431F] underline transition-colors duration-300 hover:text-black">{t('UPDATE.NOTIFICATION_PAGE.CLEAR_ALL')}</button>
        </div>
      </div>
      <div className="overflow-x-auto">
        <div className="mt-4 space-x-2 rtl:space-x-reverse w-[600px]">
          <button className="rounded border border-[#0F431F] bg-[#0F431F] text-base text-white px-4 py-0.5 font-semibold hover:bg-primary/90 transition-colors duration-300">{t('UPDATE.NOTIFICATION_PAGE.ALL')}</button>
          <button className="rounded border border-[#0F431F] text-base text-[#0F431F] px-4 py-0.5 font-semibold hover:border-black hover:text-black transition-colors duration-300">{t('UPDATE.NOTIFICATION_PAGE.LIKES')}</button>
          <button className="rounded border border-[#0F431F] text-base text-[#0F431F] px-4 py-0.5 font-semibold hover:border-black hover:text-black transition-colors duration-300">{t('UPDATE.NOTIFICATION_PAGE.REVIEWS')}</button>
          <button className="rounded border border-[#0F431F] text-base text-[#0F431F] px-4 py-0.5 font-semibold hover:border-black hover:text-black transition-colors duration-300">{t('UPDATE.NOTIFICATION_PAGE.COURSE_PUBLISHED')}</button>
          <button className="rounded border border-[#0F431F] text-base text-[#0F431F] px-4 py-0.5 font-semibold hover:border-black hover:text-black transition-colors duration-300">{t('UPDATE.NOTIFICATION_PAGE.COURSE_PURCHASED')}</button>
        </div>
      </div>
      <div className="flex space-x-3 mt-4">
        <div className="flex-1">
          <h4 className="text-lg font-bold mb-4">{t('UPDATE.NOTIFICATION_PAGE.UNREAD_NOTIFICATION')}</h4>
        </div>
        <div>
          <button className="text-base font-medium text-[#0F431F] underline transition-colors duration-300 hover:text-black">{t('UPDATE.NOTIFICATION_PAGE.MARK_ALL_AS_READ')}</button>
        </div>
      </div>

      <div className="space-y-4">
        <div className="flex border rounded-[12px] p-[20px] items-center gap-3">
          <div className="flex-1 space-y-2">
            <h6 className="text-base text-[#111111] font-semibold">Lorem ipsum dolor sit amet.</h6>
            <p className="text-sm text-[#696E6A] font-semibold">Duis ultrices porta tortor tristique tristique.</p>
            <span className="text-[12px] text-[#696E6A] block">10:00 AM</span>
          </div>
          <div>
            <button className="w-10 h-10 rounded-full inline-flex justify-center transition-colors duration-300 hover:bg-red-200">
              <Image src={deleteIcon} alt="Delete Icon" />
            </button>
          </div>
        </div>

        <div className="flex border rounded-[12px] p-[20px] items-center gap-3">
          <div className="flex-1 space-y-2">
            <h6 className="text-base text-[#111111] font-semibold">Lorem ipsum dolor sit amet.</h6>
            <p className="text-sm text-[#696E6A] font-semibold">Duis ultrices porta tortor tristique tristique.</p>
            <span className="text-[12px] text-[#696E6A] block">10:00 AM</span>
          </div>
          <div>
            <button className="w-10 h-10 rounded-full inline-flex justify-center transition-colors duration-300 hover:bg-red-200">
              <Image src={deleteIcon} alt="Delete Icon" />
            </button>
          </div>
        </div>

        <div className="flex border rounded-[12px] p-[20px] items-center gap-3">
          <div className="flex-1 space-y-2">
            <h6 className="text-base text-[#111111] font-semibold">Lorem ipsum dolor sit amet.</h6>
            <p className="text-sm text-[#696E6A] font-semibold">Duis ultrices porta tortor tristique tristique.</p>
            <span className="text-[12px] text-[#696E6A] block">10:00 AM</span>
          </div>
          <div>
            <button className="w-10 h-10 rounded-full inline-flex justify-center transition-colors duration-300 hover:bg-red-200">
              <Image src={deleteIcon} alt="Delete Icon" />
            </button>
          </div>
        </div>
      </div>

      <div className="flex space-x-3 mb-3 mt-6">
        <div className="flex-1">
          <h4 className="text-lg font-bold mb-1">{t('UPDATE.NOTIFICATION_PAGE.PREVIOUS_NOTIFICATION')}</h4>
        </div>
      </div>

      <div className="space-y-4">
        <div className="flex border rounded-[12px] p-[20px] items-center gap-3">
          <div className="flex-1 space-y-2">
            <h6 className="text-base text-[#111111] font-semibold">Lorem ipsum dolor sit amet.</h6>
            <p className="text-sm text-[#696E6A] font-semibold">Duis ultrices porta tortor tristique tristique.</p>
            <span className="text-[12px] text-[#696E6A] block">10:00 AM</span>
          </div>
          <div>
            <button className="w-10 h-10 rounded-full inline-flex justify-center transition-colors duration-300 hover:bg-red-200">
              <Image src={deleteIcon} alt="Delete Icon" />
            </button>
          </div>
        </div>

        <div className="flex border rounded-[12px] p-[20px] items-center gap-3">
          <div className="flex-1 space-y-2">
            <h6 className="text-base text-[#111111] font-semibold">Lorem ipsum dolor sit amet.</h6>
            <p className="text-sm text-[#696E6A] font-semibold">Duis ultrices porta tortor tristique tristique.</p>
            <span className="text-[12px] text-[#696E6A] block">10:00 AM</span>
          </div>
          <div>
            <button className="w-10 h-10 rounded-full inline-flex justify-center transition-colors duration-300 hover:bg-red-200">
              <Image src={deleteIcon} alt="Delete Icon" />
            </button>
          </div>
        </div>

        <div className="flex border rounded-[12px] p-[20px] items-center gap-3">
          <div className="flex-1 space-y-2">
            <h6 className="text-base text-[#111111] font-semibold">Lorem ipsum dolor sit amet.</h6>
            <p className="text-sm text-[#696E6A] font-semibold">Duis ultrices porta tortor tristique tristique.</p>
            <span className="text-[12px] text-[#696E6A] block">10:00 AM</span>
          </div>
          <div>
            <button className="w-10 h-10 rounded-full inline-flex justify-center transition-colors duration-300 hover:bg-red-200">
              <Image src={deleteIcon} alt="Delete Icon" />
            </button>
          </div>
        </div>
      </div>
    </div>

  )
}

export default page