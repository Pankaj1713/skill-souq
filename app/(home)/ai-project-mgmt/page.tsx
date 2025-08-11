import React from 'react'
import Image from 'next/image';
import filterIcon from "../../../public/fitler-icon.svg"
import coinIcon from "../../../public/coin-icon.svg";
function MyComponent() {
  <>
    <Image src={filterIcon} alt="Filter Icon" />
    <Image src={coinIcon} alt="Coin Icon" />
  </>
}

const page = () => {
  return (
    <div className="container mx-auto px-4 md:px-6 xl:px-0 my-24">
  
      <div>
        <h3 className="text-4xl text-[#111111] font-medium mb-5 font-pepi">Artificial Intelligence In Project Management</h3>
        <div className="mb-6 mt-4 flex  gap-3">
          <div className="flex-1">
            <input
              type="text"
              placeholder="Search a course by name..."
              className="search-icon w-full h-[50px] px-10 py-2 text-sm  rounded-[5px] transition-colors duration-300 focus:outline-none  focus:border focus:border-[#0F431F] text-[#111111] bg-[#F7F6F4]"
            />
          </div>
          <div>
            <a className="text-sm text-[#0F431F] font-bold rounded-[5px] gap-2 border border-[#0F431F] py-[14px] px-[20px] min-w-fit md:min-w-[120px] inline-flex items-center duration-300 transition-colors hover:border-[#000000] hover:text-[#000000]" href="javascript://">
              <i><Image src={filterIcon} alt="Filter Icon" /></i><span className="hidden sm:block">Filter</span>
            </a>
          </div>
        </div>
      </div>

       {/* table start */}
      <div>
        <div className="bg-white rounded-3xl overflow-x-auto border border-[#D6DCD8]">
          <table className="w-full border-collapse text-sm">
            <thead>
              <tr>
                <th className="bg-[#F4F4F4] text-sm text-[#696E6A] font-medium p-4 text-left whitespace-nowrap">Sr. no.</th>
                <th className="bg-[#F4F4F4] text-sm text-[#696E6A] font-medium p-4 text-left whitespace-nowrap">Student Name</th>
                <th className="bg-[#F4F4F4] text-sm text-[#696E6A] font-medium p-4 text-left whitespace-nowrap">Date & Time</th>
                <th className="bg-[#F4F4F4] text-sm text-[#696E6A] font-medium p-4 text-left whitespace-nowrap">Total Earning</th>
              </tr>
            </thead>
            <tbody>
              <tr className="hover:bg-gray-100">
                <td className="p-4 text-[#111111] text-[16px] font-semibold whitespace-nowrap">1</td>
                <td>
                  <div className="flex gap-2 items-center px-4">
                    <span className="w-[24px] h-[24px] rounded-full bg-[#D9D9D9]"></span>
                    <p className="text-[#111111] text-[16px] font-semibold whitespace-nowrap">John Doe</p>
                  </div>
                </td>
                <td className="p-4 text-[#111111] text-[16px] font-semibold whitespace-nowrap">29/Apr/2025, 10:30PM, 10:30PM</td>
                <td className="p-4 text-[#111111] text-[16px] font-semibold whitespace-nowrap">Rs. 1000</td>

              </tr>
              <tr className="bg-[#ECF0ED] hover:bg-gray-100">
                <td className="p-4 text-[#111111] text-[16px] font-semibold whitespace-nowrap">2</td>
                 <td>
                  <div className="flex gap-2 items-center px-4">
                    <span className="w-[24px] h-[24px] rounded-full bg-[#D9D9D9]"></span>
                    <p className="text-[#111111] text-[16px] font-semibold whitespace-nowrap">John Doe</p>
                  </div>
                </td>
                <td className="p-4 text-[#111111] text-[16px] font-semibold whitespace-nowrap">29/Apr/2025, 10:30PM, 10:30PM</td>
                
                <td className="p-4 text-[#111111] text-[16px] font-semibold whitespace-nowrap">Rs. 1000</td>

              </tr>
              <tr className="hover:bg-gray-100">
                <td className="p-4 text-[#111111] text-[16px] font-semibold whitespace-nowrap">3</td>
                 <td>
                  <div className="flex gap-2 items-center px-4">
                    <span className="w-[24px] h-[24px] rounded-full bg-[#D9D9D9]"></span>
                    <p className="text-[#111111] text-[16px] font-semibold whitespace-nowrap">John Doe</p>
                  </div>
                </td>
                <td className="p-4 text-[#111111] text-[16px] font-semibold whitespace-nowrap">29/Apr/2025, 10:30PM, 10:30PM</td>
                 
                <td className="p-4 text-[#111111] text-[16px] font-semibold whitespace-nowrap">Rs. 2000</td>

              </tr>
              <tr className="bg-[#ECF0ED] hover:bg-gray-100">
                <td className="p-4 text-[#111111] text-[16px] font-semibold whitespace-nowrap">4</td>
                 <td>
                  <div className="flex gap-2 items-center px-4">
                    <span className="w-[24px] h-[24px] rounded-full bg-[#D9D9D9]"></span>
                    <p className="text-[#111111] text-[16px] font-semibold whitespace-nowrap">John Doe</p>
                  </div>
                </td>
                <td className="p-4 text-[#111111] text-[16px] font-semibold whitespace-nowrap">29/Apr/2025, 10:30PM</td>
                 
                <td className="p-4 text-[#111111] text-[16px] font-semibold whitespace-nowrap">Rs. 5000</td>

              </tr>
              <tr className="hover:bg-gray-100">
                <td className="p-4 text-[#111111] text-[16px] font-semibold whitespace-nowrap">5</td>
                 <td>
                  <div className="flex gap-2 items-center px-4">
                    <span className="w-[24px] h-[24px] rounded-full bg-[#D9D9D9]"></span>
                    <p className="text-[#111111] text-[16px] font-semibold whitespace-nowrap">John Doe</p>
                  </div>
                </td>
                <td className="p-4 text-[#111111] text-[16px] font-semibold whitespace-nowrap">29/Apr/2025, 10:30PM</td>
                 
                <td className="p-4 text-[#111111] text-[16px] font-semibold whitespace-nowrap">Rs. 1000</td>

              </tr>
              <tr className="bg-[#ECF0ED] hover:bg-gray-100">
                <td className="p-4 text-[#111111] text-[16px] font-semibold whitespace-nowrap">6</td>
                 <td>
                  <div className="flex gap-2 items-center px-4">
                    <span className="w-[24px] h-[24px] rounded-full bg-[#D9D9D9]"></span>
                    <p className="text-[#111111] text-[16px] font-semibold whitespace-nowrap">John Doe</p>
                  </div>
                </td>
                <td className="p-4 text-[#111111] text-[16px] font-semibold whitespace-nowrap">29/Apr/2025, 10:30PM</td>
                
                <td className="p-4 text-[#111111] text-[16px] font-semibold whitespace-nowrap">Rs. 1000</td>

              </tr>
              <tr className="hover:bg-gray-100">
                <td className="p-4 text-[#111111] text-[16px] font-semibold whitespace-nowrap">7</td>
                 <td>
                  <div className="flex gap-2 items-center px-4">
                    <span className="w-[24px] h-[24px] rounded-full bg-[#D9D9D9]"></span>
                    <p className="text-[#111111] text-[16px] font-semibold whitespace-nowrap">John Doe</p>
                  </div>
                </td>
                <td className="p-4 text-[#111111] text-[16px] font-semibold whitespace-nowrap">29/Apr/2025, 10:30PM</td>
                <td className="p-4 text-[#111111] text-[16px] font-semibold whitespace-nowrap">Rs. 3000</td>
              </tr>
              <tr className="bg-[#ECF0ED] hover:bg-gray-100">
                <td className="p-4 text-[#111111] text-[16px] font-semibold whitespace-nowrap">8</td>
                 <td>
                  <div className="flex gap-2 items-center px-4">
                    <span className="w-[24px] h-[24px] rounded-full bg-[#D9D9D9]"></span>
                    <p className="text-[#111111] text-[16px] font-semibold whitespace-nowrap">John Doe</p>
                  </div>
                </td>
                <td className="p-4 text-[#111111] text-[16px] font-semibold whitespace-nowrap">29/Apr/2025, 10:30PM</td>
                <td className="p-4 text-[#111111] text-[16px] font-semibold whitespace-nowrap">Rs. 2500</td>
              </tr>
              <tr className="hover:bg-gray-100">
                <td className="p-4 text-[#111111] text-[16px] font-semibold whitespace-nowrap">9</td>
                 <td>
                  <div className="flex gap-2 items-center px-4">
                    <span className="w-[24px] h-[24px] rounded-full bg-[#D9D9D9]"></span>
                    <p className="text-[#111111] text-[16px] font-semibold whitespace-nowrap">John Doe</p>
                  </div>
                </td>
                <td className="p-4 text-[#111111] text-[16px] font-semibold whitespace-nowrap">29/Apr/2025, 10:30PM</td>
                <td className="p-4 text-[#111111] text-[16px] font-semibold whitespace-nowrap">Rs. 3500</td>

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