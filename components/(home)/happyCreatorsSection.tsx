"use client";

import Image from "next/image";

const HappyCreatorsSection = () => {
  return (
    <section className="bg-white dark:bg-gray-900 py-12 px-4 md:px-8 lg:px-16">
      <div className="bg-primary text-white flex flex-col items-center justify-between gap-6 py-6 md:py-12 px-4 rounded-lg mb-12 md:flex-row md:gap-12 md:px-28">
        <div className="w-24 h-24 relative md:w-36 md:h-36">
          <Image
            src="/calendar.png"
            alt="Calendar Icon"
            fill
            className="object-contain"
          />
        </div>

        <div className="text-center flex flex-col items-center md:text-left md:items-start">
          <h2 className="font-pepi text-xl font-medium md:text-4xl lg:text-4xl">
            Learn Skills. Level Up
          </h2>
          <p className="text-sm mt-2 max-w-sm md:max-w-md md:max-w-lg">
            Bite-sized online courses taught by real experts. Flexible. Fun.
            Future-ready. From design to digital marketing, explore hand-picked
            courses made for modern learners.
          </p>
          <div className="w-full flex justify-center mt-4 md:justify-end md:mt-2">
            <button className="bg-black text-white font-bold px-5 py-2 rounded-md hover:opacity-90">
              Try a Free Lesson
            </button>
          </div>
        </div>
      </div>

      {/* Grid Section */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center text-primary font-semibold">
        <div className="rounded-lg overflow-hidden">
          <Image
            src="/image1.png"
            alt="Smiling man"
            width={300}
            height={300}
            className="w-full"
          />
        </div>

        <div className="font-pepi flex items-center justify-center text-3xl md:text-6xl font-medium">
          200+
        </div>

        <div className="rounded-lg overflow-hidden">
          <Image
            src="/image2.png"
            alt="Smiling girl"
            width={300}
            height={300}
            className="w-full"
          />
        </div>

        <div className="text-2xl font-semibold bg-[#D2F98B] rounded-lg p-6 flex items-center justify-center">
          <div>
            <p>How To Become A</p>
            <p>Content Creator</p>
            <div className="mt-2 text-xl text-start">→</div>
          </div>
        </div>

        <div className="text-white text-2xl bg-primary font-pepi font-medium rounded-lg p-6 flex items-center">
          <div>
            <p>Start Your Own</p>
            <p>Creator Journey</p>
            <div className="mt-2 text-start text-xl">→</div>
          </div>
        </div>

        <div className="rounded-lg overflow-hidden">
          <Image
            src="/image3.png"
            alt="Girl with VR headset"
            width={300}
            height={300}
            className="w-full"
          />
        </div>

        <div className="flex items-center justify-center col-span-2 md:col-span-1 text-primary text-[50px] leading-tight">
          Happy <br /> Creators
        </div>

        <div className="rounded-lg overflow-hidden">
          <Image
            src="/image4.png"
            alt="Smiling man"
            width={300}
            height={300}
            className="w-full"
          />
        </div>
      </div>
    </section>
  );
};

export default HappyCreatorsSection;
