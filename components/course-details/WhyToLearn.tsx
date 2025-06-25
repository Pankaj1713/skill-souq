import Image from "next/image";
import React from "react";

const WhyToLearn = () => {
  return (
    <div className="px-12 mb-20">
      <h3 className="font-pepi text-2xl font-medium mb-10 text-center md:text-start mt-24">
      Why To Learn Via Skillsouq
      </h3>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
        <div className="text-center md:text-left">
          <div className="flex items-center justify-center md:justify-start mb-4">
            <Image
              src="/heroSection/icon1.svg"
              width={60}
              height={60}
              alt="Learn What Matters"
              className="p-4 bg-[#F7F6F4] rounded-full"
            />
          </div>
          <h4 className="font-semibold text-lg mb-2">Learn What Matters</h4>
          <p className="text-sm text-gray-600">
            We cut the fluff. Our courses focus on real-world skills you can
            actually use—no filler, just value.
          </p>
        </div>

        <div className="text-center md:text-left">
          <div className="flex items-center justify-center md:justify-start mb-4">
            <Image
              src="/heroSection/icon2.svg"
              width={60}
              height={60}
              alt="Flexible"
              className="p-4 bg-[#F7F6F4] rounded-full"
            />
          </div>
          <h4 className="font-semibold text-lg mb-2">
            Flexible and Self-Paced
          </h4>
          <p className="text-sm text-gray-600">
            Learn anytime, anywhere, on your own terms. Whether it’s midnight or
            your lunch break, we fit your schedule.
          </p>
        </div>

        <div className="text-center md:text-left">
          <div className="flex items-center justify-center md:justify-start mb-4">
            <Image
              src="/heroSection/icon3.svg"
              width={60}
              height={60}
              alt="Experts"
              className="p-4 bg-[#F7F6F4] rounded-full"
            />
          </div>
          <h4 className="font-semibold text-lg mb-2">Taught by Real Experts</h4>
          <p className="text-sm text-gray-600">
            Our instructors are pros in their fields—think less theory, more
            action. You'll learn from people who do, not just teach.
          </p>
        </div>
      </div>
    </div>
  );
};

export default WhyToLearn;
