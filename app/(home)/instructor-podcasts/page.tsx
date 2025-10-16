"use client";

import React from 'react'
import Image from 'next/image';

import filterIcon from "../../../public/fitler-icon.svg"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import useTranslation from "@/hooks/useTranslation";

const page = () => {
    const { t } = useTranslation();

  return (
    <div className="container mx-auto px-4 md:px-6 xl:px-0 my-24">


      <div className="mt-12 mb-4">
        <h4 className="text-[24px] font-medium font-pepi text-[#111111]">{t('UPDATE.INSTRUCTOR_PODCASTS_PAGE.PODCASTS')}</h4>
      </div>
      <div>

        {/* tabs section start */}
        <div>
          <Tabs defaultValue="active" className="w-full">
            <div className="flex justify-between flex-col lg:flex-row gap-3 ltr:flex-row rtl:flex-row-reverse">
              <div>
                <TabsList className="justify-start overflow-x-auto">
                  <div className="w-[510px] sm:w-full space-x-2 rtl:space-x-reverse flex ltr:flex-row rtl:flex-row-reverse">
                    <TabsTrigger value="active"
                      className="border border-[#D6DCD8] p-[10px] text-[#696E6A] text-sm bg-white font-bold rounded-[5px] min-w-[168px]  hover:border-[#0F431F] hover:text-[#0F431F] transition-colors duration-300 data-[state=active]:bg-[#0F431F]  data-[state=active]:text-white">
                      {t('UPDATE.INSTRUCTOR_PODCASTS_PAGE.ACTIVE')} (10)
                    </TabsTrigger>
                    <TabsTrigger
                      value="inactive"
                      className="border border-[#D6DCD8] p-[10px] text-[#696E6A] text-sm bg-white font-bold rounded-[5px] min-w-[168px]  hover:border-[#0F431F] hover:text-[#0F431F] transition-colors duration-300 data-[state=active]:bg-[#0F431F]  data-[state=active]:text-white" >
                      {t('UPDATE.INSTRUCTOR_PODCASTS_PAGE.INACTIVE')}(3)
                    </TabsTrigger>
                    <TabsTrigger
                      value="inreview"
                      className="border border-[#D6DCD8] p-[10px] text-[#696E6A] text-sm bg-white font-bold rounded-[5px] min-w-[168px]  hover:border-[#0F431F] hover:text-[#0F431F] transition-colors duration-300 data-[state=active]:bg-[#0F431F]  data-[state=active]:text-white" >
                      {t('UPDATE.INSTRUCTOR_PODCASTS_PAGE.IN_REVIEW')}(1)
                    </TabsTrigger>
                    <TabsTrigger
                      value="draft"
                      className="border border-[#D6DCD8] p-[10px] text-[#696E6A] text-sm bg-white font-bold rounded-[5px] min-w-[168px]  hover:border-[#0F431F] hover:text-[#0F431F] transition-colors duration-300 data-[state=active]:bg-[#0F431F]  data-[state=active]:text-white" >
                      {t('UPDATE.INSTRUCTOR_PODCASTS_PAGE.DRAFT')}(1)
                    </TabsTrigger>
                  </div>
                </TabsList>
              </div>
              <div>
                <a className="primary-button w-full lg:w-auto" href="javascript://">{t('UPDATE.INSTRUCTOR_PODCASTS_PAGE.ADD_NEW_COURSE')}</a>
              </div>
            </div>

            <div className="mb-7 mt-4 flex ltr:flex-row rtl:flex-row-reverse  gap-3">
              <div className="flex-1">
                <input
                  type="text"
                  placeholder={t('UPDATE.INSTRUCTOR_PODCASTS_PAGE.SEARCH_A_COURSE_BY_NAME')}
                  className="search-icon w-full h-[50px] px-10 py-2 text-sm  rounded-[5px] transition-colors duration-300 focus:outline-none  focus:border focus:border-primary text-[#111111] bg-[#F7F6F4]"
                />
              </div>
              <div>
                <a className="text-sm text-[#0F431F] font-bold rounded-[5px] gap-2 border border-[#0F431F] py-[14px] px-[20px] min-w-fit md:min-w-[120px] inline-flex items-center duration-300 transition-colors hover:border-[#000000] hover:text-[#000000]" href="javascript://">
                  <i><Image src={filterIcon} alt="Filter Icon" /></i><span className="hidden sm:block">Filter</span>
                </a>
              </div>
            </div>

            <>
              <TabsContent value="active">
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
                  <div className="dark:bg-gray-800 rounded-xl overflow-hidden transition-colors duration-300">
                    <div className="relative h-72 w-full">
                      <img
                        alt="Podcast name"
                        loading="lazy"
                        decoding="async"
                        data-nimg="fill"
                        className="object-cover rounded-2xl"
                        style={{
                          position: "absolute",
                          height: "100%",
                          width: "100%",
                          left: 0,
                          top: 0,
                          right: 0,
                          bottom: 0,
                          color: "transparent"
                        }}
                        sizes="100vw"
                        srcSet="/_next/image?url=%2Fpodcasts%2Fpodcast1.png&amp;w=640&amp;q=75 640w, /_next/image?url=%2Fpodcasts%2Fpodcast1.png&amp;w=750&amp;q=75 750w, /_next/image?url=%2Fpodcasts%2Fpodcast1.png&amp;w=828&amp;q=75 828w, /_next/image?url=%2Fpodcasts%2Fpodcast1.png&amp;w=1080&amp;q=75 1080w, /_next/image?url=%2Fpodcasts%2Fpodcast1.png&amp;w=1200&amp;q=75 1200w, /_next/image?url=%2Fpodcasts%2Fpodcast1.png&amp;w=1920&amp;q=75 1920w, /_next/image?url=%2Fpodcasts%2Fpodcast1.png&amp;w=2048&amp;q=75 2048w, /_next/image?url=%2Fpodcasts%2Fpodcast1.png&amp;w=3840&amp;q=75 3840w"
                        src="/_next/image?url=%2Fpodcasts%2Fpodcast1.png&amp;w=3840&amp;q=75"
                      />
                      <div className="absolute bottom-2 right-2 bg-primary text-white text-sm px-2 py-1 rounded flex items-center gap-1">
                        <svg
                          stroke="currentColor"
                          fill="currentColor"
                          strokeWidth="0"
                          viewBox="0 0 512 512"
                          className="text-xs"
                          height="1em"
                          width="1em"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <path d="M104 224H24c-13.255 0-24 10.745-24 24v240c0 13.255 10.745 24 24 24h80c13.255 0 24-10.745 24-24V248c0-13.255-10.745-24-24-24zM64 472c-13.255 0-24-10.745-24-24s10.745-24 24-24 24 10.745 24 24-10.745 24-24 24zM384 81.452c0 42.416-25.97 66.208-33.277 94.548h101.723c33.397 0 59.397 27.746 59.553 58.098.084 17.938-7.546 37.249-19.439 49.197l-.11.11c9.836 23.337 8.237 56.037-9.308 79.469 8.681 25.895-.069 57.704-16.382 74.757 4.298 17.598 2.244 32.575-6.148 44.632C440.202 511.587 389.616 512 346.839 512l-2.845-.001c-48.287-.017-87.806-17.598-119.56-31.725-15.957-7.099-36.821-15.887-52.651-16.178-6.54-.12-11.783-5.457-11.783-11.998v-213.77c0-3.2 1.282-6.271 3.558-8.521 39.614-39.144 56.648-80.587 89.117-113.111 14.804-14.832 20.188-37.236 25.393-58.902C282.515 39.293 291.817 0 312 0c24 0 72 8 72 81.452z"></path>
                        </svg>
                        100
                      </div>
                    </div>
                    <div className="flex justify-between items-center rtl:flex-row-reverse pt-2">
                      <div>
                        <h3 className="text-lg rtl:text-right font-semibold text-gray-800 dark:text-white">
                          {t('UPDATE.INSTRUCTOR_PODCASTS_PAGE.PODCAST_NAME_FIRST')}
                        </h3>
                        <div className="flex ltr:flex-row rtl:flex-row-reverse items-center text-sm text-gray-500 dark:text-gray-300 gap-2">
                          <svg
                            stroke="currentColor"
                            fill="currentColor"
                            strokeWidth="0"
                            viewBox="0 0 512 512"
                            className="text-xs"
                            height="1em"
                            width="1em"
                            xmlns="http://www.w3.org/2000/svg"
                          >
                            <path d="M256,8C119,8,8,119,8,256S119,504,256,504,504,393,504,256,393,8,256,8Zm92.49,313h0l-20,25a16,16,0,0,1-22.49,2.5h0l-67-49.72a40,40,0,0,1-15-31.23V112a16,16,0,0,1,16-16h32a16,16,0,0,1,16,16V256l58,42.5A16,16,0,0,1,348.49,321Z"></path>
                          </svg>
                          <span>44 min 15 sec</span>
                        </div>
                      </div>
                      <button className="mt-2 p-2 bg-primary text-white rounded-full w-10 h-10 flex items-center justify-center">
                        <svg
                          stroke="currentColor"
                          fill="currentColor"
                          strokeWidth="0"
                          viewBox="0 0 448 512"
                          height="1em"
                          width="1em"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <path d="M424.4 214.7L72.4 6.6C43.8-10.3 0 6.1 0 47.9V464c0 37.5 40.7 60.1 72.4 41.3l352-208c31.4-18.5 31.5-64.1 0-82.6z"></path>
                        </svg>
                      </button>
                    </div>
                  </div>
                  <div className="dark:bg-gray-800 rounded-xl overflow-hidden transition-colors duration-300">
                    <div className="relative h-72 w-full">
                      <img
                        alt="Podcast name"
                        loading="lazy"
                        decoding="async"
                        data-nimg="fill"
                        className="object-cover rounded-2xl"
                        style={{
                          position: "absolute",
                          height: "100%",
                          width: "100%",
                          left: 0,
                          top: 0,
                          right: 0,
                          bottom: 0,
                          color: "transparent"
                        }}
                        sizes="100vw"
                        srcSet="/_next/image?url=%2Fpodcasts%2Fpodcast1.png&amp;w=640&amp;q=75 640w, /_next/image?url=%2Fpodcasts%2Fpodcast1.png&amp;w=750&amp;q=75 750w, /_next/image?url=%2Fpodcasts%2Fpodcast1.png&amp;w=828&amp;q=75 828w, /_next/image?url=%2Fpodcasts%2Fpodcast1.png&amp;w=1080&amp;q=75 1080w, /_next/image?url=%2Fpodcasts%2Fpodcast1.png&amp;w=1200&amp;q=75 1200w, /_next/image?url=%2Fpodcasts%2Fpodcast1.png&amp;w=1920&amp;q=75 1920w, /_next/image?url=%2Fpodcasts%2Fpodcast1.png&amp;w=2048&amp;q=75 2048w, /_next/image?url=%2Fpodcasts%2Fpodcast1.png&amp;w=3840&amp;q=75 3840w"
                        src="/_next/image?url=%2Fpodcasts%2Fpodcast1.png&amp;w=3840&amp;q=75"
                      />
                      <div className="absolute bottom-2 right-2 bg-primary text-white text-sm px-2 py-1 rounded flex items-center gap-1">
                        <svg
                          stroke="currentColor"
                          fill="currentColor"
                          strokeWidth="0"
                          viewBox="0 0 512 512"
                          className="text-xs"
                          height="1em"
                          width="1em"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <path d="M104 224H24c-13.255 0-24 10.745-24 24v240c0 13.255 10.745 24 24 24h80c13.255 0 24-10.745 24-24V248c0-13.255-10.745-24-24-24zM64 472c-13.255 0-24-10.745-24-24s10.745-24 24-24 24 10.745 24 24-10.745 24-24 24zM384 81.452c0 42.416-25.97 66.208-33.277 94.548h101.723c33.397 0 59.397 27.746 59.553 58.098.084 17.938-7.546 37.249-19.439 49.197l-.11.11c9.836 23.337 8.237 56.037-9.308 79.469 8.681 25.895-.069 57.704-16.382 74.757 4.298 17.598 2.244 32.575-6.148 44.632C440.202 511.587 389.616 512 346.839 512l-2.845-.001c-48.287-.017-87.806-17.598-119.56-31.725-15.957-7.099-36.821-15.887-52.651-16.178-6.54-.12-11.783-5.457-11.783-11.998v-213.77c0-3.2 1.282-6.271 3.558-8.521 39.614-39.144 56.648-80.587 89.117-113.111 14.804-14.832 20.188-37.236 25.393-58.902C282.515 39.293 291.817 0 312 0c24 0 72 8 72 81.452z"></path>
                        </svg>
                        100
                      </div>
                    </div>
                    <div className="flex justify-between items-center rtl:flex-row-reverse pt-2">
                      <div>
                        <h3 className="text-lg rtl:text-right font-semibold text-gray-800 dark:text-white">
                          Podcast name first
                        </h3>
                        <div className="flex ltr:flex-row rtl:flex-row-reverse items-center text-sm text-gray-500 dark:text-gray-300 gap-2">
                          <svg
                            stroke="currentColor"
                            fill="currentColor"
                            strokeWidth="0"
                            viewBox="0 0 512 512"
                            className="text-xs"
                            height="1em"
                            width="1em"
                            xmlns="http://www.w3.org/2000/svg"
                          >
                            <path d="M256,8C119,8,8,119,8,256S119,504,256,504,504,393,504,256,393,8,256,8Zm92.49,313h0l-20,25a16,16,0,0,1-22.49,2.5h0l-67-49.72a40,40,0,0,1-15-31.23V112a16,16,0,0,1,16-16h32a16,16,0,0,1,16,16V256l58,42.5A16,16,0,0,1,348.49,321Z"></path>
                          </svg>
                          <span>44 min 15 sec</span>
                        </div>
                      </div>
                      <button className="mt-2 p-2 bg-primary text-white rounded-full w-10 h-10 flex items-center justify-center">
                        <svg
                          stroke="currentColor"
                          fill="currentColor"
                          strokeWidth="0"
                          viewBox="0 0 448 512"
                          height="1em"
                          width="1em"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <path d="M424.4 214.7L72.4 6.6C43.8-10.3 0 6.1 0 47.9V464c0 37.5 40.7 60.1 72.4 41.3l352-208c31.4-18.5 31.5-64.1 0-82.6z"></path>
                        </svg>
                      </button>
                    </div>
                  </div>
                  <div className="dark:bg-gray-800 rounded-xl overflow-hidden transition-colors duration-300">
                    <div className="relative h-72 w-full">
                      <img
                        alt="Podcast name"
                        loading="lazy"
                        decoding="async"
                        data-nimg="fill"
                        className="object-cover rounded-2xl"
                        style={{
                          position: "absolute",
                          height: "100%",
                          width: "100%",
                          left: 0,
                          top: 0,
                          right: 0,
                          bottom: 0,
                          color: "transparent"
                        }}
                        sizes="100vw"
                        srcSet="/_next/image?url=%2Fpodcasts%2Fpodcast1.png&amp;w=640&amp;q=75 640w, /_next/image?url=%2Fpodcasts%2Fpodcast1.png&amp;w=750&amp;q=75 750w, /_next/image?url=%2Fpodcasts%2Fpodcast1.png&amp;w=828&amp;q=75 828w, /_next/image?url=%2Fpodcasts%2Fpodcast1.png&amp;w=1080&amp;q=75 1080w, /_next/image?url=%2Fpodcasts%2Fpodcast1.png&amp;w=1200&amp;q=75 1200w, /_next/image?url=%2Fpodcasts%2Fpodcast1.png&amp;w=1920&amp;q=75 1920w, /_next/image?url=%2Fpodcasts%2Fpodcast1.png&amp;w=2048&amp;q=75 2048w, /_next/image?url=%2Fpodcasts%2Fpodcast1.png&amp;w=3840&amp;q=75 3840w"
                        src="/_next/image?url=%2Fpodcasts%2Fpodcast1.png&amp;w=3840&amp;q=75"
                      />
                      <div className="absolute bottom-2 right-2 bg-primary text-white text-sm px-2 py-1 rounded flex items-center gap-1">
                        <svg
                          stroke="currentColor"
                          fill="currentColor"
                          strokeWidth="0"
                          viewBox="0 0 512 512"
                          className="text-xs"
                          height="1em"
                          width="1em"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <path d="M104 224H24c-13.255 0-24 10.745-24 24v240c0 13.255 10.745 24 24 24h80c13.255 0 24-10.745 24-24V248c0-13.255-10.745-24-24-24zM64 472c-13.255 0-24-10.745-24-24s10.745-24 24-24 24 10.745 24 24-10.745 24-24 24zM384 81.452c0 42.416-25.97 66.208-33.277 94.548h101.723c33.397 0 59.397 27.746 59.553 58.098.084 17.938-7.546 37.249-19.439 49.197l-.11.11c9.836 23.337 8.237 56.037-9.308 79.469 8.681 25.895-.069 57.704-16.382 74.757 4.298 17.598 2.244 32.575-6.148 44.632C440.202 511.587 389.616 512 346.839 512l-2.845-.001c-48.287-.017-87.806-17.598-119.56-31.725-15.957-7.099-36.821-15.887-52.651-16.178-6.54-.12-11.783-5.457-11.783-11.998v-213.77c0-3.2 1.282-6.271 3.558-8.521 39.614-39.144 56.648-80.587 89.117-113.111 14.804-14.832 20.188-37.236 25.393-58.902C282.515 39.293 291.817 0 312 0c24 0 72 8 72 81.452z"></path>
                        </svg>
                        100
                      </div>
                    </div>
                    <div className="flex justify-between items-center rtl:flex-row-reverse pt-2">
                      <div>
                        <h3 className="text-lg rtl:text-right font-semibold text-gray-800 dark:text-white">
                          Podcast name first
                        </h3>
                        <div className="flex ltr:flex-row rtl:flex-row-reverse items-center text-sm text-gray-500 dark:text-gray-300 gap-2">
                          <svg
                            stroke="currentColor"
                            fill="currentColor"
                            strokeWidth="0"
                            viewBox="0 0 512 512"
                            className="text-xs"
                            height="1em"
                            width="1em"
                            xmlns="http://www.w3.org/2000/svg"
                          >
                            <path d="M256,8C119,8,8,119,8,256S119,504,256,504,504,393,504,256,393,8,256,8Zm92.49,313h0l-20,25a16,16,0,0,1-22.49,2.5h0l-67-49.72a40,40,0,0,1-15-31.23V112a16,16,0,0,1,16-16h32a16,16,0,0,1,16,16V256l58,42.5A16,16,0,0,1,348.49,321Z"></path>
                          </svg>
                          <span>44 min 15 sec</span>
                        </div>
                      </div>
                      <button className="mt-2 p-2 bg-primary text-white rounded-full w-10 h-10 flex items-center justify-center">
                        <svg
                          stroke="currentColor"
                          fill="currentColor"
                          strokeWidth="0"
                          viewBox="0 0 448 512"
                          height="1em"
                          width="1em"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <path d="M424.4 214.7L72.4 6.6C43.8-10.3 0 6.1 0 47.9V464c0 37.5 40.7 60.1 72.4 41.3l352-208c31.4-18.5 31.5-64.1 0-82.6z"></path>
                        </svg>
                      </button>
                    </div>
                  </div>
                  <div className="dark:bg-gray-800 rounded-xl overflow-hidden transition-colors duration-300">
                    <div className="relative h-72 w-full">
                      <img
                        alt="Podcast name"
                        loading="lazy"
                        decoding="async"
                        data-nimg="fill"
                        className="object-cover rounded-2xl"
                        style={{
                          position: "absolute",
                          height: "100%",
                          width: "100%",
                          left: 0,
                          top: 0,
                          right: 0,
                          bottom: 0,
                          color: "transparent"
                        }}
                        sizes="100vw"
                        srcSet="/_next/image?url=%2Fpodcasts%2Fpodcast1.png&amp;w=640&amp;q=75 640w, /_next/image?url=%2Fpodcasts%2Fpodcast1.png&amp;w=750&amp;q=75 750w, /_next/image?url=%2Fpodcasts%2Fpodcast1.png&amp;w=828&amp;q=75 828w, /_next/image?url=%2Fpodcasts%2Fpodcast1.png&amp;w=1080&amp;q=75 1080w, /_next/image?url=%2Fpodcasts%2Fpodcast1.png&amp;w=1200&amp;q=75 1200w, /_next/image?url=%2Fpodcasts%2Fpodcast1.png&amp;w=1920&amp;q=75 1920w, /_next/image?url=%2Fpodcasts%2Fpodcast1.png&amp;w=2048&amp;q=75 2048w, /_next/image?url=%2Fpodcasts%2Fpodcast1.png&amp;w=3840&amp;q=75 3840w"
                        src="/_next/image?url=%2Fpodcasts%2Fpodcast1.png&amp;w=3840&amp;q=75"
                      />
                      <div className="absolute bottom-2 right-2 bg-primary text-white text-sm px-2 py-1 rounded flex items-center gap-1">
                        <svg
                          stroke="currentColor"
                          fill="currentColor"
                          strokeWidth="0"
                          viewBox="0 0 512 512"
                          className="text-xs"
                          height="1em"
                          width="1em"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <path d="M104 224H24c-13.255 0-24 10.745-24 24v240c0 13.255 10.745 24 24 24h80c13.255 0 24-10.745 24-24V248c0-13.255-10.745-24-24-24zM64 472c-13.255 0-24-10.745-24-24s10.745-24 24-24 24 10.745 24 24-10.745 24-24 24zM384 81.452c0 42.416-25.97 66.208-33.277 94.548h101.723c33.397 0 59.397 27.746 59.553 58.098.084 17.938-7.546 37.249-19.439 49.197l-.11.11c9.836 23.337 8.237 56.037-9.308 79.469 8.681 25.895-.069 57.704-16.382 74.757 4.298 17.598 2.244 32.575-6.148 44.632C440.202 511.587 389.616 512 346.839 512l-2.845-.001c-48.287-.017-87.806-17.598-119.56-31.725-15.957-7.099-36.821-15.887-52.651-16.178-6.54-.12-11.783-5.457-11.783-11.998v-213.77c0-3.2 1.282-6.271 3.558-8.521 39.614-39.144 56.648-80.587 89.117-113.111 14.804-14.832 20.188-37.236 25.393-58.902C282.515 39.293 291.817 0 312 0c24 0 72 8 72 81.452z"></path>
                        </svg>
                        100
                      </div>
                    </div>
                    <div className="flex justify-between items-center rtl:flex-row-reverse pt-2">
                      <div>
                        <h3 className="text-lg rtl:text-right font-semibold text-gray-800 dark:text-white">
                          Podcast name last
                        </h3>
                        <div className="flex ltr:flex-row rtl:flex-row-reverse items-center text-sm text-gray-500 dark:text-gray-300 gap-2">
                          <svg
                            stroke="currentColor"
                            fill="currentColor"
                            strokeWidth="0"
                            viewBox="0 0 512 512"
                            className="text-xs"
                            height="1em"
                            width="1em"
                            xmlns="http://www.w3.org/2000/svg"
                          >
                            <path d="M256,8C119,8,8,119,8,256S119,504,256,504,504,393,504,256,393,8,256,8Zm92.49,313h0l-20,25a16,16,0,0,1-22.49,2.5h0l-67-49.72a40,40,0,0,1-15-31.23V112a16,16,0,0,1,16-16h32a16,16,0,0,1,16,16V256l58,42.5A16,16,0,0,1,348.49,321Z"></path>
                          </svg>
                          <span>44 min 15 sec</span>
                        </div>
                      </div>
                      <button className="mt-2 p-2 bg-primary text-white rounded-full w-10 h-10 flex items-center justify-center">
                        <svg
                          stroke="currentColor"
                          fill="currentColor"
                          strokeWidth="0"
                          viewBox="0 0 448 512"
                          height="1em"
                          width="1em"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <path d="M424.4 214.7L72.4 6.6C43.8-10.3 0 6.1 0 47.9V464c0 37.5 40.7 60.1 72.4 41.3l352-208c31.4-18.5 31.5-64.1 0-82.6z"></path>
                        </svg>
                      </button>
                    </div>
                  </div>
                </div>

              </TabsContent>

              <TabsContent value="inactive">
                <div className="rtl:text-right">
                  {t('UPDATE.INSTRUCTOR_PODCASTS_PAGE.INACTIVE_CONTENT')}
                </div>
              </TabsContent>

              <TabsContent value="inreview">
                <div className="rtl:text-right">
                  {t('UPDATE.INSTRUCTOR_PODCASTS_PAGE.IN_REVIEW_CONTENT')}
                </div>
              </TabsContent>

              <TabsContent value="draft">
                <div className="rtl:text-right">
                {t('UPDATE.INSTRUCTOR_PODCASTS_PAGE.DRAFT_CONTENT')}
                </div>
              </TabsContent>
            </>
          </Tabs>
        </div>
        {/* tabs section end */}


      </div>


    </div>
  )
}

export default page