import React from 'react'

import Image from 'next/image';
import filledCircleIcon07 from "../../../public/filled-circle-icon-07.svg"
import filledCircleIcon08 from "../../../public/filled-circle-icon-08.svg"

function MyComponent() {
  <>
    <Image src={filledCircleIcon07} alt="Filled Circle Icon" />
    <Image src={filledCircleIcon08} alt="Filled Circle Icon" />
 
  </>
}

const page = () => {
  return (
    <>
      <div className="container mx-auto px-4 md:px-6 xl:px-0">
        <div className="grid grid-cols-1 md:grid-cols-[25%_75%]">
          {/* left side bar start */}
          <div>
            <div className="hidden md:block">
              <h4 className="text-sm text-[#696E6A] font-semibold">Publish Course</h4>
              <div className="text-[#DCE3DD] border-l border-l-[#DCE3DD] pl-2 mt-3 space-y-2">
                <a className="text-sm text-[#0F431F] font-bold block" href="javascript://">Assessment Duration</a>
                <a className="text-sm text-[#696E6A] block" href="javascript://">Add MCQs</a>
              </div>
            </div>
          </div>
          {/* left side bar end */}

          {/* right section start */}
          <div>

            <div>
              <div className="flex gap-3 items-center mb-3">
                <i>
                  <Image src={filledCircleIcon07} alt="Filled Circle Icon" />
                </i>
                <h3 className="text-2xl font-medium text-[#111111] font-pepi">Course Assessment (Optional)</h3>
              </div>
              <p className="text-sm text-[#111111] leading-[1.4]">
                You have to upload at least 10 MCQs for your students.
              </p>
              <div className="mt-2">
                <label className="text-sm text-[#111111]">Assessment Duration</label>
                <div>
                  <input
                    type="text"
                    placeholder="Enter duration"
                    className="w-full h-[50px] px-5 py-2 pr-16 text-sm border border-[#D6DCD8] rounded-[5px] transition-colors duration-300 focus:outline-none  focus:border focus:border-[#0F431F] text-[#111111]"
                  />

                </div>
              </div>
            </div>

            <div className="border-t-2 border-t-[#D6DCD8] mt-14 mb-12"></div>
            <div>
              <div className="flex gap-3 items-center mb-3">
                <i>
                  <Image src={filledCircleIcon08} alt="Filled Circle Icon" />
                </i>
                <h3 className="text-2xl font-medium text-[#111111] font-pepi">Add MCQs</h3>
              </div>
            </div>
            <div className="mt-4">
              <label className="text-sm text-[#111111]">Question</label>
              <div className="relative">
                <textarea placeholder="Enter Question here..." className="w-full h-[110px] px-5 py-2 pr-16 text-sm border border-[#D6DCD8] rounded-[5px] transition-colors duration-300 focus:outline-none  focus:border focus:border-[#0F431F] text-[#111111]"></textarea>

                <span className="absolute right-6 top-4 text-sm text-[#696E6A]">
                  100
                </span>
              </div>
            </div>
            <div className="mt-4">
              <h6 className="text-[#111111] text-sm font-bold mb-2">Options</h6>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <input
                    type="text"
                    placeholder="Option 1"
                    className="w-full h-[50px] px-5 py-2 pr-16 text-sm border border-[#D6DCD8] rounded-[5px] transition-colors duration-300 focus:outline-none  focus:border focus:border-[#0F431F] text-[#111111]"
                  />
                </div>
                <div>
                  <input
                    type="text"
                    placeholder="Option 2"
                    className="w-full h-[50px] px-5 py-2 pr-16 text-sm border border-[#D6DCD8] rounded-[5px] transition-colors duration-300 focus:outline-none  focus:border focus:border-[#0F431F] text-[#111111]"
                  />
                </div>
                <div>
                  <input
                    type="text"
                    placeholder="Option 3"
                    className="w-full h-[50px] px-5 py-2 pr-16 text-sm border border-[#D6DCD8] rounded-[5px] transition-colors duration-300 focus:outline-none  focus:border focus:border-[#0F431F] text-[#111111]"
                  />
                </div>
                <div>
                  <input
                    type="text"
                    placeholder="Option 4"
                    className="w-full h-[50px] px-5 py-2 pr-16 text-sm border border-[#D6DCD8] rounded-[5px] transition-colors duration-300 focus:outline-none  focus:border focus:border-[#0F431F] text-[#111111]"
                  />
                </div>
              </div>
            </div>
            <div className="mt-4">
              <h6 className="text-[#111111] text-sm font-bold mb-2">Correct Answer</h6>
              <div>
                <input
                  type="text"
                  placeholder="Correct Answer"
                  className="w-full h-[50px] px-5 py-2 pr-16 text-sm border border-[#D6DCD8] rounded-[5px] transition-colors duration-300 focus:outline-none  focus:border focus:border-[#0F431F] text-[#111111]"
                />
              </div>
              <div className="mt-8 text-center">
                <button type="submit" className="outline-secondary-button">Add New Question</button>
              </div>
            </div>

            <div className="flex justify-center mt-14 gap-3 mb-8">
              <button type="submit" className="outline-secondary-button">Back</button>
              <button type="submit" className="primary-button">Done</button>
            </div>


          </div>
          {/* right section end */}

        </div>
      </div >
    </>
  )
}

export default page