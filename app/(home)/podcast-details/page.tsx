import React from 'react'

import Image from 'next/image';
import podcastImg from "../../../public/podcast-img.png"
import educatorImg from "../../../public/educator-img.png"
import educatorThumbImg from "../../../public/educator-thumb-img.png"

function MyComponent() {
  <><Image src={podcastImg} alt="Podcast Img" /><Image src={educatorImg} alt="Educator Img" /><Image src={educatorThumbImg} alt="Educator Thumb Img" /></>
}


const page = () => {
  return (
    <div className="container mx-auto px-4 md:px-6 xl:px-0 my-24">

      <div className="flex mb-6 items-center">
        <div className="flex-1 space-y-2">
          <h2 className="text-4xl text-[#111111] font-medium">Podcast name</h2>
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
            <div className="inline-flex space-x-2">
              <span>
                <svg xmlns="http://www.w3.org/2000/svg" height="auto" width="15" viewBox="0 0 24 24">
                  <path
                    d="M1 21h4V9H1v12zM23 10c0-1.1-.9-2-2-2h-6.31l.95-4.57.03-.32
       c0-.41-.17-.79-.44-1.06L14.17 2 7.59 8.59C7.22 8.95 7 9.45 7 10v10
       c0 1.1.9 2 2 2h9c.78 0 1.45-.45 1.77-1.11l3.02-7.05
       c.14-.34.21-.71.21-1.09v-1.75l-.01-.01z"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                </svg>
              </span>
              <span className="text-[#111111] text-base">
                100
              </span>
            </div>
            <div className="inline-flex space-x-2">
              <span>
                <svg xmlns="http://www.w3.org/2000/svg" height="auto" width="15" viewBox="0 0 24 24">
                  <path
                    d="M1 21h4V9H1v12zM23 10c0-1.1-.9-2-2-2h-6.31l.95-4.57.03-.32
       c0-.41-.17-.79-.44-1.06L14.17 2 7.59 8.59C7.22 8.95 7 9.45 7 10v10
       c0 1.1.9 2 2 2h9c.78 0 1.45-.45 1.77-1.11l3.02-7.05
       c.14-.34.21-.71.21-1.09v-1.75l-.01-.01z"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                </svg>
              </span>
              <span className="text-[#111111] text-base">
                3
              </span>
            </div>
          </div>
        </div>
        <div>
          <div className="inline-flex space-x-2">
            <span>
              <svg xmlns="http://www.w3.org/2000/svg" height="auto" width="15" viewBox="0 0 24 24">
                <path
                  d="M18 16.08c-.76 0-1.44.3-1.96.77L8.91 12.7c.05-.23.09-.46.09-.7s-.04-.47-.09-.7l7.02-4.11
       c.53.5 1.23.81 2.01.81 1.66 0 3-1.34 3-3s-1.34-3-3-3-3 
       1.34-3 3c0 .24.04.47.09.7L8.91 9.81C8.38 9.31 7.68 9 
       6.9 9c-1.66 0-3 1.34-3 3s1.34 3 3 3c.78 0 1.48-.31 
       2.01-.81l7.02 4.11c-.05.23-.09.46-.09.7 0 1.66 1.34 
       3 3 3s3-1.34 3-3-1.34-3-3-3z"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
              </svg>

            </span>
            <span className="text-[#111111] text-base">
              Share
            </span>
          </div>


        </div>
      </div>

      <p className="text-base text-black mt-4">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec ut tortor id nisl vulputate varius sit amet quis est. Mauris aliquam aliquet purus. Vivamus ullamcorper gravida vulputate. Pellentesque quis nulla vitae purus posuere lobortis interdum convallis neque. Nam quis tellus eget velit bibendum tincidunt ac id sapien. Duis auctor tempor augue, sit amet tempus tortor lacinia varius. Aliquam erat volutpat. Donec finibus egestas laoreet. Quisque rhoncus maximus nunc aliquam fringilla. Sed vehicula at metus vitae suscipit. Aenean dignissim tristique turpis, at suscipit felis ornare a.</p>

      <div className="flex rounded-lg ">
        <div className="">
          {/* Image */}
           <Image className="w-full h-auto rounded-[10px]" src={educatorImg} alt="Educator Img" />
          {/* Text content */}
          <div>
            <h2 className="text-lg font-semibold text-gray-700">Educator</h2>
            <p className="mt-1 text-lg text-gray-900 font-medium">
              <a href="#" className="text-gray-800 font-semibold underline">
                Daniel Bourke
              </a>
              , <span className="text-gray-600">Founder of zerotomastery.io</span>
            </p>
          </div>
        </div>

        {/* Stats row */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-8 text-center text-sm text-gray-600 font-medium">
          <div>
            <p className="text-gray-500">Company</p>
            <p className="text-gray-800 font-semibold">Zero To Mastery</p>
          </div>
          <div>
            <p className="text-gray-500">No of Courses</p>
            <p className="text-gray-800 font-semibold">12</p>
          </div>
          <div>
            <p className="text-gray-500">No of Learners</p>
            <p className="text-gray-800 font-semibold">150K+</p>
          </div>
          <div>
            <p className="text-gray-500">Reviewed By</p>
            <p className="text-gray-800 font-semibold">20K+</p>
          </div>
        </div>
      </div>


    </div>
  )
}

export default page