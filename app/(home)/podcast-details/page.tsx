import React from 'react'

import Image from 'next/image';
import podcastImg from "../../../public/podcast-img.png"
import educatorImg from "../../../public/educator-img.png"
import educatorThumbImg from "../../../public/educator-thumb-img.png"
import chatIcon from "../../../public/chat-icon.svg"
import shareIcon from "../../../public/share-icon.svg"
import likeIcon from "../../../public/like-icon.svg"
import enterChatIcon from "../../../public/enter-chat-icon.svg"
import JoinForFreeToday from "@/components/courses/JoinForFreeToday";

function MyComponent() {
  <><Image src={podcastImg} alt="Podcast Img" /><Image src={educatorImg} alt="Educator Img" />
   <Image src={educatorThumbImg} alt="Educator Thumb Img" />
    <Image src={chatIcon} alt="Chat Icon" />  
    <Image src={shareIcon} alt="Share Icon" /> 
    <Image src={likeIcon} alt="like Icon" />
    <Image src={enterChatIcon} alt="Enter Chat Icon" />
  </>
}

const page = () => {
  return (
    <div>
    <div className="container mx-auto px-4 md:px-6 xl:px-0 my-24">

      {/* top section start */}
      <div className="flex flex-col sm:flex-row mb-6 sm:items-center gap-4">
        <div className="flex-1 space-y-2">
          <h2 className="text-4xl text-[#111111] font-medium font-pepi">Podcast name</h2>
          <div className="flex items-center text-sm text-gray-500 dark:text-gray-300 gap-2">
            <svg width="18" height="18" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M10.0007 19.1667C4.93804 19.1667 0.833984 15.0626 0.833984 10C0.833984 4.93743 4.93804 0.833374 10.0007 0.833374C15.0632 0.833374 19.1673 4.93743 19.1673 10C19.1673 15.0626 15.0632 19.1667 10.0007 19.1667ZM10.0007 17.3334C14.0508 17.3334 17.334 14.0501 17.334 10C17.334 5.94995 14.0508 2.66671 10.0007 2.66671C5.95056 2.66671 2.66732 5.94995 2.66732 10C2.66732 14.0501 5.95056 17.3334 10.0007 17.3334ZM10.9173 10H14.584V11.8334H9.08398V5.41671H10.9173V10Z" fill="#0F431F" />
            </svg>

            <span className="text-[#111111] text-base block">44 min 15 sec</span>
          </div>

        </div>
        <div>
          <div className="flex items-center text-sm text-gray-500 dark:text-gray-300 gap-2">
            <svg width="15" height="16" viewBox="0 0 15 16" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M7.42742 0C7.72722 0 8.00138 0.169417 8.13548 0.437625L8.70833 1.58333H13.4583C13.8956 1.58333 14.25 1.93778 14.25 2.375V11.0833C14.25 11.5206 13.8956 11.875 13.4583 11.875H8.40592C8.10611 11.875 7.83196 11.7056 7.69785 11.4374L7.125 10.2917H1.58333V15.0417H0V0H7.42742ZM6.93809 1.58333H1.58333V8.70833H8.10358L8.89525 10.2917H12.6667V3.16667H7.72975L6.93809 1.58333Z" fill="#111111" />
            </svg>
            <a href="javascript://" className="text-[#111111] text-base block underline transition-colors duration-300 hover:text-[#0F431F]">Report an issue</a>
          </div>
        </div>
      </div>
      <div>
        <Image className="w-full h-auto rounded-[20px]" src={podcastImg} alt="Podcast Img" />
      </div>
      <div className="flex justify-between mt-4">
        <div>
          <div className="space-x-6">
            <div className="inline-flex space-x-2 items-center">
              <span>
                <Image src={likeIcon} alt="Like Icon" />
              </span>
              <span className="text-[#111111] text-base">
                100
              </span>
            </div>
            <div className="inline-flex space-x-2 items-center">
              <span>
                <Image src={chatIcon} alt="Chat Icon" />
              </span>
              <span className="text-[#111111] text-base">
                3
              </span>
            </div>
          </div>
        </div>
        <div>
          <div className="inline-flex space-x-2 items-center">

            <span>
              <Image src={shareIcon} alt="Share Icon" />
            </span>
            <span className="text-[#111111] text-base">
              Share
            </span>
          </div>


        </div>
      </div>
      <p className="text-base text-black mt-4">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec ut tortor id nisl vulputate varius sit amet quis est. Mauris aliquam aliquet purus. Vivamus ullamcorper gravida vulputate. Pellentesque quis nulla vitae purus posuere lobortis interdum convallis neque. Nam quis tellus eget velit bibendum tincidunt ac id sapien. Duis auctor tempor augue, sit amet tempus tortor lacinia varius. Aliquam erat volutpat. Donec finibus egestas laoreet. Quisque rhoncus maximus nunc aliquam fringilla. Sed vehicula at metus vitae suscipit. Aenean dignissim tristique turpis, at suscipit felis ornare a.</p>
      {/* top section end */}

      {/* Educator section start */}
      <div className="mt-10">
        <h2 className="text-2xl text-[#111111] font-medium font-pepi mb-3">Educator</h2>
        <div className="flex flex-col md:flex-row gap-8 items-center">
          <div>
            <Image className="w-full h-auto sm:w-[250px] sm:h-[250px] object-cover rounded-[10px]" src={educatorImg} alt="Educator Img" />
          </div>
          <div className="flex-1">
            <div>

              <p className="mt-1 text-lg text-gray-900 font-medium">
                <a href="#" className="text-[#111111] text-[18px] font-semibold underline">
                  Daniel Bourke
                </a>
                , <span className="text-[#111111] text-[18px]">Founder of zerotomastery.io</span>
              </p>
            </div>

            <p className="text-base text-black mt-4">I've worked on machine learning and data problems across a wide range of industries including healthcare, eCommerce, finance, retail and more. Two of my favourite projects include building a machine learning model to extract information from doctors notes for one of Australia's leading medical research facilities, as well as building a natural language model to assess insurance claims for one of Australia's largest insurance groups.</p>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-8 text-sm">
              <div>
                <p className="text-[#696E6A]">Company</p>
                <p className="text-black">Microsoft</p>
              </div>
              <div>
                <p className="text-[#696E6A]">No of Courses</p>
                <p className="text-black">12</p>
              </div>
              <div>
                <p className="text-[#696E6A]">No of Learners</p>
                <p className="text-black">150K+</p>
              </div>
              <div>
                <p className="text-[#696E6A]">Reviewed By</p>
                <p className="text-black">20K+</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Educator section end */}


      {/* Comment section start */}
      <div className="mt-10">
        <h2 className="text-2xl text-[#111111] font-medium font-pepi mb-3">Comment (3)</h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {/* chat card start */}
          <div className="flex border border-[#D6DCD8] p-5 rounded-[10px] gap-[12px]">
            <div>
              <Image className="w-[60px] h-[60px] object-cover rounded-full" src={educatorThumbImg} alt="Thumb Img" />
            </div>
            <div className="flex-1">
              <h5 className="text-[18px] text-[#0F431F] font-semibold mb-1">Sara K., London</h5>
              <p className="text-base text-[#111111] font-medium">I’ve tried other platforms, but SkillSouq makes learning feel like a conversation, not a lecture. Love the vibe!</p>
            </div>
          </div>
          {/* chat card end */}
          {/* chat card start */}
          <div className="flex border border-[#D6DCD8] p-5 rounded-[10px] gap-[12px]">
            <div>
              <Image className="w-[60px] h-[60px] object-cover rounded-full" src={educatorThumbImg} alt="Thumb Img" />
            </div>
            <div className="flex-1">
              <h5 className="text-[18px] text-[#0F431F] font-semibold mb-1">Sara K., London</h5>
              <p className="text-base text-[#111111] font-medium">I’ve tried other platforms, but SkillSouq makes learning feel like a conversation, not a lecture. Love the vibe!</p>
            </div>
          </div>
          {/* chat card end */}
          {/* chat card start */}
          <div className="flex border border-[#D6DCD8] p-5 rounded-[10px] gap-[12px]">
            <div>
              <Image className="w-[60px] h-[60px] object-cover rounded-full" src={educatorThumbImg} alt="Thumb Img" />
            </div>
            <div className="flex-1">
              <h5 className="text-[18px] text-[#0F431F] font-semibold mb-1">Sara K., London</h5>
              <p className="text-base text-[#111111] font-medium">I’ve tried other platforms, but SkillSouq makes learning feel like a conversation, not a lecture. Love the vibe!</p>
            </div>
          </div>
          {/* chat card end */}
          {/* chat card start */}
          <div className="flex border border-[#D6DCD8] p-5 rounded-[10px] gap-[12px]">
            <div>
              <Image className="w-[60px] h-[60px] object-cover rounded-full" src={educatorThumbImg} alt="Thumb Img" />
            </div>
            <div className="flex-1">
              <h5 className="text-[18px] text-[#0F431F] font-semibold mb-1">Sara K., London</h5>
              <p className="text-base text-[#111111] font-medium">I’ve tried other platforms, but SkillSouq makes learning feel like a conversation, not a lecture. Love the vibe!</p>
            </div>
          </div>
          {/* chat card end */}
          {/* chat card start */}
          <div className="flex border border-[#D6DCD8] p-5 rounded-[10px] gap-[12px]">
            <div>
              <Image className="w-[60px] h-[60px] object-cover rounded-full" src={educatorThumbImg} alt="Thumb Img" />
            </div>
            <div className="flex-1">
              <h5 className="text-[18px] text-[#0F431F] font-semibold mb-1">Sara K., London</h5>
              <p className="text-base text-[#111111] font-medium">I’ve tried other platforms, but SkillSouq makes learning feel like a conversation, not a lecture. Love the vibe!</p>
            </div>
          </div>
          {/* chat card end */}
          {/* chat card start */}
          <div className="flex border border-[#D6DCD8] p-5 rounded-[10px] gap-[12px]">
            <div>
              <Image className="w-[60px] h-[60px] object-cover rounded-full" src={educatorThumbImg} alt="Thumb Img" />
            </div>
            <div className="flex-1">
              <h5 className="text-[18px] text-[#0F431F] font-semibold mb-1">Sara K., London</h5>
              <p className="text-base text-[#111111] font-medium">I’ve tried other platforms, but SkillSouq makes learning feel like a conversation, not a lecture. Love the vibe!</p>
            </div>
          </div>
          {/* chat card end */}
          {/* chat card start */}
          <div className="flex border border-[#D6DCD8] p-5 rounded-[10px] gap-[12px]">
            <div>
              <Image className="w-[60px] h-[60px] object-cover rounded-full" src={educatorThumbImg} alt="Thumb Img" />
            </div>
            <div className="flex-1">
              <h5 className="text-[18px] text-[#0F431F] font-semibold mb-1">Sara K., London</h5>
              <p className="text-base text-[#111111] font-medium">I’ve tried other platforms, but SkillSouq makes learning feel like a conversation, not a lecture. Love the vibe!</p>
            </div>
          </div>
          {/* chat card end */}
          {/* chat card start */}
          <div className="flex border border-[#D6DCD8] p-5 rounded-[10px] gap-[12px]">
            <div>
              <Image className="w-[60px] h-[60px] object-cover rounded-full" src={educatorThumbImg} alt="Thumb Img" />
            </div>
            <div className="flex-1">
              <h5 className="text-[18px] text-[#0F431F] font-semibold mb-1">Sara K., London</h5>
              <p className="text-base text-[#111111] font-medium">I’ve tried other platforms, but SkillSouq makes learning feel like a conversation, not a lecture. Love the vibe!</p>
            </div>
          </div>
          {/* chat card end */}
        </div>
        <div className="flex space-x-2 pb-2 mt-8">
          <input className="flex-1 border border-[#D6DCD8] rounded-[5px] p-4 h-[50px] placeholder:text-[14px] placeholder:text-[#696E6A]" type="text" placeholder="Write a comment..." />
          <button className="bg-[#0F431F] rounded-[5px] w-[50px] h-[50px] flex justify-center hover:bg-primary/90 transition-colors duration-300">
            <Image
              src={enterChatIcon}
              alt="Enter Chat Icon"
            />
          </button>
        </div>
      </div>
      {/* Comment section end */}
    </div>
     <JoinForFreeToday />
    </div>
  )
}

export default page