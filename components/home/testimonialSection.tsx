import Image from "next/image";
import React from "react";

const TestimonialSection = () => {
  return (
    <div className="px-4 py-10 md:py-20 xl:px-[400px] dark:bg-gray-900">
        <div className="container mx-auto px-4 md:px-6 xl:px-0">
      <div className="flex flex-col items-start gap-2 mb-4 max-w-[48rem]">
        <Image
          src="/heroSection/quotes.png"
          width={40}
          height={40}
          alt="Quotes Icon"
        />
        <h2 className="capitalize font-pepi text-3xl md:text-4xl font-medium">
          Why People Love SkillSouq
        </h2>
      </div>

      <p className="text-sm text-gray-600 dark:text-gray-300 max-w-[48rem]">
        Read what our learners say. Real words from real people levelling up
        with SkillSouq. You will love reading how students and educators use
        SkillSouq.
      </p>

      {/* Testimonial 1 */}
      <div className="flex flex-col gap-6 md:mb-12 mb-6 relative">
        <div className="w-24 md:w-32 shrink-0">
          <Image
            src="/heroSection/fatima.png"
            alt="Fatima"
            width={180}
            height={180}
            className="absolute -top-10 -left-52 hidden xl:block"
          />
        </div>
        <div>
          <p className="text-lg md:text-2xl font-semibold mb-2 max-w-[48rem]">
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
          className="absolute -top-20 -right-24 hidden xl:block"
        />
      </div>

      {/* Testimonial 2 */}
      <div className="flex flex-col md:flex-row items-center gap-6 relative">
        <div className="flex flex-col justify-end items-end ml-8">
          <p className="text-lg md:text-2xl font-semibold mb-2 text-end">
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
            className="rounded-xl absolute -top-20 -right-24 hidden xl:block"
          />
        </div>

        {/* Smile */}
        <Image
          src="/heroSection/smile.svg"
          alt="Smile Icon"
          width={80}
          height={80}
          className="absolute top-20 -left-24 hidden xl:block"
        />
      </div>
    </div>
    </div>
  );
};

export default TestimonialSection;
