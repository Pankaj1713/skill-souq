import React from 'react'
import Image from 'next/image';
import videoImg from "../../../public/video-img-2.png"
import videoBtn from "../../../public/video-btn.svg"
import filledCircleIcon04 from "../../../public/filled-circle-icon-04.svg"
import filledCircleIcon05 from "../../../public/filled-circle-icon-05.svg"
import plusIcon from "../../../public/plus-icon.svg"
import chevronDownArrow from "../../../public/chevron-down-arrow.svg"
import videoBtn2 from "../../../public/video-btn-2.svg"

function MyComponent() {
  <>
    <Image src={videoImg} alt="Video Img" />
    <Image src={videoBtn} alt="Video Btn" />
    <Image src={videoBtn2} alt="Video Btn" />
    <Image src={filledCircleIcon04} alt="Filled Circle Icon" />
    <Image src={filledCircleIcon05} alt="Filled Circle Icon" />
    <Image src={plusIcon} alt="Plus Icon" />
    <Image src={chevronDownArrow} alt="Chevron Arrow Icon" />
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
              <h4 className="text-sm text-[#696E6A] font-semibold">Course Planning</h4>
              <div className="text-[#DCE3DD] border-l border-l-[#DCE3DD] pl-2 mt-3 space-y-2">
                <a className="text-sm text-[#696E6A] block" href="javascript://">Film And Edit</a>
                <a className="text-sm text-[#0F431F] font-bold block" href="javascript://">Syllabus</a>
              </div>
            </div>
          </div>
          {/* left side bar end */}

          {/* right section start */}
          <div>

            <div>
              <div className="flex gap-3 items-center mb-3">
                <i>
                  <Image src={filledCircleIcon04} alt="Filled Circle Icon" />
                </i>
                <h3 className="text-2xl font-medium text-[#111111] font-pepi">Syllabus</h3>
              </div>
              <p className="text-sm text-[#111111] leading-[1.4]">
                Start putting together your course by creating sections, lectures and practice activities (quizzes, coding exercises and assignments). Use your course outline to structure your content and label your sections and lectures clearly. If you’re intending to offer your course for free, the total length of video content must be less than 2 hours.
              </p>
            </div>

            <div>
              <div className="border border-[#D6DCD8] rounded-[10px] px-5 py-7 mt-4">
                <h6 className="text-sm text-[#111111]"><strong>Part 1:</strong> Instruction</h6>
                <div className="border border-[#D6DCD8] rounded-[5px] p-4 mt-4 flex justify-between">
                  <p className="text-sm text-[#111111]">Chapter 1:<strong>Instruction</strong> </p>
                  <div>
                    <p className="text-[#0F431F] text-sm font-bold flex items-center gap-1"><i className="pl-1"><Image src={plusIcon} alt="Plus Icon" /></i>Content <a href='javascript://' className="pl-3"><Image src={chevronDownArrow} alt="Chevron Down Icon" /></a></p>
                  </div>
                </div>

                <div className="bg-[#F7F6F4] rounded-[10px] p-4 h-[200px] flex items-center justify-center mt-1">
                  <div className="flex flex-col items-center space-y-3">
                    <Image src={videoBtn2} alt="Video Btn" />
                    <button className="outline-secondary-button bg-white">Upload Video</button>
                  </div>
                </div>
                <a href='javascript://' className="flex items-center mt-2">
                  <i className="pl-1"><Image src={plusIcon} alt="Plus Icon" /></i> <span className="pl-1 text-[#0F431F] font-bold text-sm">Syllabus Item</span>
                </a>

              </div>
              <div className="mt-4">
              <a className="outline-secondary-button bg-white"><i><Image src={plusIcon} alt="Plus Icon" /></i> <span className="pl-1">Part</span></a>
              </div>
            </div>
            <div className="border-t-2 border-t-[#D6DCD8] mt-14 mb-12"></div>
            <div>
              <div className="flex gap-3 items-center mb-3">
                <i>
                  <Image src={filledCircleIcon05} alt="Filled Circle Icon" />
                </i>
                <h3 className="text-2xl font-medium text-[#111111] font-pepi">You Are Ready To Share Your Knowledge</h3>
              </div>
            </div>
            <div>
              <p className="text-sm text-[#111111] leading-[1.4]">
                This is your moment! If you’ve structured your course and used our guides, you're well prepared for the actual shoot. Pace yourself, take time to make it just right, and fine-tune when you edit.
              </p>
            </div>

            <div className="flex gap-5 items-start sm:items-center flex-col sm:flex-row mt-8">
              <div className="relative">
                <Image className="w-full sm:w-[320px] h-[200px] object-cover rounded-[10px]" src={videoImg} alt="Video Img" />
                <div className="absolute top-0 bottom-0 left-0 right-0 flex justify-center items-center">
                  <a href='javascript://'>
                    <Image src={videoBtn} alt="Video Button" />
                  </a>
                </div>
              </div>
              <div>
                <h6 className="text-sm font-bold text-[#111111]">You Are In Good Company</h6>
                <p className="text-sm text-[#111111] leading-[1.4]">Chat and get production  help with other SkillSouq instructor.  </p>
              </div>
            </div>

            <div className="mt-8">
              <div>
                <h4 className="text-lg text-[#111111] font-medium font-pepi mb-2">Tips For The Best Video Experience</h4>
              </div>
              <div className="space-y-5">
                <div>
                  <h6 className="text-sm font-bold text-[#111111]">Take breaks and review frequently.</h6>
                  <p className="text-sm text-[#111111] leading-[1.4]">Check often for any changes such as new noises. Be aware of your own energy levels--filming can tire you out and that translates to the screen.</p>
                </div>
                <div>
                  <h6 className="text-sm font-bold text-[#111111]">Build rapport.</h6>
                  <p className="text-sm text-[#111111] leading-[1.4]">Students want to know who’s teaching them. Even for a course that is mostly screencasts, film yourself for your introduction. Or go the extra mile and film yourself introducing each section!</p>
                </div>
                <div>
                  <h6 className="text-sm font-bold text-[#111111]">Being on camera takes practice.</h6>
                  <p className="text-sm text-[#111111] leading-[1.4]">Make eye contact with the camera and speak clearly. Do as many retakes as you need to get it right.</p>
                </div>

                <div>
                  <h6 className="text-sm font-bold text-[#111111]">Set yourself up for editing success.</h6>
                  <p className="text-sm text-[#111111] leading-[1.4]">You can edit out long pauses, mistakes, and ums or ahs. Film a few extra activities or images that you can add in later to cover those cuts.</p>
                </div>

                <div>
                  <h6 className="text-sm font-bold text-[#111111]">Create audio marks.</h6>
                  <p className="text-sm text-[#111111] leading-[1.4]">Clap when you start each take to easily locate the audio spike during editing. Use our guides to manage your recording day efficiently.</p>
                </div>

                <div>
                  <h6 className="text-sm font-bold text-[#111111]">For screencasts, clean up.</h6>
                  <p className="text-sm text-[#111111] leading-[1.4]">Move unrelated files and folders off your desktop and open any tabs in advance. Make on-screen text at least 24pt and use zooming to highlight.</p>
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
          {/* right section end */}

        </div>
      </div >
    </>
  )
}

export default page