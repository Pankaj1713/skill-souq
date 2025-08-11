import React from 'react'
import Image from 'next/image';
import videoImg from "../../public/video-img-2.png"
import videoBtn from "../../public/video-btn.svg"
import filledCircleIcon04 from "../../public/filled-circle-icon-04.svg"
import filledCircleIcon05 from "../../public/filled-circle-icon-05.svg"
import plusIcon from "../../public/plus-icon.svg"
import chevronDownArrow from "../../public/chevron-down-arrow.svg"
import videoBtn2 from "../../public/video-btn-2.svg"

function MyComponent() {
  return (
    <>
      <Image src={videoImg} alt="Video Img" />
      <Image src={videoBtn} alt="Video Btn" />
      <Image src={videoBtn2} alt="Video Btn" />
      <Image src={filledCircleIcon04} alt="Filled Circle Icon" />
      <Image src={filledCircleIcon05} alt="Filled Circle Icon" />
      <Image src={plusIcon} alt="Plus Icon" />
      <Image src={chevronDownArrow} alt="Chevron Arrow Icon" />
    </>
  );
}
const Page = () => {
  return (
    <>
      <div className="container mx-auto px-4 md:px-6 xl:px-0">
        <div className="grid grid-cols-1 md:grid-cols-[25%_75%]">

          {/* left side bar start */}
          <div>
            <div className="hidden md:block">
         
              <div className="text-[#DCE3DD] border-l border-l-[#DCE3DD] pl-2 mt-3 space-y-2">
                <a className="text-sm text-[#696E6A] block" href="#">Podcast Title</a>
                <a className="text-sm text-[#696E6A] block" href="#">Podcast Description</a>
                <a className="text-sm text-[#0F431F] font-bold block" href="#">Upload Audio/Video</a>
              </div>
            </div>
          </div>
          {/* left side bar end */}

          {/* right section start */}
          <div>
            <div className="mb-6">
              <h3 className="text-2xl font-medium text-[#111111] font-pepi">Add New Podcast</h3>
            </div>
            <div>
              <label className="text-sm font-bold text-[#111111] mb-2 block">Podcast Title</label>
              <div>
                <input
                  type="text"
                  placeholder="Enter title here"
                  className="w-full h-[50px] px-5 py-2 pr-16 text-sm border border-[#D6DCD8] rounded-[5px] transition-colors duration-300 focus:outline-none  focus:border focus:border-[#0F431F] text-[#111111]"
                />

              </div>
            </div>
            <div className="mt-5">
              <label className="text-sm font-bold text-[#111111] mb-2 block">Podcast Description</label>
              <div>
                <textarea placeholder="Write a short description here" className="w-full h-[110px] px-5 py-2 pr-16 text-sm border border-[#D6DCD8] rounded-[5px] transition-colors duration-300 focus:outline-none  focus:border focus:border-[#0F431F] text-[#111111]"></textarea>
              </div>
            </div>
            <div className="mt-5">
              <label className="text-sm font-bold text-[#111111] mb-2 block">Podcast Audio/Video</label>
              <div className="bg-[#F7F6F4] rounded-[10px] p-4 h-[200px] flex items-center justify-center mt-1">
                <div className="flex flex-col items-center space-y-3">
                  <Image src={videoBtn2} alt="Video Btn" />
                  <button className="outline-secondary-button bg-white">Upload Video/Audio</button>
                </div>
              </div>
            </div>


            <div className="flex justify-center mt-8 gap-3 mb-8">
              <button type="submit" className="outline-secondary-button">Back</button>
              <button type="submit" className="primary-button">Next</button>
            </div>
          </div>
          {/* right section end */}

        </div>
      </div>
    </>
  );
}

export default Page;
