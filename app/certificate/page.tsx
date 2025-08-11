import React from 'react'
import Image from 'next/image';
import patternBg from "../../public/pattern-bg.svg"
import logoDark from "../../public/logo-dark.svg"
import award from "../../public/award.svg"

function MyComponent() {
  <>
    <Image src={patternBg} alt="Pattern Bg" />
    <Image src={logoDark} alt="Logo" />
    <Image src={award} alt="Award" />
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
      <div className="container mx-auto px-4 md:px-6 xl:px-0">
        <div className="flex gap-12">
          <div className="flex-1">
            <Image src={logoDark} alt="Logo" />
            <h3 className="sorts-mill-goudy-regular text-[45px] text-[#111111] mb-0 leading-tight mt-24">CERTIFICATE OF EXCELLENCE TO</h3>
            <div className="border-2 border-[#0F431F] max-w-[433px]"></div>
            <h4 className="niconne-regular text-[100px] text-[#0F431F]">John Doe</h4>
            <p className="text-[20px] text-[#696E6A] max-w-[720px]">Etiam metus metus, lacinia sed tellus et, convallis luctus ipsum. Nunc feugiat, tellus quis dictum hendrerit, erat libero pellentesque enim, vitae varius dui sapien id ex. Proin mollis justo neque, id egestas enim ultrices vel.</p>

            <div className="flex justify-between items-center">
              <div>
                <p>27/May/2025</p>
                <div className="border-t border-t-[#424242] my-2"></div>
                <p>Date</p>
              </div>
              <div>
                <Image src={award} alt="Award" />
              </div>
            </div>

          </div>
          <div>
            <Image src={patternBg} alt="Pattern Bg" />
          </div>
        </div>
      </div>
    </div>
  )
}

export default page