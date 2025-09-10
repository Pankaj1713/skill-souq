"use client";

import { useState } from "react";
import { toast } from "sonner";
import { motion, AnimatePresence } from "framer-motion";

import { modalVariants } from "@/lib/utils";
import { addCoupon } from "@/api/instructor/ApiService";

interface IProps {
  isOpen: boolean;
  onClose: () => void;
  CouponHandler: () => void;
}

const AddNewCouponInstructor = ({ isOpen, onClose,CouponHandler }: IProps) => {
  const [isLoading, setIsLoading] = useState(false);

  const [formData, setFormData] = useState({
    code: "",
    description: "",
    type: "flat",
    value: "",
    expiry: "",
  });

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleApply = async () => {
    const { code, description, type, value, expiry } = formData;

    if (!code || !description || !type || !value || !expiry) {
      toast.error("All fields are required!");
      return;
    }
   const coureseId : any = localStorage.getItem("course-id");
    try {
      setIsLoading(true);
      const response = await addCoupon({...formData, courseId: coureseId});
      toast.success("Coupon added successfully!");
      CouponHandler();
      onClose();
    } catch (error: any) {
      console.log(error);
      toast.error(error?.response?.data?.message || "Something went wrong");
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
              Add New Coupon
            </h2>

            <div className="mt-4 space-y-3">
              {/* Coupon Code */}
              <div>
                <label className="block text-sm text-secondary mb-1">
                  Coupon Code
                </label>
                <input
                  type="text"
                  name="code"
                  value={formData.code}
                  onChange={handleChange}
                  placeholder="Enter coupon code"
                  className="w-full border border-gray-300 text-[#696E6A] rounded-md px-4 py-4 mb-1 focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>

              {/* Description */}
              <div>
                <label className="block text-sm text-secondary mb-1">
                  Description
                </label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  placeholder="Enter description"
                  className="w-full border border-gray-300 text-[#696E6A] rounded-md px-4 py-4 focus:outline-none focus:ring-2 focus:ring-primary max-h-[150px]"
                />
              </div>

              {/* Type */}
              <div>
                <label className="block text-sm text-secondary mb-1">
                  Type
                </label>
                <select
                  name="type"
                  value={formData.type}
                  onChange={handleChange}
                  className="w-full border border-gray-300 text-[#696E6A] rounded-md px-4 py-4 mb-1 focus:outline-none focus:ring-2 focus:ring-primary"
                >
                  <option value="flat">Flat</option>
                  <option value="percentage">Percentage</option>
                </select>
              </div>

              {/* Value */}
              <div>
                <label className="block text-sm text-secondary mb-1">
                  Value
                </label>
                <div className="relative">
                  <input
                    type="number"
                    name="value"
                    value={formData.value}
                    onChange={handleChange}
                    placeholder="Enter discount value"
                    className="w-full border border-gray-300 text-[#696E6A] rounded-md px-4 py-4 mb-1 focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                  {formData.type === "percentage" && (
                    <span className="absolute right-6 top-4 text-sm text-[#111111]">
                      %
                    </span>
                  )}
                </div>
              </div>

              {/* Expiry Date */}
              <div>
                <label className="block text-sm text-secondary mb-1">
                  Expiry Date
                </label>
                <input
                  type="date"
                  name="expiry"
                  value={formData.expiry}
                  onChange={handleChange}
                  className="w-full border border-gray-300 text-[#696E6A] rounded-md px-4 py-4 mb-1 focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
            </div>

            {/* Submit */}
            <div className="mt-6">
              <button
                onClick={handleApply}
                disabled={isLoading}
                className="w-full bg-green-900 hover:bg-primary/90 transition-colors text-sm text-white font-bold p-3 rounded disabled:opacity-60"
              >
                {isLoading ? "Adding..." : "Add Coupon Code"}
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default AddNewCouponInstructor;
