"use client";

import { useState, useEffect } from "react";
import { toast } from "sonner";
import { motion, AnimatePresence } from "framer-motion";
import { modalVariants } from "@/lib/utils";
import { followUser } from "@/api/user/ApiService";
import useTranslation from "@/hooks/useTranslation";



interface IProps {
  isOpen: boolean;
  onClose: () => void;
  selectedConversation?: any;
  onFollowUpdate?: () => void;
  followingData?: {
    data: any[];
    totalRecords: number;
  };
}

interface Follower {
  _id: string;
  userId: {
    _id: string;
    name: string;
    profileImage?: string;
  };
  instructor?: {
    _id: string;
    name: string;
    image?: string;
  };
  isFollowing?: boolean;
}

const TotalFollowing = ({ isOpen, onClose, selectedConversation, onFollowUpdate, followingData }: IProps) => {
  const [followingList, setFollowingList] = useState<Follower[]>([]);
  const { t } = useTranslation();

  const [unfollowingId, setUnfollowingId] = useState<string | null>(null);

  useEffect(() => {
    if (isOpen && followingData) {
      // Mark all users as following initially
      const dataWithFollowState = (followingData.data || []).map(item => ({
        ...item,
        isFollowing: true
      }));
      setFollowingList(dataWithFollowState);
    }
  }, [isOpen, followingData]);

  const handleFollowToggle = async (followRecord: Follower) => {
    // Determine which ID to use for follow/unfollow (instructor or user)
    const targetId = followRecord.instructor?._id || followRecord.userId?._id;
    
    if (!targetId) {
      toast.error(t("UPDATE.TOTAL_FOLLOWING.INVALID_USER_DATA"));
      return;
    }

    try {
      setUnfollowingId(followRecord._id);
      const response = await followUser(targetId);
        console.log("gfhjkghjk");
        const isCurrentlyFollowing = followRecord.isFollowing;
        
        // Toggle the following state
        setFollowingList((prev) =>
          prev.map((user) =>
            user._id === followRecord._id
              ? { ...user, isFollowing: !isCurrentlyFollowing }
              : user
          )
        );
        
        toast.success(isCurrentlyFollowing ? t("UPDATE.TOTAL_FOLLOWING.UNFOLLOWED_SUCCESSFULLY") : t("UPDATE.TOTAL_FOLLOWING.FOLLOWED_SUCCESSFULLY"));
        
        // Call the callback to refresh dashboard data
        if (onFollowUpdate) {
          onFollowUpdate();
        }
    } catch (error: any) {
      console.error("Error toggling follow status:", error);
      toast.error(error?.response?.data?.message || t("UPDATE.TOTAL_FOLLOWING.FAILED_TO_UPDATE"));
    } finally {
      setUnfollowingId(null);
    }
  };

  const getUserInfo = (followRecord: Follower) => {
    // Prioritize instructor info if available, otherwise use userId
    if (followRecord.instructor) {
      return {
        name: followRecord.instructor.name,
        image: followRecord.instructor.image,
        id: followRecord.instructor._id
      };
    }
    return {
      name: followRecord.userId?.name || t("UPDATE.TOTAL_FOLLOWING.UNKNOWN_USER"),
      image: followRecord.userId?.profileImage,
      id: followRecord.userId?._id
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
              {t("UPDATE.TOTAL_FOLLOWING.TOTAL_FOLLOWING")} {followingData?.totalRecords || 0}
            </h2>

            {followingList.length === 0 ? (
              <div className="mt-6 text-center py-8">
                <p className="text-[#696E6A]">{t("UPDATE.TOTAL_FOLLOWING.YOU_ARE_NOT_FOLLOWING")}</p>
              </div>
            ) : (
              <div className="mt-6 space-y-4 overflow-y-auto pr-2">
                {followingList.map((followRecord, index) => {
                  const userInfo = getUserInfo(followRecord);
                  const isFollowing = followRecord.isFollowing !== false; // Default to true
                  const isProcessing = unfollowingId === followRecord._id;
                  
                  return (
                    <div
                      key={followRecord._id}
                      className={`flex justify-between items-center ${
                        index !== followingList.length - 1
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
                      <div>
                        {isFollowing ? (
                          <button
                            onClick={() => handleFollowToggle(followRecord)}
                            disabled={isProcessing}
                            className="border border-[#0F431F] inline-flex items-center min-h-[35px] py-[6px] px-[20px] text-sm text-[#0F431F] font-bold rounded-[5px] hover:border-black hover:text-black transition-colors duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                          >
                            {isProcessing ? t("UPDATE.TOTAL_FOLLOWING.UNFOLLOWING") : t("UPDATE.TOTAL_FOLLOWING.UNFOLLOW")}
                          </button>
                        ) : (
                          <button
                            onClick={() => handleFollowToggle(followRecord)}
                            disabled={isProcessing}
                            className="bg-[#0F431F] inline-flex items-center min-h-[35px] py-[6px] px-[20px] text-sm text-white font-bold rounded-[5px] hover:bg-black transition-colors duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                          >
                            {isProcessing ? t("UPDATE.TOTAL_FOLLOWING.FOLLWOING") : t("UPDATE.TOTAL_FOLLOWING.FOLLOW")}
                          </button>
                        )}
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

export default TotalFollowing;