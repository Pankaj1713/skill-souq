"use client";

import { useEffect, useState } from "react";
import { toast } from "sonner";
import { motion, AnimatePresence } from "framer-motion";
import { useForm } from "react-hook-form";
import * as yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";
import useTranslation from "@/hooks/useTranslation";

import { modalVariants } from "@/lib/utils";
import { addCoupon, updateCoupon } from "@/api/instructor/ApiService";

interface IProps {
  isOpen: boolean;
  onClose: () => void;
  CouponHandler: () => void;
  initialData?: any;
  param: string;
}

type CouponForm = {
  code: string;
  description: string;
  type: "flat" | "percentage";
  value: number | string;
  expiry: string;
};


const AddNewCouponInstructorPage = ({ isOpen, onClose,CouponHandler, initialData,param }: IProps) => {
    const { t } = useTranslation();
    
const schema: yup.ObjectSchema<CouponForm> = yup
  .object({
    code: yup.string().trim().required(t('UPDATE.MODAL_ADD_NEW_COUPON_INSTRUCTOR_PAGE.COUPON_COPY_IS_REQUIRED')),
    description: yup.string().trim().required(t('UPDATE.MODAL_ADD_NEW_COUPON_INSTRUCTOR_PAGE.DESCRIPTION_IS_REQUIRED')),
    type: yup
      .mixed<"flat" | "percentage">()
      .oneOf(["flat", "percentage"]) as yup.Schema<"flat" | "percentage">,
    value: yup
      .number()
      .typeError("Value must be a number")
      .positive("Value must be positive")
      .when("type", (typeValue: unknown, s: any) => {
        const type = Array.isArray(typeValue) ? typeValue[0] : typeValue;
        return type === "percentage" ? s.max(100, t('UPDATE.MODAL_ADD_NEW_COUPON_INSTRUCTOR.PERCENTAGE_CANNOT_EXCEED_100')) : s;
      })
      .required(t('UPDATE.MODAL_ADD_NEW_COUPON_INSTRUCTOR_PAGE.VALUE_IS_REQUIRED')),
    expiry: yup.string().trim().required(t('UPDATE.MODAL_ADD_NEW_COUPON_INSTRUCTOR_PAGE.EXPIRY_DATE_IS_REQUIRED')),
  })
  .required();

  const [isLoading, setIsLoading] = useState(false);
  const today = new Date().toISOString().split("T")[0];

  const { register, handleSubmit, formState: { errors }, watch, reset } = useForm<CouponForm>({
    resolver: yupResolver(schema),
    defaultValues: {
      code: initialData?.code || "",
      description: initialData?.description || "",
      type: initialData?.type || "flat",
      value: initialData?.value ?? "",
      expiry: initialData?.expiry ? initialData.expiry.split("T")[0] : "",
    },
  });

  // Sync form with new initialData whenever modal (re)opens
  useEffect(() => {
    if (isOpen) {
      reset({
        code: initialData?.code || "",
        description: initialData?.description || "",
        type: (initialData?.type as any) || "flat",
        value: (initialData?.value as any) ?? "",
        expiry: initialData?.expiry ? initialData.expiry.split("T")[0] : "",
      });
    }
  }, [isOpen, initialData, reset]);

  const onSubmit = async (data: CouponForm) => {
    try {
      setIsLoading(true);
      if (initialData?._id) {
        const updatedData : any= { ...data };
        delete updatedData.code;
        await updateCoupon({ ...updatedData, _id: initialData._id });
        toast.success(t('UPDATE.MODAL_ADD_NEW_COUPON_INSTRUCTOR_PAGE.COUPON_UPDATED_SUCCESSFULLY'));
      } else {
        await addCoupon({ ...data, courseId: param });
        toast.success(t('UPDATE.MODAL_ADD_NEW_COUPON_INSTRUCTOR_PAGE.COUPON_ADDED_SUCCESSFULLY'));
      }
      CouponHandler();
      reset();
      onClose();
    } catch (error: any) {
      console.log(error);
      toast.error(error?.response?.data?.message || t('UPDATE.MODAL_ADD_NEW_COUPON_INSTRUCTOR_PAGE.SOMETHING_WENT_WRONG'));
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-70"
          onClick={onClose}
        >
          <motion.div
            className="bg-white rounded-2xl shadow-lg w-[90%] max-w-[595px] p-8"
            variants={modalVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            onClick={(e) => e.stopPropagation()}
          >
            <h2 className="capitalize text-[20px] font-bold text-[#111111] font-pepi">
              {t('UPDATE.MODAL_ADD_NEW_COUPON_INSTRUCTOR_PAGE.ADD_NEW_COUPON')}
            </h2>

            <div className="mt-4 space-y-3">
              {/* Coupon Code */}
              <div>
                <label className="block text-sm text-secondary mb-1">
                  {t('UPDATE.MODAL_ADD_NEW_COUPON_INSTRUCTOR_PAGE.COUPON_CODE')}
                </label>
                <input
                  type="text"
                  {...register("code")}
                  readOnly={!!initialData?._id}
                  placeholder={t('UPDATE.MODAL_ADD_NEW_COUPON_INSTRUCTOR_PAGE.ENTER_COUPON_CODE')}
                  className="w-full border border-gray-300 text-[#696E6A] rounded-md px-4 py-4 mb-1 focus:outline-none focus:ring-2 focus:ring-primary"
                />
                {errors.code && (
                  <p className="text-xs text-red-500 mt-1">{errors.code.message}</p>
                )}
              </div>

              {/* Description */}
              <div>
                <label className="block text-sm text-secondary mb-1">
                  {t('UPDATE.MODAL_ADD_NEW_COUPON_INSTRUCTOR_PAGE.DESCRIPTION')}
                </label>
                <textarea
                  {...register("description")}
                  placeholder={t('UPDATE.MODAL_ADD_NEW_COUPON_INSTRUCTOR_PAGE.ENTER_DESCRIPTION')}
                  className="w-full border border-gray-300 text-[#696E6A] rounded-md px-4 py-4 focus:outline-none focus:ring-2 focus:ring-primary max-h-[150px]"
                />
                {errors.description && (
                  <p className="text-xs text-red-500 mt-1">{errors.description.message}</p>
                )}
              </div>

              {/* Type */}
              <div>
                <label className="block text-sm text-secondary mb-1">
                  {t('UPDATE.MODAL_ADD_NEW_COUPON_INSTRUCTOR_PAGE.TYPE')}
                </label>
                <select
                  {...register("type")}
                  className="w-full border border-gray-300 text-[#696E6A] rounded-md px-4 py-4 mb-1 focus:outline-none focus:ring-2 focus:ring-primary"
                >
                  <option value="flat">{t('UPDATE.MODAL_ADD_NEW_COUPON_INSTRUCTOR_PAGE.FLAT')}</option>
                  <option value="percentage">{t('UPDATE.MODAL_ADD_NEW_COUPON_INSTRUCTOR_PAGE.PERCENTAGE')}</option>
                </select>
              </div>

              {/* Value */}
              <div>
                <label className="block text-sm text-secondary mb-1">
                  {t('UPDATE.MODAL_ADD_NEW_COUPON_INSTRUCTOR_PAGE.VALUE')}
                </label>
                <div className="relative">
                  <input
                    type="number"
                    min="0"
                    step="1"
                    {...register("value")}
                    placeholder={t('UPDATE.MODAL_ADD_NEW_COUPON_INSTRUCTOR_PAGE.ENTER_DISCOUNT_VALUE')}
                    className="w-full border border-gray-300 text-[#696E6A] rounded-md px-4 py-4 mb-1 focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                  {watch("type") === "percentage" && (
                    <span className="absolute right-6 top-4 text-sm text-[#111111]">
                      %
                    </span>
                  )}
                  {errors.value && (
                    <p className="text-xs text-red-500 mt-1">{errors.value.message as string}</p>
                  )}
                </div>
              </div>

              {/* Expiry Date */}
              <div>
                <label className="block text-sm text-secondary mb-1">
                  {t('UPDATE.MODAL_ADD_NEW_COUPON_INSTRUCTOR_PAGE.EXPIRY_DATE')}
                </label>
                <input
                  type="date"
                  placeholder="YYYY-MM-DD"
                  min={today}
                  {...register("expiry")}
                  className="w-full border border-gray-300 text-[#696E6A] rounded-md px-4 py-4 mb-1 focus:outline-none focus:ring-2 focus:ring-primary"
                />
                {errors.expiry && (
                  <p className="text-xs text-red-500 mt-1">{errors.expiry.message}</p>
                )}
              </div>
            </div>

            {/* Submit */}
            <div className="mt-6">
              <button
                onClick={handleSubmit(onSubmit)}
                disabled={isLoading}
                className="w-full bg-green-900 hover:bg-primary/90 transition-colors text-sm text-white font-bold p-3 rounded disabled:opacity-60"
              >
                {isLoading ? (initialData?._id ? t('UPDATE.MODAL_ADD_NEW_COUPON_INSTRUCTOR_PAGE.UPDATING') : t('UPDATE.MODAL_ADD_NEW_COUPON_INSTRUCTOR_PAGE.ADDING')) : (initialData?._id ? t('UPDATE.MODAL_ADD_NEW_COUPON_INSTRUCTOR_PAGE.UPDATE_COUPON') : t('UPDATE.MODAL_ADD_NEW_COUPON_INSTRUCTOR_PAGE.ADD_COUPON_CODE'))}
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default AddNewCouponInstructorPage;
