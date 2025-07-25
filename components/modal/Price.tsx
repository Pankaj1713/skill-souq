"use client";

import { useState } from "react";
import { toast } from "sonner";
import { motion, AnimatePresence } from "framer-motion";

import { modalVariants } from "@/lib/utils";


interface IProps {
  isOpen: boolean;
  onClose: () => void;
}

const ApplyJob = ({ isOpen, onClose}: IProps) => {
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleApply = async () => {
    if (message.trim() === "") {
      toast.error("Please enter a message", {
        description: "Please enter a message to apply for the job",
      });
      return;
    }
    setIsLoading(true);
    try {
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
            className="bg-white rounded-2xl shadow-lg w-full max-w-lg p-8 space-y-6"
            variants={modalVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            onClick={(e) => e.stopPropagation()}
          >
            <h2 className="text-xl md:text-2xl font-bold text-[#1D1E1C]">
              Apply for job
            </h2>
            <p className="text-sm text-[#5E5E5E]">
              Hi! I’m excited about this opportunity and would love to be
              considered for the role. Here’s a bit about me and why I’d be a
              great fit.
            </p>

            <textarea
              className="w-full border px-4 py-3 rounded-lg text-[#5E5E5E] max-h-[120px] min-h-[120px] overflow-y-auto"
              placeholder="Something about you..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
            />
            <p className="text-sm text-[#5E5E5E]">
              Share your experience, relevant skills, availability, and why
              you’re interested. Feel free to ask questions or clarify any job
              details.
            </p>
            <button
              className="mt-4 w-full bg-[#EBD04D] font-medium py-2 rounded text-white"
              onClick={handleApply}
              disabled={isLoading}
            >
              {isLoading ? "Loading..." : "Apply Now"}
            </button>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default ApplyJob;