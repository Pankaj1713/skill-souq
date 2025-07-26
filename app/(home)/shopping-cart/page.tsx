import React from 'react'
import Image from 'next/image';
import COURSES from "@/components/common/common";
import CourseCard from "@/components/card/CourseCard";
import walletIcon from "../../../public/wallet-icon.svg"

function MyComponent() {
  <Image src={walletIcon} alt="wallet Icon" />
}

const page = () => {
  return (
    <div className="container mx-auto px-4 md:px-6 xl:px-0 my-20">
      <h4 className="text-[24px] font-medium mb-7 font-pepi">Shopping Cart</h4>

      <div className="grid grid-cols-1 lg:grid-cols-[55%_45%] xl:grid-cols-[70%_30%] mb-[50px] gap-4">
        {/* left section start */}
        <div>
          {/* horizontal card start */}
          <div className="list-card rounded-xl border grid grid-cols-1 xl:grid-cols-[40%_60%] mb-5">
            <img src="/heroSection/heroImage.png" alt="Artificial Intelligence in Project Management" className="w-full h-[200px] object-cover border-r rounded-md" />
            <div className="p-4 h-[200px] flex flex-col justify-between">
              <div>
                <h3 className="font-semibold text-lg">Artificial Intelligence in Project Management</h3>
                <p className="text-textGray text-sm mt-2">Daniel Bourke</p>
                <p className="text-primary text-lg font-semibold mt-2">Rs 2,685</p>
              </div>
              <div className="flex space-x-6">
                <div>
                  <button className="font-bold text-[#0F431F] underline">Remove</button>
                </div>
                <div>
                  <button className="font-bold text-[#0F431F] underline">Add to wishlist</button>
                </div>
              </div>
            </div>
          </div>
          {/* horizontal card end */}
          {/* Repeat card 2 */}
          <div className="list-card rounded-xl border grid grid-cols-1 xl:grid-cols-[40%_60%] mb-5">
            <img src="/heroSection/heroImage.png" alt="Artificial Intelligence in Project Management" className="w-full h-[200px] object-cover border-r rounded-md" />
            <div className="p-4 h-[200px] flex flex-col justify-between">
              <div>
                <h3 className="font-semibold text-lg">Artificial Intelligence in Project Management</h3>
                <p className="text-textGray text-sm mt-2">Daniel Bourke</p>
                <p className="text-primary text-lg font-semibold mt-2">Rs 2,685</p>
              </div>
              <div className="flex space-x-6">
                <div>
                  <button className="font-bold text-[#0F431F] underline">Remove</button>
                </div>
                <div>
                  <button className="font-bold text-[#0F431F] underline">Add to wishlist</button>
                </div>
              </div>
            </div>
          </div>
          {/* Repeat card 3 */}
          <div className="list-card rounded-xl border grid grid-cols-1 xl:grid-cols-[40%_60%] mb-5">
            <img src="/heroSection/heroImage.png" alt="Artificial Intelligence in Project Management" className="w-full h-[200px] object-cover border-r rounded-md" />
            <div className="p-4 h-[200px] flex flex-col justify-between">
              <div>
                <h3 className="font-semibold text-lg">Artificial Intelligence in Project Management</h3>
                <p className="text-textGray text-sm mt-2">Daniel Bourke</p>
                <p className="text-primary text-lg font-semibold mt-2">Rs 2,685</p>
              </div>
              <div className="flex space-x-6">
                <div>
                  <button className="font-bold text-[#0F431F] underline">Remove</button>
                </div>
                <div>
                  <button className="font-bold text-[#0F431F] underline">Add to wishlist</button>
                </div>
              </div>
            </div>
          </div>
          {/* horizontal card end */}
        </div>
        {/* left section end */}

        {/* right section start */}
        <div>
          <div className="bg-[#0F431F] text-white rounded-[10px] p-6 space-y-6 w-full">
            {/* Total Section */}
            <div>
              <p className="text-sm">Total</p>
              <p className="text-lg font-bold">Rs 8,055</p>
            </div>

            {/* Coins Section */}
            <div className="space-y-2">
              <label className="flex items-center space-x-2">
                <input type="checkbox" className="accent-white w-4 h-4" />
                <span className="text-sm">
                  Use <strong className="font-bold">20 coins</strong> and pay <strong className="font-bold">Rs 8,000</strong>
                </span>
              </label>
              <input
                type="text"
                placeholder="Enter no of coins you want to use"
                className="w-full text-sm py-3 px-4 h-[50px] rounded-md bg-[#0A3A19] placeholder-[#696E6A] text-white outline-none"
              />
              <div className="flex items-center text-sm space-x-2">
                <span>
                  <Image src={walletIcon} alt="wallet Icon" />
                </span>
                <span>Available balance: <strong>20 coins</strong></span>
              </div>
            </div>

            {/* Checkout Button */}
            <button className="w-full bg-white text-[#0F431F] text-sm font-bold py-3 rounded-md flex items-center justify-center space-x-2 hover:bg-[#dff5e6] transition-colors duration-200">
              <span>Proceed to Checkout</span>
              <span>
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M7.5 5L12.5 10L7.5 15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
            </button>

            <hr className="border-[#356143]" />

            {/* Promotions Section */}
            <div>
              <p className="text-center text-lg font-bold">Promotions</p>
              <div className="mt-3 flex">
                <input
                  type="text"
                  placeholder="Enter coupon"
                  className="flex-1 w-full text-sm py-3 px-4 h-[50px] rounded-tl-[5px] rounded-bl-[5px] rounded-tr-none rounded-br-none bg-[#0A3A19] placeholder-[#696E6A] text-white outline-none"
                />
                <button className="text-sm bg-[#0A3A19] px-4 rounded-r-md text-white font-semibold underline">Apply</button>
              </div>
            </div>
          </div>
        </div>
        {/* right section end */}
      </div>

      {/* You might also like section start */}
      <div>
        <div className="flex space-x-3 mb-4">
          <div className="flex-1">
            <h4 className="text-[24px] font-medium font-pepi">You might also like</h4>
          </div>
          <div>
            <button className="text-base font-bold text-[#0F431F]">See all</button>
          </div>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-4 gap-6">
          {COURSES.map((course) => (
            <CourseCard course={course} key={course.id} />
          ))}
        </div>
      </div>
      {/* You might also like section end */}
    </div>

  )
}

export default page