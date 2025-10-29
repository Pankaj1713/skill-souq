"use client";

import { useState } from "react";
import { toast } from "sonner";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter, usePathname } from "next/navigation";
import Calendar from "react-calendar";
import "react-calendar/dist/Calendar.css";
import useTranslation from "@/hooks/useTranslation";


import { modalVariants } from "@/lib/utils";
import { scheduleLive } from "@/api/instructor/ApiService";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface IProps {
  isOpen: boolean;
  onClose: () => void;
  onScheduleSuccess?: () => void; // Callback for when scheduling is successful
}

const ScheduleLive = ({ isOpen, onClose, onScheduleSuccess }: IProps) => {
    const { t } = useTranslation();

  const router = useRouter();
  const pathname = usePathname();
  const [isLoading, setIsLoading] = useState(false);
  const [step, setStep] = useState(1);
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [selectedTime, setSelectedTime] = useState("");
  const [formData, setFormData] = useState({
    channelName: "",
    description: "",
    startTime: ""
  });

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleNext = () => {
    if (formData.channelName.trim() === "") {
      toast.error(t('UPDATE.SCHEDULE_LIVE.ENTER_A_CHANNEL_NAME'), {
        description: t('UPDATE.SCHEDULE_LIVE.CHANNEL_NAME_IS_REQUIRED'),
      });
      return;
    }
    if (formData.description.trim() === "") {
      toast.error(t('UPDATE.SCHEDULE_LIVE.ENTER_DESCRIPTION'), {
        description: t('UPDATE.SCHEDULE_LIVE.DESCRIPTION_IS_REQUIRED'),
      });
      return;
    }
    setStep(2);
  };

  const handleBack = () => {
    setStep(1);
  };

  const handleScheduleLive = async () => {
    if (!selectedDate) {
      toast.error(t('UPDATE.SCHEDULE_LIVE.ENTER_A_DATE'), {
        description: t('UPDATE.SCHEDULE_LIVE.DATE_IS_REQUIRED'),
      });
      return;
    }
    if (selectedTime === "") {
      toast.error(t('UPDATE.SCHEDULE_LIVE.SELECT_A_TIME'), {
        description: t('UPDATE.SCHEDULE_LIVE.TIME_IS_REQUIRED'),
      });
      return;
    }

    // Combine date and time
    const [hours, minutes] = selectedTime.split(':');
    const combinedDateTime = new Date(selectedDate);
    combinedDateTime.setHours(parseInt(hours), parseInt(minutes), 0, 0);
    
    // Check if the combined date and time is in the past
    const now = new Date();
    if (combinedDateTime <= now) {
      toast.error(t('UPDATE.SCHEDULE_LIVE.SELECT_A_FUTURE_DATE_AND_TIME'), {
        description: t('UPDATE.SCHEDULE_LIVE.SELECTED_DATE_AND_TIME_MUST_BE_IN_THE_FUTURE'),
      });
      return;
    }

    try {
      setIsLoading(true);
      
      await scheduleLive({
        channelName: formData.channelName,
        startTime: combinedDateTime.toISOString(),
        description: formData.description
      });
      
      toast.success(t('UPDATE.SCHEDULE_LIVE.LIVE_SESSION_SCHEDULED_SUCCESSFULLY'));
      
      // Check if we're on the scheduled-live page
      const isOnScheduledLivePage = pathname.includes('/scheduled-live');
      
      if (isOnScheduledLivePage) {
        // If on the same page, call the refresh callback
        if (onScheduleSuccess) {
          onScheduleSuccess();
        }
      } else {
        // If on a different page, navigate to scheduled-live page
        router.push('/instructor/scheduled-live');
      }
      
      onClose();
      // Reset form
      setFormData({ channelName: "", description: "", startTime: "" });
      setSelectedDate(null);
      setSelectedTime("");
      setStep(1);
    } catch (error: any) {
      console.log(error);
      toast.error(error.response?.data?.message || t('UPDATE.SCHEDULE_LIVE.FAILED_TO_SCHEDULE_LIVE_SESSION'));
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <style jsx global>{`
        .react-calendar {
          width: 100%;
          max-width: 400px;
          background: white;
          border: 1px solid #D6DCD8;
          border-radius: 8px;
          font-family: inherit;
        }
        .react-calendar__navigation {
          display: flex;
          height: 44px;
          margin-bottom: 1em;
        }
        .react-calendar__navigation button {
          min-width: 44px;
          background: none;
          border: none;
          font-size: 16px;
          font-weight: 500;
        }
        .react-calendar__navigation button:enabled:hover,
        .react-calendar__navigation button:enabled:focus {
          background-color: #f0f0f0;
        }
        .react-calendar__month-view__weekdays {
          text-align: center;
          text-transform: uppercase;
          font-weight: bold;
          font-size: 0.75em;
          color: #666;
        }
        .react-calendar__month-view__weekdays__weekday {
          padding: 0.5em;
        }
        .react-calendar__tile {
          max-width: 100%;
          padding: 10px 6.6667px;
          background: none;
          text-align: center;
          line-height: 16px;
          font-size: 0.833em;
          border-radius: 6px;
        }
        .react-calendar__tile:enabled:hover,
        .react-calendar__tile:enabled:focus {
          background-color: #e6e6e6;
        }
        .react-calendar__tile--now {
          background: #0F431F;
          color: white;
        }
        .react-calendar__tile--now:enabled:hover,
        .react-calendar__tile--now:enabled:focus {
          background: #0F431F;
        }
        .react-calendar__tile--active {
          background: #0F431F;
          color: white;
        }
        .react-calendar__tile--active:enabled:hover,
        .react-calendar__tile--active:enabled:focus {
          background: #0F431F;
        }
        .react-calendar__tile--disabled {
          background-color: #f0f0f0;
          color: #ababab;
          cursor: not-allowed;
        }
        .react-calendar__tile--disabled:hover {
          background-color: #f0f0f0 !important;
          color: #ababab !important;
        }
      `}</style>
      <AnimatePresence>
        {isOpen && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-70"
            onClick={onClose}
          >
          <motion.div
            className="bg-white rounded-2xl shadow-lg w-[90%] max-w-[450px] p-8 space-y-6"
            variants={modalVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            onClick={(e) => e.stopPropagation()}
          >
            <h2 className="capitalize text-[32px] font-medium text-[#1E242C] text-center font-pepi">
              {step === 1 ? t('UPDATE.SCHEDULE_LIVE.SCHEDULE_LIVE') : t('UPDATE.SCHEDULE_LIVE.SELECT_TIME')}
            </h2>

            {step === 1 ? (
              <div className="mt-4">
                <div>
                  <label className="block text-sm text-secondary mb-1">{t('UPDATE.SCHEDULE_LIVE.TITLE')}</label>
                  <div>
                    <input
                      type="text"
                      placeholder={t('UPDATE.SCHEDULE_LIVE.TITLE')}
                      value={formData.channelName}
                      onChange={(e) => handleInputChange("channelName", e.target.value)}
                      className="w-full h-[50px] px-5 py-2 text-sm border border-[#D6DCD8] rounded-[5px] transition-colors duration-300 focus:outline-none focus:border focus:border-primary text-[#111111]"
                    />
                  </div>
                </div>
                <div className="mt-2">
                  <label className="block text-sm text-secondary mb-1">{t('UPDATE.SCHEDULE_LIVE.DESCRIPTION')}</label>
                  <div>
                    <textarea 
                      placeholder={t('UPDATE.SCHEDULE_LIVE.WRITE_A_DESCRIPTION')}
                      value={formData.description}
                      onChange={(e) => handleInputChange("description", e.target.value)}
                      className="w-full h-[140px] px-5 py-2 text-sm border border-[#D6DCD8] rounded-[5px] transition-colors duration-300 focus:outline-none focus:border focus:border-primary text-[#111111]"
                    />
                  </div>
                </div>
              </div>
            ) : (
              <div className="mt-4 space-y-6">
                {/* Calendar Section */}
                <div>
                  <h3 className="text-lg font-medium text-[#1E242C] mb-3">{t('UPDATE.SCHEDULE_LIVE.SELECT_DATE')}</h3>
                  <div className="flex justify-center">
                    <Calendar
                      onChange={(value) => {
                        if (value instanceof Date) {
                          setSelectedDate(value);
                        }
                      }}
                      value={selectedDate}
                      minDate={new Date()}
                      className="border border-[#D6DCD8] rounded-lg p-4"
                      tileClassName="hover:bg-green-100 rounded-md"
                      tileDisabled={({ date, view }) => {
                        if (view === 'month') {
                          const today = new Date();
                          today.setHours(0, 0, 0, 0);
                          return date < today;
                        }
                        return false;
                      }}
                      maxDetail="month"
                      showNeighboringMonth={false}
                    />
                  </div>
                </div>

                {/* Time Selection */}
                <div>
                  <h3 className="text-lg font-medium text-[#1E242C] mb-3">{t('UPDATE.SCHEDULE_LIVE.SELECT_TIME')}</h3>
                  <Select value={selectedTime} onValueChange={setSelectedTime}>
                    <SelectTrigger className="w-full h-[50px] border border-[#D6DCD8] rounded-[5px]">
                      <SelectValue placeholder="Select time" />
                    </SelectTrigger>
                    <SelectContent>
                      {Array.from({ length: 48 }, (_, i) => {
                        const hour = Math.floor(i / 2).toString().padStart(2, '0');
                        const minute = (i % 2) * 30;
                        const timeString = `${hour}:${minute.toString().padStart(2, '0')}`;
                        return (
                          <SelectItem key={timeString} value={timeString}>
                            {timeString}
                          </SelectItem>
                        );
                      })}
                    </SelectContent>
                  </Select>
                </div>
              </div>
            )}

            <div className="mt-6 flex gap-3">
              {step === 2 && (
                <button 
                  onClick={handleBack}
                  className="flex-1 bg-gray-500 hover:bg-gray-600 transition-colors text-sm text-white font-bold p-3 rounded"
                >
                  {t('UPDATE.SCHEDULE_LIVE.BACK')}
                </button>
              )}
              <button 
                onClick={step === 1 ? handleNext : handleScheduleLive}
                disabled={isLoading}
                className="flex-1 bg-green-900 hover:bg-primary/90 transition-colors text-sm text-white font-bold p-3 rounded disabled:opacity-50"
              >
                {isLoading ? t('UPDATE.SCHEDULE_LIVE.SCHEDULING') : step === 1 ? t('UPDATE.SCHEDULE_LIVE.NEXT') : t('UPDATE.SCHEDULE_LIVE.SCHEDULE_LIVE')}
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
    </>
  );
};

export default ScheduleLive;