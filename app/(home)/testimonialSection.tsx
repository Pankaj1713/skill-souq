import Image from "next/image";
import React from "react";

const TestimonialSection = () => {
  return (
    <div className="px-4 py-10 md:py-20 md:px-[250px] lg:px-[400px] dark:bg-gray-900 ">
      <div className="flex items-center gap-2 mb-4">
        <Image
          src="/heroSection/quotes.png"
          width={40}
          height={40}
          alt="Quotes Icon"
        />
        <h2 className="text-3xl md:text-4xl font-semibold">
          Why People Love SkillSouq
        </h2>
      </div>

      <p className="text-sm md:text-base text-gray-600 dark:text-gray-300">
        Read what our learners say. Real words from real people levelling up
        with SkillSouq. You will love reading how students and educators use
        SkillSouq.
      </p>

      {/* Testimonial 1 */}
      <div className="flex flex-col items-center gap-6 md:mb-12 mb-6 relative">
        <div className="w-24 md:w-32 shrink-0">
          <Image
            src="/heroSection/fatima.png"
            alt="Fatima"
            width={180}
            height={180}
            className="absolute -top-10 -left-52 hidden md:block"
          />
        </div>
        <div>
          <p className="text-lg md:text-2xl font-semibold mb-2">
            I landed a freelance gig two weeks after finishing the design
            course. Super practical and easy to follow!
          </p>
          <p className="text-primary">— Fatima R., Dubai</p>
        </div>

        <Image
          src="/heroSection/smile1.svg"
          alt="Smile Icon"
          width={80}
          height={80}
          className="absolute -top-20 -right-24 hidden md:block"
        />
      </div>

      {/* Testimonial 2 */}
      <div className="flex flex-col md:flex-row items-center gap-6 relative">
        <div className="">
          <p className="text-lg md:text-2xl font-semibold mb-2">
            I’ve tried other platforms, but SkillSouq makes learning feel like a
            conversation, not a lecture. Love the vibe!
          </p>
          <p className="text-primary text-end">— Sara K., London</p>
        </div>
        <div className="w-24 md:w-32 shrink-0 order-1 md:order-2">
          <Image
            src="/heroSection/sara.png"
            alt="Sara"
            width={200}
            height={200}
            className="rounded-xl absolute -top-20 -right-24 hidden md:block"
          />
        </div>

        {/* Smile */}
        <Image
          src="/heroSection/smile.svg"
          alt="Smile Icon"
          width={80}
          height={80}
          className="absolute top-20 -left-24 hidden md:block"
        />
      </div>
    </div>
  );
};

export default TestimonialSection;
