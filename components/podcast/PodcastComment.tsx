"use client";

import React from 'react'
import Image from 'next/image';
import useTranslation from "@/hooks/useTranslation";

import educatorThumb from "../../public/educator-thumb-img.png"

const PodcastComment = () => {
    const { t } = useTranslation();

  return (
    <div>
      <h4 className="text-2xl text-[#111111] font-medium font-pepi mb-5">{t('UPDATE.PODCAST_COMMENT.COMMENTS')}</h4>
      <div className="flex flex-col gap-[10px]">
        {/* Comments card start */}
        <div className="flex border border-[#D6DCD8] p-5 rounded-[10px] gap-[12px]">
          <div>
            <Image className="w-[60px] h-[60px] object-cover rounded-full" src={educatorThumb} alt="Educator Thumb" />
          </div>
          <div className="flex-1">
            <h5 className="text-[18px] text-[#0F431F] font-semibold mb-1">Sara K., London</h5>
            <p className="text-base text-[#111111] font-medium">I’ve tried other platforms, but SkillSouq makes learning feel like a conversation, not a lecture. Love the vibe!</p>
          </div>
        </div>
        {/* Comments card end */}
        {/* Comments card start */}
        <div className="flex border border-[#D6DCD8] p-5 rounded-[10px] gap-[12px]">
          <div>
            <Image className="w-[60px] h-[60px] object-cover rounded-full" src={educatorThumb} alt="Educator Thumb" />
          </div>
          <div className="flex-1">
            <h5 className="text-[18px] text-[#0F431F] font-semibold mb-1">Sara K., London</h5>
            <p className="text-base text-[#111111] font-medium">I’ve tried other platforms, but SkillSouq makes learning feel like a conversation, not a lecture. Love the vibe!</p>
          </div>
        </div>
        {/* Comments card end */}
         {/* Comments card start */}
        <div className="flex border border-[#D6DCD8] p-5 rounded-[10px] gap-[12px]">
          <div>
            <Image className="w-[60px] h-[60px] object-cover rounded-full" src={educatorThumb} alt="Educator Thumb" />
          </div>
          <div className="flex-1">
            <h5 className="text-[18px] text-[#0F431F] font-semibold mb-1">Sara K., London</h5>
            <p className="text-base text-[#111111] font-medium">I’ve tried other platforms, but SkillSouq makes learning feel like a conversation, not a lecture. Love the vibe!</p>
          </div>
        </div>
        {/* Comments card end */}
        {/* Comments card start */}
        <div className="flex border border-[#D6DCD8] p-5 rounded-[10px] gap-[12px]">
          <div>
            <Image className="w-[60px] h-[60px] object-cover rounded-full" src={educatorThumb} alt="Educator Thumb" />
          </div>
          <div className="flex-1">
            <h5 className="text-[18px] text-[#0F431F] font-semibold mb-1">Sara K., London</h5>
            <p className="text-base text-[#111111] font-medium">I’ve tried other platforms, but SkillSouq makes learning feel like a conversation, not a lecture. Love the vibe!</p>
          </div>
        </div>
        {/* Comments card end */}
      </div>
    </div>
  )
}

export default PodcastComment