import React from 'react'
import Image from 'next/image';
import patternBg from "../../public/pattern-bg.svg"
import logo from "../../public/logo-light.svg"

function MyComponent() {
  <>
    <Image src={patternBg} alt="Pattern Bg" />
    <Image src={logo} alt="Logo" />
  </>
}

const page = () => {
  return (
    <div>
      <div className="bg-[#FAFAFA] pt-[60px] pb-[18px]">
        <div className="container mx-auto px-4 md:px-6 xl:px-0">

          <div className="flex justify-between flex-col md:flex-row items-center">
            <div className="flex-1">
              <h3 className="text-[32px] font-pepi text-[#111111] font-medium">Certificate</h3>
            </div>
            <div className="flex gap-3 flex-col md:flex-row">
              <button className="primary-button">
                Download
              </button>
              <button className="outline-secondary-button">
                Share
              </button>

            </div>
          </div>
        </div>
      </div>

      <div className="flex">
        <div className="flex-1">
     <Image src={logo} alt="Logo" />
        </div>
        <div>
         <Image src={patternBg} alt="Pattern Bg" />
        </div>
      </div>

    </div>
  )
}

export default page