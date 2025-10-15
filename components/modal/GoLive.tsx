"use client";

import { useState } from "react";
import { toast } from "sonner";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";
import { useAppDispatch } from "@/store/store";
import { goLiveAsync } from "@/store/slice/liveStreamSlice";
import { createDefaultLiveStreamParams } from "@/lib/liveStreamUtils";
import useTranslation from "@/hooks/useTranslation";

import { modalVariants } from "@/lib/utils";

interface IProps {
  isOpen: boolean;
  onClose: () => void;
  customChannelName?: string; // Optional custom channel name
  setAddonsCredit: (value: boolean) => void;
}

const CreditAddons = ({ isOpen, onClose, customChannelName, setAddonsCredit }: IProps) => {
    const { t } = useTranslation();

  const dispatch = useAppDispatch();
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState("");

  const goLiveHandler = async () => {
    try {
      setIsLoading(true);
      
      // Create live stream parameters with dynamic channel name
      const params = createDefaultLiveStreamParams(customChannelName);
      
      await dispatch(goLiveAsync(params)).unwrap();
      toast.success(t('UPDATE.GO_LIVE.LIVE_STREAM_STARTED_SUCCESSFULLY'));
      router.push("/instructor/live-streaming");
    } catch (error: any) {
      console.error("Failed to start live stream:", error);
      toast.error(error || t('UPDATE.GO_LIVE.FAILED_TO_START_LIVE_STREAM'));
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
              {t('UPDATE.GO_LIVE.GO_LIVE')}
            </h2>
            <p className="text-base font-medium text-[#696E6A] text-center">
              {t('UPDATE.GO_LIVE.ADD_CREDIT_ADD_ONS_PLAN_IN')} <strong>$2</strong> {t('UPDATE.GO_LIVE.AND_GET')} <strong>20 {t('UPDATE.GO_LIVE.CREDITS_MONTH')}</strong>
            </p>

            <div className="space-y-2">
              <button 
                className="w-full bg-green-900 hover:bg-primary/90 transition-colors text-sm text-white font-bold p-3 rounded disabled:opacity-50 disabled:cursor-not-allowed" 
                onClick={goLiveHandler}
                disabled={isLoading}
              >
                {isLoading ? t('UPDATE.GO_LIVE.STARTING') : t('UPDATE.GO_LIVE.START_NOW')}
              </button>
              <button className="w-full border border-[#0F431F]  hover:border-black hover:text-black transition-colors duration-300 text-sm  text-[#0F431F] font-bold p-[11px] rounded" onClick={() => {setAddonsCredit(true);onClose()}}>
                {t('UPDATE.GO_LIVE.SCHEDULE_FOR_LATER')}
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default CreditAddons;