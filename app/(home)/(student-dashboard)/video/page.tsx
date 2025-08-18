"use client";
import React, { useState } from "react";

import Image from 'next/image';
import chevronArrow from "../../../../public/chevron-down-arrow.svg"
import videoImg from "../../../../public/nl_img.png"
import shareIcon from "../../../../public/share-icon.svg"
import likeIcon from "../../../../public/like-icon.svg"
import downloadIcon from "../../../../public/download-icon.svg"

function MyComponent() {
  <>
    <Image src={chevronArrow} alt="Check Icon" />
    <Image src={videoImg} alt="Video Img" />
    <Image src={shareIcon} alt="Share Icon" />
    <Image src={likeIcon} alt="like Icon" />
    <Image src={downloadIcon} alt="download Icon" />
  </>
}


const page = () => {
  const [isVisible, setIsVisible] = useState(false);
  return (
    <div>

      <div className="flex flex-col sm:flex-row justify-between mt-8 mb-4 gap-4">
        <div>
          <p className="text-sm text-[#696E6A]"> <a className="text-[#0F431F] underline" href="javascript://">Introduction to TCP/IP</a>  &gt; <a className="text-[#0F431F] underline" href="javascript://">Module 1</a> &gt;  Introduction to TCP/IP</p>
        </div>
        <div className="flex items-center justify-center sm:justify-end gap-5">
          <div>
            <a className="text-sm text-[#111111] flex items-center gap-3" href="javascript://"><i><Image className="w-[10px] rotate-90" src={chevronArrow} alt="Check Icon" /></i><span className="underline">Previous</span></a>
          </div>
          <div>
            <a className="flex items-center gap-3 text-sm text-[#111111]" href="javascript://"><span className="underline">Next</span> <i><Image className="w-[10px] rotate-[270deg]" src={chevronArrow} alt="Check Icon" /></i></a>
          </div>
        </div>
      </div>
      <div>
        <Image className="w-full h-auto rounded-[24px]" src={videoImg} alt="Video Img" />
      </div>
      <div className="flex justify-between mt-4">
        <div>
          <div className="flex gap-6 items-center">
            <div>
              <a className="flex gap-2 items-center" href="javascript://">
                <span>
                  <Image src={likeIcon} alt="Like Icon" />
                </span>
                <span className="text-[#111111] text-sm hidden sm:block transition-colors duration-300 hover:text-[#0F431F]">
                  Like
                </span>
              </a>
            </div>
            <div>
              <a className="flex gap-2 items-center" href="javascript://">
                <span>
                  <Image src={shareIcon} alt="Share Icon" />
                </span>
                <span className="text-[#111111] text-sm hidden sm:block transition-colors duration-300 hover:text-[#0F431F]">
                  Share
                </span>
              </a>
            </div>
          </div>
        </div>
        <div>
          <div className="flex items-center space-x-6">

            <div className="flex items-center text-sm text-gray-500 dark:text-gray-300 gap-2">
              <a href="javascript://" className="flex items-center gap-2">
                <Image src={downloadIcon} alt="download Icon" />
                <span className="text-sm hidden sm:block text-[#111111] underline transition-colors duration-300 hover:text-[#0F431F]">Download</span>
              </a>
            </div>

            <div>
              <a href="javascript://" className="flex items-center gap-2">
                <svg width="15" height="16" viewBox="0 0 15 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M7.42742 0C7.72722 0 8.00138 0.169417 8.13548 0.437625L8.70833 1.58333H13.4583C13.8956 1.58333 14.25 1.93778 14.25 2.375V11.0833C14.25 11.5206 13.8956 11.875 13.4583 11.875H8.40592C8.10611 11.875 7.83196 11.7056 7.69785 11.4374L7.125 10.2917H1.58333V15.0417H0V0H7.42742ZM6.93809 1.58333H1.58333V8.70833H8.10358L8.89525 10.2917H12.6667V3.16667H7.72975L6.93809 1.58333Z" fill="#111111" />
                </svg>
                <span className="text-sm hidden sm:block text-[#111111] underline transition-colors duration-300 hover:text-[#0F431F]">Report an issue</span>
              </a>
            </div>
          </div>


        </div>
      </div>

      <div className="mt-7">
        <h5 className="text-lg text-[#111111] font-semibold mb-3">Caption</h5>
        <p className="text-sm text-[#696E6A]">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Cras dapibus eu tellus ut aliquet. Donec sed lobortis lacus. Ut tortor eros, sagittis sed venenatis sit amet, vulputate in velit. Ut rutrum nisi eu orci luctus sagittis. Vivamus vel metus at mauris maximus rutrum. Aenean posuere tincidunt dignissim. Morbi nec ligula tristique, scelerisque lectus ut, congue nibh. Fusce ut nibh tristique, mattis odio sit amet, euismod urna. Praesent ut justo tempor massa gravida sollicitudin posuere porta est.</p>
        <p className="text-sm text-[#696E6A] mt-4">Nullam vehicula suscipit neque, sed tempor ante pharetra ut. Suspendisse sed dignissim arcu. Integer consequat odio in nisi laoreet convallis. Donec sollicitudin, massa in semper convallis, tortor est volutpat diam, ut euismod ex massa non massa. Nulla at hendrerit magna, sed tincidunt eros. Etiam blandit eu magna in hendrerit. Curabitur viverra ultricies libero nec sodales. Aenean luctus laoreet libero nec elementum. Vestibulum euismod blandit volutpat.</p>
        <p className="text-sm text-[#696E6A] mt-4">Sed hendrerit nibh dolor, eu posuere ante tincidunt at. Sed id feugiat mauris, vitae luctus nisl. Curabitur vitae diam erat. Aliquam laoreet eget turpis eget bibendum. Aenean egestas urna vitae enim consectetur ornare. Quisque ultrices eu nulla consequat scelerisque. Vestibulum dapibus dictum lacus, ut porttitor elit congue ac. Etiam et nisi quis purus maximus venenatis nec at ex. Suspendisse viverra tellus risus, commodo tincidunt ex interdum ac.</p>
      </div>

    </div>
  )
}

export default page