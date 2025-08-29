"use client";
import React, { useState, useRef, useEffect } from "react";
import { toast } from "sonner";

import { createPortal } from "react-dom";
import AddNewCoupon from "@/components/modal/addNewCoupon";
import { updateCourseDetails } from "@/api/instructor/ApiService";

// Dropdown Menu Component (renders outside the table)
function DropdownMenu({ children, anchorRef, onClose }: any) {
  const menuRef: any = useRef(null);

  useEffect(() => {
    function handleClickOutside(e: any) {
      if (
        menuRef.current &&
        !menuRef.current.contains(e.target) &&
        !anchorRef.current.contains(e.target)
      ) {
        onClose();
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [onClose, anchorRef]);

  if (!anchorRef.current) return null;

  const rect = anchorRef.current.getBoundingClientRect();

  return createPortal(
    <div
      ref={menuRef}
      style={{
        position: "absolute",
        top: rect.bottom + window.scrollY,
        left: rect.left + window.scrollX - 120, // adjust horizontal position if needed
        width: "160px",
        background: "white",
        borderRadius: "12px",
        boxShadow: "0 2px 8px rgba(0,0,0,0.15)",
        zIndex: 9999,
      }}
    >
      {children}
    </div>,
    document.body
  );
}

const CoursePrice = ({ formData, setFormData }: any) => {
  const [isVisible, setIsVisible] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [Coupon, setCoupon] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const buttonRef = useRef(null);

  const saveCourseDetails = async () => {
    try {
      const response = await updateCourseDetails(formData);
      return response.data.data;
    } catch (err) {
      console.error(err);
      throw new Error("Failed to save course details.");
    }
  };

  const handleSave = async () => {
    try {
      setIsSaving(true);
      await saveCourseDetails();
      setIsVisible(false);

      toast.success("Course details saved successfully!");
    } catch (err) {
      console.error(err);
      toast.error("Failed to save course details. Please try again.");
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div>
      <h4 className="text-2xl text-[#111111] font-medium font-pepi mb-5">
        Price
      </h4>

      {/* Course Price Section */}
      <div className="border border-[#0F431F] rounded-[12px] p-5">
        <div className="flex justify-between">
          <h5 className="text-lg text-[#111111] font-semibold">Course Price</h5>
          <button
            className="text-base text-[#0F431F] font-semibold duration-300 transition-colors hover:text-[#275535] hover:underline"
            onClick={() => setIsVisible(!isVisible)}
          >
            {isVisible ? "Cancel" : "Edit"}
          </button>
        </div>
        {!isVisible && (
          <p className="text-[#696E6A] text-base mt-2">
            {formData?.currency} {formData?.price}
          </p>
        )}

        {isVisible && (
          <div className="mt-3">
            <input
              type="text"
              value={formData?.price}
              onChange={(e) => {
                const value = e.target.value;
                setFormData((prev: any) => ({ ...prev, price: value }));
              }}
              placeholder="Course Price"
              className="w-full h-[50px] px-5 py-2 text-sm border border-[#D6DCD8] rounded-[5px] focus:outline-none focus:border-primary text-[#111111]"
            />
            <div className="mt-3">
              <button
                className="primary-button w-full"
                onClick={handleSave}
                disabled={isSaving}
              >
                {" "}
                {isSaving ? "Saving..." : "Save"}
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Promotions & Coupons Section */}
      <div className="border border-[#0F431F] rounded-[12px] p-5 mt-[10px]">
        <div className="flex justify-between">
          <h5 className="text-lg text-[#111111] font-semibold leading-tight">
            Promotions & Coupons
          </h5>
          <button
            className="text-base text-[#0F431F] font-semibold duration-300 transition-colors hover:text-[#275535] leading-tight hover:underline"
            onClick={() => setCoupon(true)}
          >
            Add New Coupon
          </button>
        </div>

        {/* Table */}
        <div className="border border-[#D6DCD8] rounded-[21px] overflow-x-auto mt-2">
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-[#F4F4F4] text-sm font-medium">
                <th className="text-sm text-[#696E6A] font-medium text-left pl-4 py-3 whitespace-nowrap">
                  Sr. no.
                </th>
                <th className="text-sm text-[#696E6A] font-medium text-left p-4 whitespace-nowrap">
                  Coupon Code
                </th>
                <th className="text-sm text-[#696E6A] font-medium text-left p-4 whitespace-nowrap">
                  Created On
                </th>
                <th className="text-sm text-[#696E6A] font-medium text-left p-4 whitespace-nowrap">
                  Discount
                </th>
                <th className="text-sm text-[#696E6A] font-medium text-left p-4 whitespace-nowrap">
                  Status
                </th>
                <th className="text-sm text-[#696E6A] font-medium text-center pr-4 whitespace-nowrap">
                  Action
                </th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="p-4 text-[#111111] text-[16px] font-semibold whitespace-nowrap">
                  1
                </td>
                <td className="p-4 text-[#111111] text-[16px] font-semibold whitespace-nowrap">
                  TRYNEW
                </td>
                <td className="p-4 text-[#111111] text-[16px] font-semibold whitespace-nowrap">
                  29/Apr/2025, 10:30PM
                </td>
                <td className="p-4 text-[#111111] text-[16px] font-semibold whitespace-nowrap">
                  5%
                </td>
                <td className="p-4">
                  <span className="px-3 py-1 rounded text-sm font-medium tracking-wide bg-[#0F431F] text-white whitespace-nowrap">
                    Active
                  </span>
                </td>
                <td className="text-center">
                  <span
                    ref={buttonRef}
                    onClick={() => setIsOpen(!isOpen)}
                    className="w-[23px] h-[23px] rounded-full inline-flex justify-center items-center bg-[#0F431F] cursor-pointer hover:bg-[#275535]"
                  >
                    <span>
                      <span className="w-[3px] h-[3px] rounded-full bg-white block"></span>
                      <span className="w-[3px] h-[3px] rounded-full bg-white block my-[1px]"></span>
                      <span className="w-[3px] h-[3px] rounded-full bg-white block"></span>
                    </span>
                  </span>
                </td>
              </tr>
              <tr className="bg-[#ECF0ED] hover:bg-gray-100">
                <td className="p-4 text-[#111111] text-[16px] font-semibold whitespace-nowrap">
                  2
                </td>
                <td className="p-4 text-[#111111] text-[16px] font-semibold whitespace-nowrap">
                  FLAT10
                </td>
                <td className="p-4 text-[#111111] text-[16px] font-semibold whitespace-nowrap">
                  29/Apr/2025, 10:30PM
                </td>
                <td className="p-4 text-[#111111] text-[16px] font-semibold whitespace-nowrap">
                  3%
                </td>
                <td className="p-4">
                  <span className="px-3 py-1 rounded text-sm font-medium tracking-wide bg-[#FF4242] text-white whitespace-nowrap">
                    Inactive
                  </span>
                </td>
                <td className="text-center">
                  <span className="w-[23px] h-[23px] rounded-full inline-flex justify-center items-center bg-[#0F431F] cursor-pointer hover:bg-[#275535]">
                    <span>
                      <span className="w-[3px] h-[3px] rounded-full bg-white block"></span>
                      <span className="w-[3px] h-[3px] rounded-full bg-white block my-[1px]"></span>
                      <span className="w-[3px] h-[3px] rounded-full bg-white block"></span>
                    </span>
                  </span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* Dropdown rendered via portal */}
      {isOpen && (
        <DropdownMenu anchorRef={buttonRef} onClose={() => setIsOpen(false)}>
          <div className="p-4">
            <a
              href="#home"
              className="block text-sm font-bold text-[#111111] duration-300 transition-colors hover:text-[#0F431F]"
            >
              Mark as Inactive
            </a>
            <div className="border-t border-t-[#D6DCD8] my-3"></div>
            <a
              href="#about"
              className="block text-sm font-bold text-[#111111] duration-300 transition-colors hover:text-[#FF4242]"
            >
              Delete
            </a>
          </div>
        </DropdownMenu>
      )}

      {/* Add Coupon Modal */}
      {Coupon && (
        <AddNewCoupon isOpen={Coupon} onClose={() => setCoupon(false)} />
      )}
    </div>
  );
};

export default CoursePrice;
