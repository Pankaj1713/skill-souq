import React from 'react'

import Image from 'next/image';
import videoImg from "../../../public/video-img.png"
import backArrowIcon from "../../../public/back-arrow-icon.svg"
import logoLight from "../../../public/logo-light.svg"
import useTranslation from "@/hooks/useTranslation";

function MyComponent() {
  <>
  <Image src={videoImg} alt="Video Img" />
  <Image src={backArrowIcon} alt="Back Arrow Icon" />
  <Image src={logoLight} alt="Logo Light" />
  </>
}

const page = () => {
    const { t } = useTranslation();

  return (
    <div className="my-24 w-full">
      <div className="relative">
        <div className="grid grid-cols-2 gap-4 absolute top-0 right-0 left-0 custom-bg py-4 sm:py-8 px-4 sm:px-10">
          <a href="javascript://" className="inline-flex gap-5 items-center">
             <Image className="rtl:rotate-180" src={backArrowIcon} alt="Back Arrow Icon" />
            <span className="text-[16px] sm:text-[20px] text-white whitespace-nowrap">{t('UPDATE.PODCAST_VEDIO_PAGE.PODCAST_NAME')}</span>
          </a>
          <div className="flex justify-end">
                 <Image  className="w-[100px] md:w-[190px] h-auto" src={logoLight}  alt="Back Arrow Icon" />
          </div>
        </div>
        <Image className="w-full h-auto rounded-none" src={videoImg} alt="Logo Light" />
      </div>

    </div>
  )
}

export default page