"use client";

import React from 'react'

import Image from 'next/image';
import useTranslation from "@/hooks/useTranslation";

import newsletterImg from "../../../public/nl_img.png"

function MyComponent() {
  <><Image src={newsletterImg} alt="Check Icon" /></>
}

const page = () => {
    const { t } = useTranslation();

  return (
    <div className="container mx-auto px-4 md:px-6 xl:px-0 my-24">

      <div>
        <Image className="w-full h-auto rounded-[24px]" src={newsletterImg} alt="Newsletter Icon" />
      </div>
      <div>
        <h4 className="text-[24px] font-medium mt-8">{t('UPDATE.NEWSLETTER_PAGE.TAUGHT_BY_REAL_EXPERTS')}</h4>
      </div>
      <p className="text-[16px] text-[#696E6A] mt-4">{t('UPDATE.NEWSLETTER_PAGE.PARA_ONE')}</p>
      <p className="text-[16px] text-[#696E6A] mt-6">{t('UPDATE.NEWSLETTER_PAGE.PARA_TWO')}</p>
      <p className="text-[16px] text-[#696E6A] mt-6">{t('UPDATE.NEWSLETTER_PAGE.PARA_THREE')}</p>
      <p className="text-[16px] text-[#696E6A] mt-6">{t('UPDATE.NEWSLETTER_PAGE.PARA_FOUR')}</p>
    </div>
  )
}

export default page