"use client";

import React, { useState } from 'react'
import Image from 'next/image';

import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import checkIcon from "../../../public/check-icon.svg"
import checkIcon2 from "../../../public/check-icon-2.svg"
import crossIcon from "../../../public/cross-icon.svg"
import CreditAddons from '@/components/modal/CreditAddones';
import useTranslation from "@/hooks/useTranslation";


const chooseplan = () => {
    const { t } = useTranslation();

  const [AddonsCredit, setAddonsCredit] = useState(false);
  return (
    <div className="container mx-auto px-4 md:px-6 xl:px-0 my-20 mt-[130px]">
      <h2 className="capitalize text-[#1E242C] text-[40px] text-center font-medium mb-4 font-pepi">{t('UPDATE.PRICING_PAGE.CHOOSE_YOUR_PLAN')}</h2>

      {/* tabs start */}
      <div className="pt-4">
        <Tabs defaultValue="Monthly" className="w-full">
          <div className="custom-tab">
            <TabsList className="border flex flex-row rtl:flex-row-reverse">
              <TabsTrigger
                value="Monthly"
                className="data-[state=active]:bg-[#0F431F] data-[state=active]:text-white text-[#848D9B] bg-transparent rounded-[5px] px-6 py-2 transition-colors"
              >
                {t('UPDATE.PRICING_PAGE.MONTHLY')}
              </TabsTrigger>
              <TabsTrigger
                value="Annual"
                className="data-[state=active]:bg-[#0F431F] data-[state=active]:text-white text-[#848D9B] bg-transparent rounded-[5px] px-6 py-2 transition-colors"
              >
                {t('UPDATE.PRICING_PAGE.ANNUAL')}
              </TabsTrigger>
            </TabsList>
          </div>

          <>
            <div className="mt-[30px]">
              <TabsContent value="Monthly">
                <div className="flex flex-col md:flex-row rtl:md:flex-row-reverse gap-3">
                  <div className="flex-1">
                    <div className="w-full bg-white rounded-[24px] border p-4 flex flex-col items-center custom-shadow">
                      <div className="text-center mt-2">
                        <h2 className="capitalize text-[#0F431F] font-bold text-2xl font-pepi">{t('UPDATE.PRICING_PAGE.FREE_TIER')}</h2>
                        <p className="text-[#111111] text-[28px] font-bold mt-2 mb-7">{t('UPDATE.PRICING_PAGE.FREE')}</p>
                      </div>

                      <ul className="w-full space-y-4">
                        {[...Array(4)].map((_, i) => (
                          <li key={`free-yes-${i}`} className="flex justify-between items-center text-[#696E6A] text-base rtl:flex-row-reverse">
                            <span>{t('UPDATE.PRICING_PAGE.QUISQUE_POSUERE')}</span>
                            <span className="text-green-700 text-xl">
                              <Image src={checkIcon} alt="Check Icon" />
                            </span>
                          </li>
                        ))}
                        {[...Array(5)].map((_, i) => (
                          <li key={`free-no-${i}`} className="flex justify-between items-center text-[#696E6A] text-base rtl:flex-row-reverse">
                            <span>{t('UPDATE.PRICING_PAGE.QUISQUE_POSUERE')}</span>
                            <span className="text-red-600 text-xl">
                              <Image src={crossIcon} alt="Cross Icon" />
                            </span>
                          </li>
                        ))}
                      </ul>

                      <button onClick={() => setAddonsCredit(true)} className="w-full bg-green-900 hover:bg-primary/90 ring-offset-background transition-colors  text-white font-semibold p-[11px] rounded mt-8">
                        {t('UPDATE.PRICING_PAGE.GET_STARTED')}
                      </button>
                    </div>
                  </div>

                  <div className="flex-1">
                    <div className="w-full bg-white rounded-[24px] border p-4 flex flex-col items-center custom-shadow">
                      <div className="text-center mt-2">
                        <h2 className="capitalize text-[#0F431F] font-bold text-2xl font-pepi">{t('UPDATE.PRICING_PAGE.ESSENTIAL')}</h2>
                        <p className="text-[#111111] text-[28px] font-bold mt-2 mb-7">{t('UPDATE.PRICING_PAGE.RS_10_MONTH')}</p>
                      </div>

                      <ul className="w-full space-y-4">
                        {[...Array(4)].map((_, i) => (
                          <li key={`ess-yes-${i}`} className="flex justify-between items-center text-[#696E6A] text-base rtl:flex-row-reverse">
                            <span>{t('UPDATE.PRICING_PAGE.QUISQUE_POSUERE')}</span>
                            <span className="text-green-700 text-xl">
                              <Image src={checkIcon} alt="Check Icon" />
                            </span>
                          </li>
                        ))}
                        {[...Array(5)].map((_, i) => (
                          <li key={`ess-no-${i}`} className="flex justify-between items-center text-[#696E6A] text-base rtl:flex-row-reverse">
                            <span>{t('UPDATE.PRICING_PAGE.QUISQUE_POSUERE')}</span>
                            <span className="text-red-600 text-xl">
                              <Image src={crossIcon} alt="Cross Icon" />
                            </span>
                          </li>
                        ))}
                      </ul>

                      <button className="w-full bg-green-900 hover:bg-primary/90 ring-offset-background transition-colors  text-white font-semibold p-[11px] rounded mt-8">
                        {t('UPDATE.PRICING_PAGE.PROCEED_TO_PAYMENT')}
                      </button>
                    </div>
                  </div>

                  <div className="flex-1">
                    <div className="w-full bg-white rounded-[24px] border p-4 flex flex-col items-center custom-shadow">
                      <div className="text-center mt-2">
                        <h2 className="capitalize text-[#0F431F] font-bold text-2xl font-pepi">{t('UPDATE.PRICING_PAGE.CREDIT_ADD_ONS')}</h2>
                        <p className="text-[#111111] text-[28px] font-bold mt-2 mb-7">{t('UPDATE.PRICING_PAGE.RS_15_MONTH')}</p>
                      </div>

                      <ul className="w-full space-y-4">
                        {[...Array(4)].map((_, i) => (
                          <li key={`pro-yes-${i}`} className="flex justify-between items-center text-[#696E6A] text-base rtl:flex-row-reverse">
                            <span>{t('UPDATE.PRICING_PAGE.QUISQUE_POSUERE')}</span>
                            <span className="text-green-700 text-xl">
                              <Image src={checkIcon2} alt="Check Icon" />
                            </span>
                          </li>
                        ))}
                        {[...Array(5)].map((_, i) => (
                          <li key={`pro-no-${i}`} className="flex justify-between items-center text-[#696E6A] text-base rtl:flex-row-reverse">
                            <span>{t('UPDATE.PRICING_PAGE.QUISQUE_POSUERE')}</span>
                            <span className="text-red-600 text-xl">
                              <Image src={checkIcon2} alt="Cross Icon" />
                            </span>
                          </li>
                        ))}
                      </ul>

                      <button className="w-full bg-green-900 hover:bg-primary/90 ring-offset-background transition-colors  text-white font-semibold p-[11px] rounded mt-8">
                        {t('UPDATE.PRICING_PAGE.PROCEED_TO_PAYMENT')}
                      </button>
                    </div>
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="Annual">
             <div className="flex flex-col md:flex-row rtl:md:flex-row-reverse gap-3">
                  <div className="flex-1">
                    <div className="w-full bg-white rounded-[24px] border p-4 flex flex-col items-center custom-shadow">
                      <div className="text-center mt-2">
                        <h2 className="capitalize text-[#0F431F] font-bold text-2xl font-pepi">{t('UPDATE.PRICING_PAGE.FREE_TIER')}</h2>
                        <p className="text-[#111111] text-[28px] font-bold mt-2 mb-7">{t('UPDATE.PRICING_PAGE.FREE')}</p>
                      </div>

                      <ul className="w-full space-y-4">
                        {[...Array(4)].map((_, i) => (
                          <li key={`free-yes-${i}`} className="flex justify-between items-center text-[#696E6A] text-base rtl:flex-row-reverse">
                            <span>{t('UPDATE.PRICING_PAGE.QUISQUE_POSUERE')}</span>
                            <span className="text-green-700 text-xl">
                              <Image src={checkIcon} alt="Check Icon" />
                            </span>
                          </li>
                        ))}
                        {[...Array(5)].map((_, i) => (
                          <li key={`free-no-${i}`} className="flex justify-between items-center text-[#696E6A] text-base rtl:flex-row-reverse">
                            <span>{t('UPDATE.PRICING_PAGE.QUISQUE_POSUERE')}</span>
                            <span className="text-red-600 text-xl">
                              <Image src={crossIcon} alt="Cross Icon" />
                            </span>
                          </li>
                        ))}
                      </ul>

                      <button onClick={() => setAddonsCredit(true)} className="w-full bg-green-900 hover:bg-primary/90 ring-offset-background transition-colors  text-white font-semibold p-[11px] rounded mt-8">
                        {t('UPDATE.PRICING_PAGE.GET_STARTED')}
                      </button>
                    </div>
                  </div>

                  <div className="flex-1">
                    <div className="w-full bg-white rounded-[24px] border p-4 flex flex-col items-center custom-shadow">
                      <div className="text-center mt-2">
                        <h2 className="capitalize text-[#0F431F] font-bold text-2xl font-pepi">{t('UPDATE.PRICING_PAGE.ESSENTIAL')}</h2>
                        <p className="text-[#111111] text-[28px] font-bold mt-2 mb-7">{t('UPDATE.PRICING_PAGE.RS_100_ANNUAL')}</p>
                      </div>

                      <ul className="w-full space-y-4">
                        {[...Array(4)].map((_, i) => (
                          <li key={`ess-yes-${i}`} className="flex justify-between items-center text-[#696E6A] text-base rtl:flex-row-reverse">
                            <span>{t('UPDATE.PRICING_PAGE.QUISQUE_POSUERE')}</span>
                            <span className="text-green-700 text-xl">
                              <Image src={checkIcon} alt="Check Icon" />
                            </span>
                          </li>
                        ))}
                        {[...Array(5)].map((_, i) => (
                          <li key={`ess-no-${i}`} className="flex justify-between items-center text-[#696E6A] text-base rtl:flex-row-reverse">
                            <span>{t('UPDATE.PRICING_PAGE.QUISQUE_POSUERE')}</span>
                            <span className="text-red-600 text-xl">
                              <Image src={crossIcon} alt="Cross Icon" />
                            </span>
                          </li>
                        ))}
                      </ul>

                      <button className="w-full bg-green-900 hover:bg-primary/90 ring-offset-background transition-colors  text-white font-semibold p-[11px] rounded mt-8">
                        {t('UPDATE.PRICING_PAGE.PROCEED_TO_PAYMENT')}
                      </button>
                    </div>
                  </div>

                  <div className="flex-1">
                    <div className="w-full bg-white rounded-[24px] border p-4 flex flex-col items-center custom-shadow">
                      <div className="text-center mt-2">
                        <h2 className="capitalize text-[#0F431F] font-bold text-2xl font-pepi">{t('UPDATE.PRICING_PAGE.CREDIT_ADD_ONS')}</h2>
                        <p className="text-[#111111] text-[28px] font-bold mt-2 mb-7">{t('UPDATE.PRICING_PAGE.RS_155_ANNUAL')}</p>
                      </div>

                      <ul className="w-full space-y-4">
                        {[...Array(4)].map((_, i) => (
                          <li key={`pro-yes-${i}`} className="flex justify-between items-center text-[#696E6A] text-base rtl:flex-row-reverse">
                            <span>{t('UPDATE.PRICING_PAGE.QUISQUE_POSUERE')}</span>
                            <span className="text-green-700 text-xl">
                              <Image src={checkIcon2} alt="Check Icon" />
                            </span>
                          </li>
                        ))}
                        {[...Array(5)].map((_, i) => (
                          <li key={`pro-no-${i}`} className="flex justify-between items-center text-[#696E6A] text-base rtl:flex-row-reverse">
                            <span>{t('UPDATE.PRICING_PAGE.QUISQUE_POSUERE')}</span>
                            <span className="text-red-600 text-xl">
                              <Image src={checkIcon2} alt="Cross Icon" />
                            </span>
                          </li>
                        ))}
                      </ul>

                      <button className="w-full bg-green-900 hover:bg-primary/90 ring-offset-background transition-colors  text-white font-semibold p-[11px] rounded mt-8">
                        {t('UPDATE.PRICING_PAGE.PROCEED_TO_PAYMENT')}
                      </button>
                    </div>
                  </div>
                </div>
              </TabsContent>
            </div>
          </>
        </Tabs>
      </div>
      {/* tabs end */}


      {AddonsCredit && (
        <CreditAddons
          isOpen={AddonsCredit}
          onClose={() => setAddonsCredit(false)}
        />
      )}
    </div>

  )
}

export default chooseplan