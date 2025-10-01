"use client";

import { useState } from "react";
import { toast } from "sonner";
import { motion, AnimatePresence } from "framer-motion";

import { modalVariants } from "@/lib/utils";


interface IProps {
  isOpen: boolean;
  onClose: () => void;
}

const CreditAddons = ({ isOpen, onClose }: IProps) => {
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
            className="bg-white rounded-2xl shadow-lg w-[90%] max-w-[595px] p-8 space-y-6"
            variants={modalVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            onClick={(e) => e.stopPropagation()}
          >
            <h2 className="capitalize text-[32px] font-medium text-[#1E242C] text-center font-pepi">
              Schedule Live
            </h2>
          <div className="mt-4">
              <div>
                <label className="block text-sm text-secondary mb-1">Title</label>
                <div>
                  <input
                    type="text"
                    placeholder="Title"
                    className="w-full h-[50px] px-5 py-2 pr-16 text-sm border border-[#D6DCD8] rounded-[5px] transition-colors duration-300 focus:outline-none  focus:border focus:border-primary text-[#111111]"
                  />
                </div>
              </div>
               <div className="mt-2">
                <label className="block text-sm text-secondary mb-1">Description</label>
                <div>
                  <textarea placeholder="Write a description" className="w-full h-[140px] px-5 py-2 pr-16 text-sm border border-[#D6DCD8] rounded-[5px] transition-colors duration-300 focus:outline-none  focus:border focus:border-primary text-[#111111]"></textarea>
                </div>
              </div>
            </div>
            <div className="mt-6">
              <button className="w-full bg-green-900 hover:bg-primary/90 transition-colors text-sm text-white font-bold p-3 rounded">
               Next
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default CreditAddons;