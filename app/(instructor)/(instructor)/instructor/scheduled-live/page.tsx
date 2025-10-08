import React from 'react'
import Image from 'next/image';
import deleteIcon from "../../../../../public/delete-white-icon.svg"
function MyComponent() {
  <>
    <Image src={deleteIcon} alt="Delete Icon" />
  </>
}

const page = () => {
  return (
    <div className="container mx-auto px-4 md:px-6 xl:px-0 my-24">
      <div className="flex mb-5">
        <div className="flex-1">
          <h3 className="text-4xl text-[#111111] font-medium font-pepi">Scheduled Live</h3>
        </div>
        <div>
          <a className="primary-button alert-btn" href="javascript://">Go Live</a>
        </div>
      </div>

      {/* table start */}
      <div>
        <div className="bg-white rounded-3xl overflow-x-auto border border-[#D6DCD8]">
          <table className="w-full border-collapse text-sm">
            <thead>
              <tr>
                <th className="bg-[#F4F4F4] text-sm text-[#696E6A] font-medium p-4 text-start whitespace-nowrap">Sr. no.</th>
                <th className="bg-[#F4F4F4] text-sm text-[#696E6A] font-medium p-4 text-start whitespace-nowrap">Title</th>
                <th className="bg-[#F4F4F4] text-sm text-[#696E6A] font-medium p-4 text-start whitespace-nowrap">Date & Time</th>
                <th className="bg-[#F4F4F4] text-sm text-[#696E6A] font-medium p-4 text-start whitespace-nowrap">Description</th>
                <th className="bg-[#F4F4F4] text-sm text-[#696E6A] font-medium pe-4 text-start whitespace-nowrap">Action</th>
              </tr>
            </thead>
            <tbody>
              <tr className="hover:bg-gray-100">
                <td className="p-4 text-[#111111] text-[16px] font-semibold whitespace-nowrap">1</td>
                <td className="p-4 text-[#111111] text-[16px] font-semibold whitespace-nowrap">
                  Morbi dictum tortor id
                </td>
                <td className="p-4 text-[#111111] text-[16px] font-semibold whitespace-nowrap">29/Apr/2025, 10:30PM</td>
                <td className="p-4 text-[#111111] text-[16px] font-semibold whitespace-nowrap">Etiam metus metus, lacinia sed tellus et, convallis luctus ipsum.</td>
                <td>
                  <a className="w-[24px] h-[24px] rounded-full bg-[#FF4242] inline-flex justify-center items-center duration-300 transition-colors hover:bg-[#e91212]" href="javascript://"><Image src={deleteIcon} alt="Delete Icon" /> </a>
                </td>
              </tr>
              <tr className="bg-[#ECF0ED] hover:bg-gray-100">
                <td className="p-4 text-[#111111] text-[16px] font-semibold whitespace-nowrap">2</td>
                <td className="p-4 text-[#111111] text-[16px] font-semibold whitespace-nowrap">
                  Morbi dictum tortor id
                </td>
                <td className="p-4 text-[#111111] text-[16px] font-semibold whitespace-nowrap">29/Apr/2025, 10:30PM</td>

                <td className="p-4 text-[#111111] text-[16px] font-semibold whitespace-nowrap">Etiam metus metus, lacinia sed tellus et, convallis luctus ipsum.</td>
                <td>
                  <a className="w-[24px] h-[24px] rounded-full bg-[#FF4242] inline-flex justify-center items-center duration-300 transition-colors hover:bg-[#e91212]" href="javascript://"><Image src={deleteIcon} alt="Delete Icon" /> </a>
                </td>
              </tr>
              <tr className="hover:bg-gray-100">
                <td className="p-4 text-[#111111] text-[16px] font-semibold whitespace-nowrap">3</td>
                <td className="p-4 text-[#111111] text-[16px] font-semibold whitespace-nowrap">
                  Morbi dictum tortor id
                </td>
                <td className="p-4 text-[#111111] text-[16px] font-semibold whitespace-nowrap">29/Apr/2025, 10:30PM</td>

                <td className="p-4 text-[#111111] text-[16px] font-semibold whitespace-nowrap">Etiam metus metus, lacinia sed tellus et, convallis luctus ipsum.</td>
                <td>
                  <a className="w-[24px] h-[24px] rounded-full bg-[#FF4242] inline-flex justify-center items-center duration-300 transition-colors hover:bg-[#e91212]" href="javascript://"><Image src={deleteIcon} alt="Delete Icon" /> </a>
                </td>
              </tr>

            </tbody>
          </table>
        </div>
      </div>
      {/* table end */}















    </div>
  )
}

export default page