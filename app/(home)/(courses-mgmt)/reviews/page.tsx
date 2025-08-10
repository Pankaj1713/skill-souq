import React from 'react'
import Image from 'next/image';

import greenStar from "../../../../public/green-star.svg"
import grayStar from "../../../../public/gray-star.svg";
import filterIcon from "../../../../public/fitler-icon.svg"
import educatorThumb from "../../../../public/educator-thumb-img.png"


function MyComponent() {
  <><Image src={greenStar} alt="Green Star" />
    <Image src={grayStar} alt="Gray Star" />
    <Image src={filterIcon} alt="Filter Icon" />
    <Image src={educatorThumb} alt="Educator Thumb" />
  </>
}


const page = () => {
  return (
    <div>
      <h4 className="text-2xl text-[#111111] font-medium font-pepi mb-5">Rating</h4>
      <div className="border border-[#0F431F] flex justify-center rounded-[12px] p-5">

        <div className="flex items-center">
          <div>
            <div className="flex gap-2 items-center">
              <h5 className="text-[32px] text-[#111111] font-bold">4.5</h5>
              <i>
                <Image className="w-[28px]" src={greenStar} alt="Green Star" />
              </i>
            </div>
            <p className="max-w-[105px] mt-3 text-[#696E6A] font-medium text-base text-center">100 Ratings & 119 Reviews</p>
          </div>
          <div className="border-l border-l-[#E5E5E5] pl-7 ml-8 gap-1">
            <div className="flex items-center gap-1">
              <strong className="text-base text-[#111111] font-bold pr-1">5</strong>
              <i>
                <Image src={greenStar} alt="Green Star" />
              </i>
              <i>
                <Image src={greenStar} alt="Green Star" />
              </i>
              <i>
                <Image src={greenStar} alt="Green Star" />
              </i>
              <i>
                <Image src={greenStar} alt="Green Star" />
              </i>
              <i>
                <Image src={greenStar} alt="Green Star" />
              </i>
              <span className="text-base text-[#696E6A] pl-2">70</span>
            </div>
            <div className="flex items-center gap-1">
              <strong className="text-base text-[#111111] font-bold pr-1">4</strong>
              <i>
                <Image src={greenStar} alt="Green Star" />
              </i>
              <i>
                <Image src={greenStar} alt="Green Star" />
              </i>
              <i>
                <Image src={greenStar} alt="Green Star" />
              </i>
              <i>
                <Image src={greenStar} alt="Green Star" />
              </i>
              <i>
                <Image src={grayStar} alt="Gray Star" />
              </i>
              <span className="text-base text-[#696E6A] pl-2">40</span>
            </div>
            <div className="flex items-center gap-1">
              <strong className="text-base text-[#111111] font-bold pr-1">3</strong>
              <i>
                <Image src={greenStar} alt="Green Star" />
              </i>
              <i>
                <Image src={greenStar} alt="Green Star" />
              </i>
              <i>
                <Image src={greenStar} alt="Green Star" />
              </i>
              <i>
                <Image src={grayStar} alt="Gray Star" />
              </i>
              <i>
                <Image src={grayStar} alt="Gray Star" />
              </i>
              <span className="text-base text-[#696E6A] pl-2">20</span>
            </div>
            <div className="flex items-center gap-1">
              <strong className="text-base text-[#111111] font-bold pr-1">2</strong>
              <i>
                <Image src={greenStar} alt="Green Star" />
              </i>
              <i>
                <Image src={greenStar} alt="Green Star" />
              </i>
              <i>
                <Image src={grayStar} alt="Gray Star" />
              </i>
              <i>
                <Image src={grayStar} alt="Gray Star" />
              </i>
              <i>
                <Image src={grayStar} alt="Gray Star" />
              </i>
              <span className="text-base text-[#696E6A] pl-2">10</span>
            </div>
            <div className="flex items-center gap-1">
              <strong className="text-base text-[#111111] font-bold pr-1">1</strong>
              <i>
                <Image src={greenStar} alt="Green Star" />
              </i>
              <i>
                <Image src={grayStar} alt="Gray Star" />
              </i>
              <i>
                <Image src={grayStar} alt="Gray Star" />
              </i>
              <i>
                <Image src={grayStar} alt="Gray Star" />
              </i>
              <i>
                <Image src={grayStar} alt="Gray Star" />
              </i>
              <span className="text-base text-[#696E6A] pl-2">4</span>
            </div>
          </div>
        </div>
      </div>

      <div className="flex justify-between items-center mt-8 mb-6">
        <h4 className="text-2xl text-[#111111] font-medium font-pepi">Reviews</h4>
        <div className="flex items-center gap-6">
          <div>
            <select className="text-sm text-[#111111]">
              <option>Sort By</option>
              <option>New</option>
              <option>Old</option>
            </select>
          </div>
          <div>
            <a className="text-sm text-[#0F431F] font-bold rounded-[5px] gap-2 border border-[#0F431F] py-[14px] px-[20px] min-w-[120px] inline-flex items-center duration-300 transition-colors hover:border-[#000000] hover:text-[#000000]" href="javascript://">
              <i><Image src={filterIcon} alt="Filter Icon" /></i><span>Filter</span>
            </a>
          </div>
        </div>
      </div>

      <div className="border border-[#D6DCD8] rounded-[12px] p-5">
        <p className="text-lg text-[#111111] font-medium">SkillSouq completely changed the way I approach learning. The courses are super engaging, easy to follow, and actually fun! Within weeks, Highly recommend it to anyone looking to level up</p>

        <div className="flex items-center gap-3 mt-4">
          <div>
            <Image className="w-[40px] h-[40px] rounded-full" src={educatorThumb} alt="Educator Thumb" />
          </div>
          <div>
            <h6 className="text-sm text-[#111111]">Sara Graptek, Dubai</h6>
            <div className="flex items-center gap-1 mt-1">
              <i>
                <Image className="w-[16px]" src={greenStar} alt="Green Star" />
              </i>
              <i>
                <Image className="w-[16px]" src={greenStar} alt="Green Star" />
              </i>
              <i>
                <Image className="w-[16px]" src={greenStar} alt="Green Star" />
              </i>
              <i>
                <Image className="w-[16px]" src={greenStar} alt="Green Star" />
              </i>
              <i>
                <Image className="w-[16px]" src={greenStar} alt="Green Star" />
              </i>
            </div>
          </div>
        </div>
      </div>
        <div className="border border-[#D6DCD8] rounded-[12px] p-5 mt-[10px]">
        <p className="text-lg text-[#111111] font-medium">SkillSouq completely changed the way I approach learning. The courses are super engaging, easy to follow, and actually fun! Within weeks, Highly recommend it to anyone looking to level up</p>

        <div className="flex items-center gap-3 mt-4">
          <div>
            <Image className="w-[40px] h-[40px] rounded-full" src={educatorThumb} alt="Educator Thumb" />
          </div>
          <div>
            <h6 className="text-sm text-[#111111]">Sara Graptek, Dubai</h6>
            <div className="flex items-center gap-1 mt-1">
              <i>
                <Image className="w-[16px]" src={greenStar} alt="Green Star" />
              </i>
              <i>
                <Image className="w-[16px]" src={greenStar} alt="Green Star" />
              </i>
              <i>
                <Image className="w-[16px]" src={greenStar} alt="Green Star" />
              </i>
              <i>
                <Image className="w-[16px]" src={greenStar} alt="Green Star" />
              </i>
              <i>
                <Image className="w-[16px]" src={greenStar} alt="Green Star" />
              </i>
            </div>
          </div>
        </div>
      </div>

    </div>
  )
}

export default page