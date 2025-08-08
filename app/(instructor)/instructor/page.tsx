import React from 'react'
import Image from 'next/image';
import leadershipImg from "../../../public/lm.png"
import businessImg from "../../../public/be.png"
function MyComponent() {
  <>
    <Image src={leadershipImg} alt="Leadership Manage" />
    <Image src={businessImg} alt="Business Essentials" />
  </>
}

const page = () => {
  return (
    <>
      <div>
        <div className="w-[510px] mx-auto px-4 md:px-6 xl:px-0">
          <div className="text-center">
            <h4 className="text-2xl font-medium font-pepi text-[#111111]">Add course Category</h4>
            <p className="text-black text-sm">Give a title that makes your course stand out in the crowd. Choose respective category to make it stand out in the crowd. </p>
          </div>
          <div className="mt-9">
            <p className="text-sm text-[#696E6A] mb-2">Choose A Category</p>
            <div className="flex gap-[10px] flex-col sm:flex-row justify-center">
              <div className="bg-img-1">
                <a className="flex items-center justify-center text-lg text-[#111111] h-full" href='javascript://'>Academics</a>
              </div>
              <div className="bg-img-2">
                <a className="flex items-center justify-center text-lg text-[#111111] h-full" href='javascript://'>Finance</a>
              </div>
            </div>
          </div>
          <div className="mt-9">
            <p className="text-sm text-[#696E6A] mb-2">Choose A Sub-Category</p>


            <div className="flex flex-col sm:flex-row gap-[10px]">
              <div className="space-y-[10px]">
                <div className="flex rounded-[5px] border border-[#111111] w-full sm:w-[250px] h-[120px] overflow-hidden">
                  <div className="flex justify-center items-center px-5 flex-1">
                    <p className="font-sm font-bold text-[#000000]">Leadership Manage</p>
                  </div>
                  <div>
                    <Image className="w-[125px] h-[120px] object-cover" src={leadershipImg} alt="Leadership Img" />
                  </div>
                </div>

                <div className="flex rounded-[5px] border border-[#D6DCD8] w-full sm:w-[250px]  h-[120px] overflow-hidden">
                  <div className="flex justify-center items-center px-5 flex-1">
                    <p className="font-sm  text-[#000000]">Leadership Manage</p>
                  </div>
                  <div>
                    <Image className="w-[125px] h-[120px] object-cover" src={businessImg} alt="Business Img" />
                  </div>
                </div>
              </div>
               <div className="space-y-[10px]">
                <div className="flex rounded-[5px] border border-[#D6DCD8] w-full sm:w-[250px]  h-[120px] overflow-hidden">
                  <div className="flex flex-1 justify-center items-center px-5">
                    <p className="font-sm  text-[#000000]">Business Essentials</p>
                  </div>
                  <div>
                    <Image className="w-[125px] h-[120px] object-cover" src={leadershipImg} alt="leadership Img" />
                  </div>
                </div>
                <div className="flex rounded-[5px] border border-[#D6DCD8] w-full sm:w-[250px]  h-[120px] overflow-hidden">
                  <div className="flex flex-1 justify-center items-center px-5">
                    <p className="font-sm  text-[#000000]">Business Essentials</p>
                  </div>
                  <div>
                    <Image className="w-[125px] h-[120px] object-cover" src={businessImg} alt="Business Img" />
                  </div>
                </div>
              </div>
            </div>
          </div>
           <div>
              <div className="flex justify-center mt-8 gap-3 mb-8">
                <button type="submit" className="outline-secondary-button">Back</button>
                <button type="submit" className="primary-button">Next</button>
              </div>
            </div>
        </div>
      </div>
    </>
  )
}

export default page