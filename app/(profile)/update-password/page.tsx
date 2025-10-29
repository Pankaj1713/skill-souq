"use client";

import React, { useState } from 'react'
import Image from 'next/image';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';
import { useRouter } from 'next/navigation';
import useTranslation from "@/hooks/useTranslation";

import closeEye from "@/app/assets/images/closeEye.svg";
import openEye from "@/app/assets/images/openEye.svg";
import BackButtton from '@/components/auth/BackButtton';
import { changePasswordApi } from '@/api/user/ApiService';

type FormData = {
  oldPassword: string;
  newPassword: string;
  confirmPassword: string;
};

const page = () => {
  const { t } = useTranslation();

  const router = useRouter();
  const [showOldPassword, setShowOldPassword] = useState(true);
  const [showNewPassword, setShowNewPassword] = useState(true);
  const [showConfirmPassword, setShowConfirmPassword] = useState(true);
  const [isLoading, setIsLoading] = useState(false);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<FormData>();

  const newPassword = watch("newPassword");

  const onSubmit = async (data: FormData) => {
    try {
      setIsLoading(true);
      await changePasswordApi({
        oldPassword: data.oldPassword,
        newPassword: data.newPassword,
      });
      toast.success(t("UPDATE.UPDATE_PASSWORD_PAGE.PASSWORD_UPDATED_SUCCESSFULLY"));
      router.push("/edit-profile");
    } catch (error: any) {
      const message = error?.response?.data?.message || t("UPDATE.UPDATE_PASSWORD_PAGE.FAILED_TO_UPDATE");
      toast.error(message);
      setIsLoading(false);
    }
  };

  return (
    <div>
      <h2 className="hidden sm:block capitalize text-2xl text-[#111111]	font-medium font-pep mb-6 mt-4">{t('UPDATE.UPDATE_PASSWORD_PAGE.UPDATE_PASSWORD')}</h2>
      <BackButtton title="Update Password" />
      <form className="space-y-4 lg:max-w-[660px]" onSubmit={handleSubmit(onSubmit)}>

        {/* Old Password */}
        <div>
          <label className="block text-sm text-[#111111] mb-1">
            {t('UPDATE.UPDATE_PASSWORD_PAGE.OLD_PASSWORD')}
          </label>
          <div className="relative">
            <input
              type={showOldPassword ? "password" : "text"}
              placeholder={t('UPDATE.UPDATE_PASSWORD_PAGE.OLD_PASSWORD')}
              className={`w-full h-[50px] px-5 py-2 pr-16 text-sm border ${
                errors.oldPassword ? "border-red-500" : "border-[#D6DCD8]"
              } rounded-[5px] transition-colors duration-300 focus:outline-none focus:border focus:border-primary text-[#111111]`}
              {...register("oldPassword", {
                required: t('UPDATE.UPDATE_PASSWORD_PAGE.OLD_PASSWORD_VALIDATION'),
              })}
            />
            <button
              type="button"
              className="absolute right-6 top-1/2 transform -translate-y-1/2"
              onClick={() => setShowOldPassword(!showOldPassword)}
            >
              {showOldPassword ? (
                <Image className="w-[16px] h-[16px]" src={closeEye} alt="Hide Password" />
              ) : (
                <Image className="w-[16px] h-[16px]" src={openEye} alt="Show Password" />
              )}
            </button>
          </div>
          {errors.oldPassword && (
            <p className="text-red-500 text-xs mt-1">{errors.oldPassword.message}</p>
          )}
        </div>

        {/* New Password */}
        <div className="relative">
          <label className="block text-sm text-[#111111] mb-1">
            New Password
          </label>
          <div className="relative">
            <input
              type={showNewPassword ? "password" : "text"}
              placeholder="New Password"
              className={`w-full h-[50px] px-5 py-2 pr-16 text-sm border ${
                errors.newPassword ? "border-red-500" : "border-[#D6DCD8]"
              } rounded-[5px] transition-colors duration-300 focus:outline-none focus:border focus:border-primary text-[#111111]`}
              {...register("newPassword", {
                required: t('UPDATE.UPDATE_PASSWORD_PAGE.NEW_PASSWORD_VALIDATION'),
                minLength: {
                  value: 8,
                  message: t('UPDATE.UPDATE_PASSWORD_PAGE.NEW_PASSWORD_CHARACTER_VALIDATION'),
                },
                pattern: {
                  value: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z\d])[A-Za-z\d\S]{8,}$/,
                  message: t('UPDATE.UPDATE_PASSWORD_PAGE.NEW_PASSWORD_UNIQUE_VALIDATION'),
                },
              })}
            />
            <button
              type="button"
              className="absolute right-6 top-1/2 transform -translate-y-1/2"
              onClick={() => setShowNewPassword(!showNewPassword)}
            >
              {showNewPassword ? (
                <Image className="w-[16px] h-[16px]" src={closeEye} alt="Hide Password" />
              ) : (
                <Image className="w-[16px] h-[16px]" src={openEye} alt="Show Password" />
              )}
            </button>
          </div>
          {errors.newPassword && (
            <p className="text-red-500 text-xs mt-1">{errors.newPassword.message}</p>
          )}
        </div>

        {/* Confirm Password */}
        <div className="relative">
          <label className="block text-sm text-[#111111] mb-1">
            {t('UPDATE.UPDATE_PASSWORD_PAGE.CONFIRM_PASSWORD')}
          </label>
          <div className="relative">
            <input
              type={showConfirmPassword ? "password" : "text"}
              placeholder="Confirm Password"
              className={`w-full h-[50px] px-5 py-2 pr-16 text-sm border ${
                errors.confirmPassword ? "border-red-500" : "border-[#D6DCD8]"
              } rounded-[5px] transition-colors duration-300 focus:outline-none focus:border focus:border-primary text-[#111111]`}
              {...register("confirmPassword", {
                required: t('UPDATE.UPDATE_PASSWORD_PAGE.PLEASE_CONFIRM_PASSWORD'),
                validate: (value) =>
                  value === newPassword || t('UPDATE.UPDATE_PASSWORD_PAGE.PASSWORD_DO_NOT_MATCH'),
              })}
            />
            <button
              type="button"
              className="absolute right-6 top-1/2 transform -translate-y-1/2"
              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
            >
              {showConfirmPassword ? (
                <Image className="w-[16px] h-[16px]" src={closeEye} alt="Hide Password" />
              ) : (
                <Image className="w-[16px] h-[16px]" src={openEye} alt="Show Password" />
              )}
            </button>
          </div>
          {errors.confirmPassword && (
            <p className="text-red-500 text-xs mt-1">{errors.confirmPassword.message}</p>
          )}
        </div>

        <div className="pt-6">
          <button
            type="submit"
            disabled={isLoading}
            className="primary-button w-full disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isLoading ? t('UPDATE.UPDATE_PASSWORD_PAGE.UPDATING') : t('UPDATE.UPDATE_PASSWORD_PAGE.UPDATE_PASSWORD')}
          </button>
        </div>
      </form>
    </div>
  )
}

export default page