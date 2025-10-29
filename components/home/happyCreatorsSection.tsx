"use client";

import Image from "next/image";
import Link from "next/link";
import useTranslation from "@/hooks/useTranslation";

const HappyCreatorsSection = () => {
  const { t } = useTranslation();
  return (
    <section className="bg-white dark:bg-gray-900 py-12">
      <div className="bg-primary text-white">
        <div className="container mx-auto px-4 md:px-6 xl:px-0">
          <div className="flex flex-col items-center justify-between gap-6 py-6 md:py-16 px-4 mb-12 md:flex-row md:gap-12 md:px-28">
            <div className="w-32 h-32 relative md:w-56 md:h-56">
              <Image
                src="/calendar.png"
                alt="Calendar Icon"
                fill
                className="object-contain"
              />
            </div>
            <div className="text-center flex flex-col items-center md:text-start md:items-end">
              <h2 className="capitalize font-pepi text-xl font-medium md:text-4xl lg:text-4xl">
                {t('UPDATE.HAPPY_CREATORS_SECTION.HEADING')}
              </h2>
              <p className="text-md mt-2 max-w-sm md:max-w-md text-end">
                {t('UPDATE.HAPPY_CREATORS_SECTION.SUB_HEADING')}
              </p>
              <div className="w-full flex justify-center mt-4 md:justify-end md:mt-4">
                <Link
                  className="bg-black text-white font-bold px-5 py-3 rounded-md hover:opacity-90"
                  href={"/courses?paid=free"}
                >
                  {t('UPDATE.HAPPY_CREATORS_SECTION.BUTTON')}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Grid Section */}
      <div className="container mx-auto px-4 md:px-6 xl:px-0">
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
            200 <span className="mb-2">+</span>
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

          <div className="text:2xl md:text-3xl font-semibold bg-[#D2F98B] rounded-lg p-6 flex items-center">
            <div className="flex flex-col justify-start items-start">
              <p>{t('UPDATE.HAPPY_CREATORS_SECTION.HOW_TO_BECOME_A')}</p>
              <p>{t('UPDATE.HAPPY_CREATORS_SECTION.CONTENT_CREATOR')}</p>
              <div className="mt-4 text-xl text-start">
                <svg
                  width="56"
                  height="22"
                  viewBox="0 0 56 22"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M44.4496 6.21738C43.9615 5.72922 43.9615 4.93777 44.4496 4.44961C44.9378 3.96146 45.7292 3.96146 46.2174 4.44961L52.884 11.1163C53.3722 11.6044 53.3722 12.3959 52.884 12.884L46.2174 19.5507C45.7292 20.0389 44.9378 20.0389 44.4496 19.5507C43.9615 19.0626 43.9615 18.2711 44.4496 17.7829L48.9824 13.2502H2.8335C2.14314 13.2502 1.5835 12.6905 1.5835 12.0002C1.5835 11.3098 2.14314 10.7502 2.8335 10.7502H48.9824L44.4496 6.21738Z"
                    fill="#0F431F"
                  />
                </svg>
              </div>
            </div>
          </div>

          <div className="text-white text:2xl md:text-3xl bg-primary font-pepi font-medium rounded-lg p-6 flex items-center ">
            <div className="flex flex-col justify-start items-start">
              <p>{t('UPDATE.HAPPY_CREATORS_SECTION.START_YOUR_OWN')}</p>
              <p>{t('UPDATE.HAPPY_CREATORS_SECTION.CREATOR_JOURNEY')}</p>
              <div className="mt-4 text-xl text-start">
                <svg
                  width="56"
                  height="22"
                  viewBox="0 0 56 22"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M44.4496 6.21738C43.9615 5.72922 43.9615 4.93777 44.4496 4.44961C44.9378 3.96146 45.7292 3.96146 46.2174 4.44961L52.884 11.1163C53.3722 11.6044 53.3722 12.3959 52.884 12.884L46.2174 19.5507C45.7292 20.0389 44.9378 20.0389 44.4496 19.5507C43.9615 19.0626 43.9615 18.2711 44.4496 17.7829L48.9824 13.2502H2.8335C2.14314 13.2502 1.5835 12.6905 1.5835 12.0002C1.5835 11.3098 2.14314 10.7502 2.8335 10.7502H48.9824L44.4496 6.21738Z"
                    fill="#D2F98B"
                  />
                </svg>
              </div>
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

          {/* <div className="flex items-start justify-center flex-col col-span-2 md:col-span-1 text-primary text-[50px] md:text-[50px] leading-tight ml-4">
          <p>Happy</p>
          <p>Creators</p>
        </div> */}
          <div className="font-pepi flex flex-col items-center justify-center text-3xl md:text-6xl font-medium">
            <p>{t('UPDATE.HAPPY_CREATORS_SECTION.HAPPY')}</p>
            <p>{t('UPDATE.HAPPY_CREATORS_SECTION.CREATORS')}</p>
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
      </div>
    </section>
  );
};

export default HappyCreatorsSection;
