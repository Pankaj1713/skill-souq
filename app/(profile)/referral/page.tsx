"use client";

import React, { useState, useEffect } from "react";
import { useSelector } from "react-redux";
import { RootState } from "@/store/store";
import useTranslation from "@/hooks/useTranslation";

import Image from "next/image";
import referral from "../../../public/referral.svg";
import userIcon from "../../../public/user-icon.svg";
import coinIcon from "../../../public/coin-icon-2.svg";
import BackButtton from "@/components/auth/BackButtton";

const overview = () => {
  const { t } = useTranslation();

  const { profile } = useSelector((state: RootState) => state.profile);
  const [referralLink, setReferralLink] = useState("");
  const [copySuccess, setCopySuccess] = useState(false);
  const [showShareModal, setShowShareModal] = useState(false);

  useEffect(() => {
    if (profile?.referralCode) {
      const link = profile.referralCode;
      setReferralLink(link);
    }
  }, [profile?.referralCode]);

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(referralLink);
      setCopySuccess(true);
      setTimeout(() => setCopySuccess(false), 2000);
    } catch (err) {
      console.error("Failed to copy: ", err);
    }
  };

  const shareToWhatsApp = () => {
    const message = `Join me on SkillSouq! Use my referral code: ${profile?.referralCode}\n${referralLink}`;
    const url = `https://wa.me/?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank");
  };

  const shareToTwitter = () => {
    const message = `Join me on SkillSouq! Use my referral code: ${profile?.referralCode}`;
    const url = `https://twitter.com/intent/tweet?text=${encodeURIComponent(
      message
    )}&url=${encodeURIComponent(referralLink)}`;
    window.open(url, "_blank");
  };

  const shareToFacebook = () => {
    const url = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(
      referralLink
    )}`;
    window.open(url, "_blank");
  };

  return (
    <div>
      <h2 className="hidden sm:block capitalize text-2xl text-[#111111]	font-medium font-pep mb-6 mt-4">
        {t('UPDATE.PROFILE_REFFERAL_PAGE.REFERRAL')}
      </h2>
      <BackButtton title="Referral" />
      <div className="max-w-[100%] xl:max-w-[515px]">
        <div>
          <Image className="w-full" src={referral} alt="Referral Img" />
        </div>

        <div className="flex gap-4 mt-8">
          <div className="bg-[#BFA8FF] rounded-[20px] p-4  h-auto sm:min-h-[196px] flex flex-1 items-center text-center sm:text-start">
            <div>
              <h4 className="text-[40px] text-[#111111] font-semibold mb-2">
                {profile?.invitedUsers?.length || 0}
              </h4>
              <div className="flex gap-3">
                <div className="hidden sm:block">
                  <Image src={userIcon} alt="Referral Img" />
                </div>
                <p className="flex-1 text-lg text-[#111111] font-medium">
                  {t('UPDATE.PROFILE_REFFERAL_PAGE.USERS_INVITED')}
                </p>
              </div>
            </div>
          </div>
          <div className="bg-[#FEE6C2] rounded-[20px] p-4 h-auto sm:min-h-[196px] flex flex-1 items-center text-center sm:text-start">
            <div>
              <h4 className="text-[40px] text-[#111111] font-semibold mb-2">
                {profile?.earnedCoins || 0}
              </h4>
              <div className="flex gap-3">
                <div className="hidden sm:block">
                  <Image src={coinIcon} alt="Coin Icon" />
                </div>
                <p className="flex-1 text-lg text-[#111111] font-medium">
                  {t('UPDATE.PROFILE_REFFERAL_PAGE.COINS_EARNED')}
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12">
          <div className="mb-6">
            <h4 className="text-[#050B20] text-xl font-semibold mb-3">
              {t('UPDATE.PROFILE_REFFERAL_PAGE.INVITE_YOUR_FRIENDS')}
            </h4>
            <p className="text-[#050B20] text-base">
              {t('UPDATE.PROFILE_REFFERAL_PAGE.SHARE_YOUR_REFERRAL')}
            </p>
          </div>

      
          <div className="relative">
            <input
              type="text"
              value={referralLink}
              readOnly
              className="w-full h-[50px] px-5 py-2 pe-16 text-sm border border-[#D6DCD8] rounded-[5px] transition-colors duration-300 focus:outline-none  focus:border focus:border-primary text-[#111111]"
            />
            <button
              onClick={copyToClipboard}
              className="absolute end-6 top-[11px] text-base text-[#111111] underline hover:text-[#0F431F] transition-colors duration-300"
            >
              {copySuccess ? t('UPDATE.PROFILE_REFFERAL_PAGE.COPIED') : t('UPDATE.PROFILE_REFFERAL_PAGE.TAP_TO_COPY')}
            </button>
          </div>
          <div className="pt-6">
            <button
              type="submit"
              className="primary-button w-full"
              onClick={() => setShowShareModal(true)}
            >
              {t('UPDATE.PROFILE_REFFERAL_PAGE.SEND_INVITE')}
            </button>
          </div>
        </div>
      </div>

      {/* Share Modal */}
      {showShareModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg p-6 max-w-md w-full">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xl font-semibold text-[#050B20]">
                {t('UPDATE.PROFILE_REFFERAL_PAGE.SHARE_REFERRAL_LINK')}
              </h3>
              <button
                onClick={() => setShowShareModal(false)}
                className="text-gray-500 hover:text-gray-700 text-2xl"
              >
                ×
              </button>
            </div>

            <p className="text-gray-600 mb-6">
              {t('UPDATE.PROFILE_REFFERAL_PAGE.SHARE_YOUR_REFERRAL_LINK')}
            </p>

            <div className="space-y-3">
              <button
                onClick={shareToWhatsApp}
                className="w-full flex items-center justify-center gap-3 px-4 py-3 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors"
              >
                <svg
                  className="w-5 h-5"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488" />
                </svg>
                {t('UPDATE.PROFILE_REFFERAL_PAGE.SHARE_ON_WHATSAPP')}
              </button>

              <button
                onClick={shareToTwitter}
                className="w-full flex items-center justify-center gap-3 px-4 py-3 bg-black text-white rounded-lg hover:bg-gray-800 transition-colors"
              >
                <svg
                  className="w-5 h-5"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
                {t('UPDATE.PROFILE_REFFERAL_PAGE.SHARE_ON_X_(TWITTER)')}
              </button>

              <button
                onClick={shareToFacebook}
                className="w-full flex items-center justify-center gap-3 px-4 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                <svg
                  className="w-5 h-5"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                </svg>
                {t('UPDATE.PROFILE_REFFERAL_PAGE.SHARE_ON_FACEBOOK')}
              </button>
            </div>

            <div className="mt-6 pt-4 border-t">
              <button
                onClick={() => setShowShareModal(false)}
                className="w-full px-4 py-2 text-gray-600 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
              >
                {t('UPDATE.PROFILE_REFFERAL_PAGE.CANCEL')}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default overview;
