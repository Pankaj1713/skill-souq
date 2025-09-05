"use client";

import { useState } from "react";
import { toast } from "sonner";
import { motion, AnimatePresence } from "framer-motion";
import { modalVariants } from "@/lib/utils";



interface IProps {
  isOpen: boolean;
  onClose: () => void;
}

const TotalFollowing = ({ isOpen, onClose }: IProps) => {
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleApply = async () => {
    if (message.trim() === "") {
      toast.error("Please enter a message", {
        description: "Please enter a message to apply for the job",
      });
      return;
    }
    try {
      setIsLoading(true);
      toast.success("Job applied successfully!");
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
            className="bg-white rounded-2xl shadow-lg w-[90%] max-w-[595px] p-8"
            variants={modalVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            onClick={(e) => e.stopPropagation()}
          >
            <h2 className="capitalize text-[32px] font-medium text-[#1E242C] text-center font-pepi">
              Total Following - 100
            </h2>

            <div className="mt-6 space-y-4">

            <div className="flex justify-between items-center border-b border-[#E5E5E5] pb-4">
              <div className="flex items-center gap-2">
                <img className="w-[40px] h-[40px] mx-auto object-cover rounded-full" src="https://dummyimage.com/100x100/000/fff" alt="Thumb Img" />
                <span>William</span>
              </div>
              <div>
                <button className="border border-[#0F431F] inline-flex items-center min-h-[35px] py-[6px] px-[20px] text-sm text-[#0F431F] font-bold rounded-[5px]  hover:border-black hover:text-black transition-colors duration-300">Unfollow</button>
              </div>
            </div>
            <div className="flex justify-between items-center border-b border-[#E5E5E5] pb-4">
              <div className="flex items-center gap-2">
                <img className="w-[40px] h-[40px] mx-auto object-cover rounded-full" src="https://dummyimage.com/100x100/000/fff" alt="Thumb Img" />
                <span>William</span>
              </div>
              <div>
                <button className="border border-[#0F431F] inline-flex items-center min-h-[35px] py-[6px] px-[20px] text-sm text-[#0F431F] font-bold rounded-[5px]  hover:border-black hover:text-black transition-colors duration-300">Unfollow</button>
              </div>
            </div>
            <div className="flex justify-between items-center border-b border-[#E5E5E5] pb-4">
              <div className="flex items-center gap-2">
                <img className="w-[40px] h-[40px] mx-auto object-cover rounded-full" src="https://dummyimage.com/100x100/000/fff" alt="Thumb Img" />
                <span>William</span>
              </div>
              <div>
                <button className="border border-[#0F431F] inline-flex items-center min-h-[35px] py-[6px] px-[20px] text-sm text-[#0F431F] font-bold rounded-[5px]  hover:border-black hover:text-black transition-colors duration-300">Unfollow</button>
              </div>
            </div>
            <div className="flex justify-between items-center border-b border-[#E5E5E5] pb-4">
              <div className="flex items-center gap-2">
                <img className="w-[40px] h-[40px] mx-auto object-cover rounded-full" src="https://dummyimage.com/100x100/000/fff" alt="Thumb Img" />
                <span>William</span>
              </div>
              <div>
                <button className="border border-[#0F431F] inline-flex items-center min-h-[35px] py-[6px] px-[20px] text-sm text-[#0F431F] font-bold rounded-[5px]  hover:border-black hover:text-black transition-colors duration-300">Unfollow</button>
              </div>
            </div>
            <div className="flex justify-between items-center border-b border-[#E5E5E5] pb-4">
              <div className="flex items-center gap-2">
                <img className="w-[40px] h-[40px] mx-auto object-cover rounded-full" src="https://dummyimage.com/100x100/000/fff" alt="Thumb Img" />
                <span>William</span>
              </div>
              <div>
                <button className="border border-[#0F431F] inline-flex items-center min-h-[35px] py-[6px] px-[20px] text-sm text-[#0F431F] font-bold rounded-[5px]  hover:border-black hover:text-black transition-colors duration-300">Unfollow</button>
              </div>
            </div>
            <div className="flex justify-between items-center border-b border-[#E5E5E5] pb-4">
              <div className="flex items-center gap-2">
                <img className="w-[40px] h-[40px] mx-auto object-cover rounded-full" src="https://dummyimage.com/100x100/000/fff" alt="Thumb Img" />
                <span>William</span>
              </div>
              <div>
                <button className="border border-[#0F431F] inline-flex items-center min-h-[35px] py-[6px] px-[20px] text-sm text-[#0F431F] font-bold rounded-[5px]  hover:border-black hover:text-black transition-colors duration-300">Unfollow</button>
              </div>
            </div>
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-2">
                <img className="w-[40px] h-[40px] mx-auto object-cover rounded-full" src="https://dummyimage.com/100x100/000/fff" alt="Thumb Img" />
                <span>William</span>
              </div>
              <div>
                <button className="border border-[#0F431F] inline-flex items-center min-h-[35px] py-[6px] px-[20px] text-sm text-[#0F431F] font-bold rounded-[5px]  hover:border-black hover:text-black transition-colors duration-300">Unfollow</button>
              </div>
            </div>
        </div>


          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default TotalFollowing;