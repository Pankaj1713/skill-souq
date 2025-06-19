import { Button } from "@/components/ui/button";
import Image from "next/image";
import Link from "next/link";

const HeroSection = () => {
  return (
    <section className="bg-backgroundColor h-screen dark:bg-gray-900 pt-10 md:px-12 px-6 flex flex-col-reverse lg:flex-row lg:items-center justify-between">
      {/* Left Content */}
      <div className="lg:w-1/2 text-center lg:text-left">
        <div className="text-3xl md:text-4xl lg:text-6xl font-normal text-black dark:text-white mb-4 leading-tight">
          <div className="flex items-center font-adieu">
            {" "}
            Master New Skills{" "}
            <span className="flex -space-x-3">
              {[1, 2, 3, 4].map((item) => (
                <img
                  key={item}
                  src="/heroSection/heroImage.png"
                  width={40}
                  height={40}
                  className="rounded-full border-2 border-white"
                  alt="user 1"
                />
              ))}
            </span>
          </div>
          <span>Advance Your </span>
          <span className="relative inline-block">
            <span className="absolute inset-0 bg-[#D3F98B] dark:bg-[#A2D25F] -skew-y-6 rounded-sm" />
            <span className="relative text-primary px-4">Career</span>
          </span>
        </div>

        <p className="mt-6 text-gray-700 dark:text-gray-300 text-sm md:text-base max-w-md mx-auto lg:mx-0">
          Join thousands leveling up their skills at SkillSouq. First lesson's
          on us. Whether it’s a passion project or a career pivot—SkillSouq is
          your space to grow.
        </p>

        <Link href="/start">
          <Button className="mt-10" variant="primary">
            Start Learning Today
          </Button>
        </Link>
      </div>

      {/* Right Image */}
      <div className="lg:w-1/2 relative flex items-end h-full">
        <Image
          src="/heroSection/heroImage.png"
          width={500}
          height={500}
          alt="student girl"
          // className="mx-auto"
          className="mx-auto md:w-full md:h-[40rem] w-[20rem] h-[20rem] object-contain"
        />
        <Image
          src="/heroSection/smile.svg"
          width={80}
          height={80}
          alt="smile"
          className="absolute md:top-60 md:left-14 top-28 left-0"
        />
        <Image
          src="/heroSection/bulb.svg"
          width={80}
          height={80}
          alt="bulb"
          className="absolute md:top-24 md:right-10 -top-0 -right-2"
        />
      </div>
    </section>
  );
};

export default HeroSection;
