"use client";

import { useState } from "react";
import { toast } from "sonner";
import useTranslation from "@/hooks/useTranslation";

import { motion, AnimatePresence } from "framer-motion";

import { modalVariants } from "@/lib/utils";

interface IProps {
  isOpen: boolean;
  onClose: () => void;
}

const CreditAddons = ({ isOpen, onClose }: IProps) => {
    const { t } = useTranslation();

  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleApply = async () => {
    if (message.trim() === "") {
      toast.error(t('UPDATE.CREDIT_ADD_ONES.TOAST_ERROR'), {
        description: t('UPDATE.CREDIT_ADD_ONES.TOAST_DESCRIPTION'),
      });
      return;
    }
    setIsLoading(true);
    try {
      toast.success(t('UPDATE.CREDIT_ADD_ONES.JOB_APPLIED_SUCCESSFULLY'));
      onClose();
      setIsLoading(false);
    } catch (error: any) {
      console.log(error);
      toast.error(error.response.data.message);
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
            className="bg-white rounded-2xl shadow-lg w-[90%] max-w-[595px] p-8 space-y-6"
            variants={modalVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            onClick={(e) => e.stopPropagation()}
          >
            <h2 className="capitalize text-[32px] font-medium text-[#1E242C] text-center font-pepi">
              {t('UPDATE.CREDIT_ADD_ONES.CREDIT_ADD_ONES')}
            </h2>
            <p className="text-base font-medium text-[#696E6A] text-center">
              {t('UPDATE.CREDIT_ADD_ONES.PARA')}
            </p>

            <div className="space-y-2">
              <button className="w-full bg-green-900 hover:bg-primary/90 transition-colors text-sm text-white font-bold p-3 rounded">
                {t('UPDATE.CREDIT_ADD_ONES.ADD_CREDIT_ADD_ONS_PLAN_IN')}
              </button>
              <button className="w-full border border-[#0F431F]  hover:border-black hover:text-black transition-colors duration-300 text-sm  text-[#0F431F] font-bold p-[11px] rounded">
                {t('UPDATE.CREDIT_ADD_ONES.SKIP_FOR_NOW')}
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default CreditAddons;
