"use client";

import { useState, useEffect } from "react";
import { toast } from "sonner";
import { motion, AnimatePresence } from "framer-motion";
import { modalVariants } from "@/lib/utils";
import { followUser } from "@/api/user/ApiService";


interface IProps {
  isOpen: boolean;
  onClose: () => void;
  selectedConversation?: any;
}

interface Follower {
  _id: string;
  name: string;
  image?: string;  
}

const TotalMember = ({ isOpen, onClose, selectedConversation }: IProps) => {
  const getUserInfo = (followRecord: Follower) => {
    return {
      name: followRecord?.name || "Unknown User",
      image: followRecord?.image,
      id: followRecord?._id
    };
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-70"
          onClick={onClose}
        >
          <motion.div
            className="bg-white rounded-2xl shadow-lg w-[90%] max-w-[595px] p-8 max-h-[80vh] flex flex-col"
            variants={modalVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            onClick={(e) => e.stopPropagation()}
          >
            <h2 className="capitalize text-[32px] font-medium text-[#1E242C] text-center font-pepi">
              Total Member - {selectedConversation.member.length || 0}
            </h2>

            {selectedConversation.member.length === 0 ? (
              <div className="mt-6 text-center py-8">
                <p className="text-[#696E6A]">You are not following anyone yet</p>
              </div>
            ) : (
              <div className="mt-6 space-y-4 overflow-y-auto pr-2">
                {selectedConversation.member.map((followRecord:any, index:any) => {
                  const userInfo = getUserInfo(followRecord);
                  
                  return (
                    <div
                      key={followRecord._id}
                      className={`flex justify-between items-center ${
                        index !== selectedConversation.member.length - 1
                          ? "border-b border-[#E5E5E5] pb-4"
                          : ""
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <img
                          className="w-[40px] h-[40px] mx-auto object-cover rounded-full"
                          src={
                            userInfo.image ||
                            "https://ui-avatars.com/api/?name=" +
                              encodeURIComponent(userInfo.name) +
                              "&background=0F431F&color=fff"
                          }
                          alt={userInfo.name}
                        />
                        <span className="text-[#111111] font-medium">
                          {userInfo.name}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default TotalMember;