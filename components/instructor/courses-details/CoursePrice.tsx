"use client";
import React, { useState, useRef, useEffect } from "react";
import { toast } from "sonner";
import moment from "moment";

import { createPortal } from "react-dom";
import {
  deleteCoupon,
  getCoupon,
  updateCourseDetails,
} from "@/api/instructor/ApiService";
import AddNewCouponInstructorPage from "@/components/modal/addNewCouponInstructorPage";

// Dropdown Menu Component (renders outside the table)
function DropdownMenu({ children, anchorEl, onClose }: any) {
  const menuRef: any = useRef(null);

  useEffect(() => {
    function handleClickOutside(e: any) {
      if (
        menuRef.current &&
        !menuRef.current.contains(e.target) &&
        anchorEl &&
        !anchorEl.contains(e.target)
      ) {
        onClose();
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [onClose, anchorEl]);

  if (!anchorEl) return null;

  const rect = anchorEl.getBoundingClientRect();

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

const CoursePrice = ({ formData, setFormData, param }: any) => {
  const [isVisible, setIsVisible] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [Coupon, setCoupon] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [couponList, setCouponList] = useState([]);
  const [couponId, setCouponId] = useState("");
  const [deleteCouponLoading, setDeleteCouponLoading] = useState(false);
  const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);
  const [editCouponData, setEditCouponData] = useState<any | null>(null);
  const [loading, setLoading] = useState(false);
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
    const rawPrice = (formData?.price ?? "").toString().trim();
    const priceNumber = parseFloat(rawPrice);
    if (!rawPrice) {
      toast.error("Price is required.");
      return;
    }
    if (isNaN(priceNumber) || priceNumber < 0) {
      toast.error("Price must be zero or a positive number.");
      return;
    }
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

  const CouponHandler = async () => {
    setLoading(true);
    try {
      const response = await getCoupon(param?.slug);
      setCouponList(response.data.data);
      setLoading(false);
    } catch (error) {
      console.log(error);
      setLoading(false);
    }
  };

  const onDelete = async (id: string) => {
    setDeleteCouponLoading(true);
    try {
      const response = await deleteCoupon(id);
      CouponHandler();
      setDeleteCouponLoading(false);
      setCouponId("");
      setIsOpen(false);
    } catch (error) {
      console.log(error);
      setDeleteCouponLoading(false);
    }
  };

  useEffect(() => {
    console.log(param,'fghjkghjdfgdsgsdfgsdfg')
    CouponHandler();
  }, []);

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
              type="number"
              value={formData?.price}
              onChange={(e) => {
                const value = e.target.value;
                setFormData((prev: any) => ({ ...prev, price: value }));
              }}
              placeholder="Course Price"
              min={0}
              step="0.01"
              inputMode="decimal"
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
            onClick={() => {
              setCoupon(true);
              setEditCouponData(null);
            }}
          >
            Add New Coupon
          </button>
        </div>

        {/* Table */}
        <div className="mt-4">
          <div className="border border-[#D6DCD8] rounded-[21px] overflow-hidden">
            {/* Scroll wrapper */}
            <div className="overflow-x-auto">
              <table className="w-full min-w-max">
                <thead>
                  <tr className="bg-[#F4F4F4] text-sm font-medium">
                    <th className="text-sm text-[#696E6A] font-medium text-center pl-5 py-3">
                      Sr. no.
                    </th>
                    <th className="text-sm text-[#696E6A] font-medium text-center">
                      Coupon Code
                    </th>
                    <th className="text-sm text-[#696E6A] font-medium text-center">
                      Description
                    </th>
                    <th className="text-sm text-[#696E6A] font-medium text-center">
                      Type
                    </th>
                    <th className="text-sm text-[#696E6A] font-medium text-center">
                      Value
                    </th>
                    <th className="text-sm text-[#696E6A] font-medium text-center">
                      Expiry
                    </th>
                    <th className="text-sm text-[#696E6A] font-medium text-center">
                      Action
                    </th>
                  </tr>
                </thead>

                {couponList.length === 0 && !loading && (
                  <tbody>
                    <tr>
                      <td className="pl-5 text-[#111111] text-base text-center">-</td>
                      <td className="py-3 text-[#111111] text-base text-center">-</td>
                      <td className="py-3 text-[#111111] text-base text-center">-</td>
                      <td className="py-3 text-[#111111] text-base text-center">-</td>
                      <td className="py-3 text-[#111111] text-base text-center">-</td>
                      <td className="py-3 text-[#111111] text-base text-center">-</td>
                      <td className="text-center">-</td>
                    </tr>
                  </tbody>
                )}

                {loading && (
                  <tbody>
                    <tr>
                      <td className="pl-5 text-[#111111] text-base text-center">Loading</td>
                      <td className="py-3 text-[#111111] text-base text-center">Loading</td>
                      <td className="py-3 text-[#111111] text-base text-center">Loading</td>
                      <td className="py-3 text-[#111111] text-base text-center">Loading</td>
                      <td className="py-3 text-[#111111] text-base text-center">Loading</td>
                      <td className="py-3 text-[#111111] text-base text-center">Loading</td>
                      <td className="text-center">Loading</td>
                    </tr>
                  </tbody>
                )}

                <tbody>
                  {couponList.length > 0 &&
                    !loading &&
                    couponList.map((coupon: any, index) => (
                      <tr key={coupon._id}>
                        <td className="py-3 text-[#111111] text-center">
                          {index + 1}
                        </td>
                        <td className="py-3 text-[#111111] text-base text-center">
                          {coupon.code}
                        </td>
                        <td className="py-3 text-[#111111] text-base text-center">
                          {coupon.description}
                        </td>
                        <td className="py-3 text-[#111111] text-base text-center">
                          {coupon.type}
                        </td>
                        <td className="py-3 text-[#111111] text-base text-center">
                          {coupon.value}
                        </td>
                        <td className="py-3 text-[#111111] text-base text-center">
                          {moment(coupon.expiry).format("DD/MM/YYYY")}
                        </td>

                        <td
                          className="text-center"
                          onClick={(e) => {
                            // toggle for same row; open for different row
                            setIsOpen((prev) =>
                              couponId === coupon._id ? !prev : true
                            );
                            setCouponId(coupon._id);
                            setAnchorEl(e.currentTarget as HTMLElement);
                          }}
                        >
                          <span className="w-[23px] h-[23px] rounded-full inline-flex justify-center items-center bg-[#0F431F] cursor-pointer hover:bg-[#275535]">
                            <span>
                              <span className="w-[3px] h-[3px] rounded-full bg-white block"></span>
                              <span className="w-[3px] h-[3px] rounded-full bg-white block my-[1px]"></span>
                              <span className="w-[3px] h-[3px] rounded-full bg-white block"></span>
                            </span>
                          </span>
                        </td>
                        {isOpen && couponId === coupon._id && (
                          <DropdownMenu
                            anchorEl={anchorEl}
                            onClose={() => {
                              setIsOpen(false);
                              setAnchorEl(null);
                            }}
                          >
                            <div className="p-4">
                              <span
                                className="block text-sm font-bold text-[#111111] duration-300 transition-colors hover:text-[#0F431F] cursor-pointer"
                                onClick={() => {
                                  setIsOpen(false);
                                  setAnchorEl(null);
                                  setEditCouponData(coupon);
                                  setCoupon(true);
                                }}
                              >
                                Edit
                              </span>
                              <div className="border-t border-t-[#D6DCD8] my-3"></div>
                              <span
                                className="block text-sm font-bold text-[#111111] duration-300 transition-colors hover:text-[#FF4242] cursor-pointer"
                                onClick={() => onDelete(coupon._id)}
                              >
                                {deleteCouponLoading ? "Deleting..." : "Delete"}
                              </span>
                            </div>
                          </DropdownMenu>
                        )}
                      </tr>
                    ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>

      {Coupon && (
        <AddNewCouponInstructorPage
          isOpen={Coupon}
          onClose={() => setCoupon(false)}
          CouponHandler={CouponHandler}
          initialData={editCouponData}
          param={param.slug}
        />
      )}
    </div>
  );
};

export default CoursePrice;
