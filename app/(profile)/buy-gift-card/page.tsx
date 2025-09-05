"use client";

import React, { useState } from "react";

import Image from "next/image";
import backArrow from "../../../public/back-arrow-dark-icon.svg";
import giftCard from "../../../public/gift-card-img.jpg";
import rightArrowIcon from "../../../public/right-arrow.svg";
import coinIcon from "../../../public/coin-icon.svg";


const overview = () => {
  const [FollowingTotal, setFollowingTotal] = useState(false);
  return (
    <div>
      <div className="mb-3">
        <h2 className="capitalize text-2xl text-[#111111]	font-medium font-pepi flex items-center">
          <a className="mr-3 pb-1 block md:hidden" href="javascript://">
            <Image src={backArrow} alt="Back Arrow" />
          </a>
          Buy a Gift Card
        </h2>
      </div>

      {/* Choose From A Variety Of Courses section start */}
      <div className="bg-[#F7F6F4] rounded-[10px] flex lg:flex-row overflow-hidden flex-col-reverse">
        <div className="p-5 sm:p-8 flex-1">
          <h5 className="text-lg text-[#111111] font-medium font-pepi">
            Buy a Gift Card
          </h5>
          <p className="text-sm text-[#696E6A] mt-2">
            Phasellus blandit, magna in aliquet blandit, massa quam aliquet
            urna, sit amet lacinia mauris ipsum sit amet lacus.
          </p>
          <div className="mt-4">
            <button className="primary-button space-x-2 w-full md:w-auto">
              <span>Gift Coins</span>{" "}
              <span>
                <Image src={rightArrowIcon} alt="Right Arrow Icon" />
              </span>{" "}
            </button>
          </div>
        </div>
        <div>
          <Image
            className="w-full lg:w-auto lg:h-[213px] object-cover"
            src={giftCard}
            alt="Gift Card Img"
          />
        </div>
      </div>
      {/* Choose From A Variety Of Courses section end */}

      <div className="flex flex-col sm:flex-row items-start  sm:items-start border border-[#D6DCD8] rounded-[10px] p-5 gap-5 mt-6">
        <div className="flex-1 w-full md:w-auto text-center sm:text-left">
          <h6 className="text-base text-[#696E6A] font-semibold">
            Available coins to gift:-
          </h6>
          <div className="flex items-center justify-center sm:justify-start space-x-2 mt-1">
            <div>
              <Image src={coinIcon} alt="Coin Icon" />
            </div>
            <p className="text-2xl font-semibold text-[#111111]">100</p>
          </div>
        </div>

        <div className="w-full sm:w-auto">
          <button className="primary-button w-full sm:w-auto">
            Buy More Coins
          </button>
        </div>
      </div>
    </div>
  );
};

export default overview;
