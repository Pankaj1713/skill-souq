"use client";

import React from 'react'
import Image from 'next/image';

import backArrow from "../../public/back-arrow-dark-icon.svg"
import useTranslation from "@/hooks/useTranslation";

function MyComponent() {
  <>
    <Image src={backArrow} alt="Back Icon" />
  </>
}

const page = () => {
    const { t } = useTranslation();

  return (

    <div>
      <div className="border-b border-b-#D6DCD8 pb-6 pt-10 mb-6">
        <div className="container mx-auto px-4 md:px-6 xl:px-0">
          <div className="flex flex-col sm:flex-row gap-5 justify-between items-center">
            <div className="flex gap-10 items-center">
              <div>
                <a href="" >
                  <Image className="rtl:scale-x-[-1]" src={backArrow} alt="Stat Fill Icon" />
                </a>
              </div>
              <div className="flex-1">
                <h3 className="text-[24px] text-[#111111] font-medium font-pepi">{t('UPDATE.INTERNET_GATEWAY_PAGE.MY_PC_INTERNET')}</h3>
                <p className="text-sm text-[#696E6A]">{t('UPDATE.INTERNET_GATEWAY_PAGE.GRADED_ASSIGNMENT')} 30 mins</p>
              </div>
            </div>
            <div>
              <p className="text-base text-[#696E6A]"><strong className="text-[#111111]">{t('UPDATE.INTERNET_GATEWAY_PAGE.DUE')}</strong> May 10, 11:59AM IST</p>
            </div>
          </div>
        </div>
      </div>
      <div className="container mx-auto px-4 md:px-6 xl:px-0">
        <div className=" flex flex-col gap-4">
          <div className="border border-[#D6DCD8] rounded-[12px] pt-8 px-8 pb-5">
            <div className="flex mb-6">
              <div className="flex-1">
                <h4 className="text-lg font-semibold text-[#111111]">Donec pellentesque mauris eget metus placerat, nec vehicula velit sollicitudin.</h4>
              </div>
              <div>
                <span className="text-sm font-semibold text-white bg-[#0F431F] py-[4px] px-[12px] rounded-[4px]">
                  1 point
                </span>
              </div>
            </div>

            <div>
              <label className="custom-radio-2">Praesent augue nibh, bibendum vel lorem vitae,
                <input type="radio" defaultChecked name="radio" />
                <span className="checkmark"></span>
              </label>
              <label className="custom-radio-2">Praesent augue nibh, bibendum vel lorem vitae,
                <input type="radio" name="radio" />
                <span className="checkmark"></span>
              </label>
              <label className="custom-radio-2">Praesent augue nibh, bibendum vel lorem vitae,
                <input type="radio" name="radio" />
                <span className="checkmark"></span>
              </label>
              <label className="custom-radio-2">Praesent augue nibh, bibendum vel lorem vitae,
                <input type="radio" name="radio" />
                <span className="checkmark"></span>
              </label>
            </div>
          </div>
          <div className="border border-[#D6DCD8] rounded-[12px] pt-8 px-8 pb-5">
            <div className="flex mb-6">
              <div className="flex-1">
                <h4 className="text-lg font-semibold text-[#111111]">Donec pellentesque mauris eget metus placerat, nec vehicula velit sollicitudin.</h4>
              </div>
              <div>
                <span className="text-sm font-semibold text-white bg-[#0F431F] py-[4px] px-[12px] rounded-[4px]">
                  1 point
                </span>
              </div>
            </div>

            <div>
              <label className="custom-radio-2">Praesent augue nibh, bibendum vel lorem vitae,
                <input type="radio" defaultChecked name="radio" />
                <span className="checkmark"></span>
              </label>
              <label className="custom-radio-2">Praesent augue nibh, bibendum vel lorem vitae,
                <input type="radio" name="radio" />
                <span className="checkmark"></span>
              </label>
              <label className="custom-radio-2">Praesent augue nibh, bibendum vel lorem vitae,
                <input type="radio" name="radio" />
                <span className="checkmark"></span>
              </label>
              <label className="custom-radio-2">Praesent augue nibh, bibendum vel lorem vitae,
                <input type="radio" name="radio" />
                <span className="checkmark"></span>
              </label>
            </div>
          </div>
          <div className="border border-[#D6DCD8] rounded-[12px] pt-8 px-8 pb-5">
            <div className="flex mb-6">
              <div className="flex-1">
                <h4 className="text-lg font-semibold text-[#111111]">Donec pellentesque mauris eget metus placerat, nec vehicula velit sollicitudin.</h4>
              </div>
              <div>
                <span className="text-sm font-semibold text-white bg-[#0F431F] py-[4px] px-[12px] rounded-[4px]">
                  1 point
                </span>
              </div>
            </div>

            <div>
              <label className="custom-radio-2">Praesent augue nibh, bibendum vel lorem vitae,
                <input type="radio" defaultChecked name="radio" />
                <span className="checkmark"></span>
              </label>
              <label className="custom-radio-2">Praesent augue nibh, bibendum vel lorem vitae,
                <input type="radio" name="radio" />
                <span className="checkmark"></span>
              </label>
              <label className="custom-radio-2">Praesent augue nibh, bibendum vel lorem vitae,
                <input type="radio" name="radio" />
                <span className="checkmark"></span>
              </label>
              <label className="custom-radio-2">Praesent augue nibh, bibendum vel lorem vitae,
                <input type="radio" name="radio" />
                <span className="checkmark"></span>
              </label>
            </div>
          </div>
          <div className="border border-[#D6DCD8] rounded-[12px] pt-8 px-8 pb-5">
            <div className="flex mb-6">
              <div className="flex-1">
                <h4 className="text-lg font-semibold text-[#111111]">Donec pellentesque mauris eget metus placerat, nec vehicula velit sollicitudin.</h4>
              </div>
              <div>
                <span className="text-sm font-semibold text-white bg-[#0F431F] py-[4px] px-[12px] rounded-[4px]">
                  1 point
                </span>
              </div>
            </div>

            <div>
              <label className="custom-radio-2">Praesent augue nibh, bibendum vel lorem vitae,
                <input type="radio" defaultChecked name="radio" />
                <span className="checkmark"></span>
              </label>
              <label className="custom-radio-2">Praesent augue nibh, bibendum vel lorem vitae,
                <input type="radio" name="radio" />
                <span className="checkmark"></span>
              </label>
              <label className="custom-radio-2">Praesent augue nibh, bibendum vel lorem vitae,
                <input type="radio" name="radio" />
                <span className="checkmark"></span>
              </label>
              <label className="custom-radio-2">Praesent augue nibh, bibendum vel lorem vitae,
                <input type="radio" name="radio" />
                <span className="checkmark"></span>
              </label>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-t-#D6DCD8 pt-6 pb-10 mt-6">
        <div className="container mx-auto px-4 md:px-6 xl:px-0">
          <button className="primary-button w-full">{t('UPDATE.INTERNET_GATEWAY_PAGE.SUBMIT')}</button>
        </div>
      </div>
    </div>
  )
}

export default page