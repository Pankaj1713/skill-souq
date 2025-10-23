"use client";

import React, { useState, useEffect } from "react";

import Image from "next/image";
import rewardsIcon from "../../../public/rewards.svg";
import BackButtton from "@/components/auth/BackButtton";
import { getRewardsApi, claimRewardApi } from "@/api/user/ApiService";
import { Reward } from "@/types/common.types";
import useTranslation from "@/hooks/useTranslation";
import RewardCardSkeleton from "@/components/loader/RewardCardSkeleton";
import ScratchRewardModal from "@/components/modal/ScratchRewardModal";

import { useAppDispatch, useAppSelector } from "@/store/store";
import {
  updateWalletBalance,
  updateEarnedCoins,
  updateBalance,
} from "@/store/slice/profileSlice";

const overview = () => {
  const { t } = useTranslation();

  const dispatch = useAppDispatch();
  const { profile } = useAppSelector((state) => state.profile);
  const [rewards, setRewards] = useState<Reward[]>([]);
  const [loading, setLoading] = useState(true);
  const [claimingReward, setClaimingReward] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [recentlyClaimed, setRecentlyClaimed] = useState<string | null>(null);
  const [refreshing, setRefreshing] = useState(false);
  const [selectedReward, setSelectedReward] = useState<Reward | null>(null);
  const [isScratchModalOpen, setIsScratchModalOpen] = useState(false);

  useEffect(() => {
    fetchRewards();
  }, []);

  const fetchRewards = async () => {
    try {
      setLoading(true);
      setRefreshing(true);
      const response = await getRewardsApi({ page: 1, limit: 20 });
      setRewards(response.data.data || []);
    } catch (err) {
      setError("Failed to fetch rewards");
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  const handleOpenScratchModal = (reward: Reward) => {
    if (!reward.claimed) {
      setSelectedReward(reward);
      setIsScratchModalOpen(true);
    }
  };

  const handleCloseScratchModal = () => {
    setIsScratchModalOpen(false);
    setSelectedReward(null);
  };

  const handleClaimReward = async (rewardId: string) => {
    try {
      setClaimingReward(rewardId);
      const response = await claimRewardApi(rewardId);

      // Check for success in different possible response structures
      const isSuccess =
        response.data.success ||
        response.data.status === "success" ||
        response.status === 200;

      // Always update the local state first for immediate UI feedback
      setRewards((prevRewards) => {
        const updatedRewards = prevRewards.map((reward) =>
          reward._id === rewardId ? { ...reward, claimed: true } : reward
        );
        return updatedRewards;
      });

      if (isSuccess) {
        setError(null); // Clear any previous errors

        // Find the claimed reward to get coin amount
        const claimedReward = rewards.find((reward) => reward._id === rewardId);
        if (claimedReward && profile) {
          // Update profile with new wallet balance and earned coins
          dispatch(updateWalletBalance(profile.wallet + claimedReward.coins));
          dispatch(
            updateEarnedCoins(profile.earnedCoins + claimedReward.coins)
          );
          dispatch(updateBalance(profile.balance + claimedReward.coins));
        }

        // Show success animation
        setRecentlyClaimed(rewardId);
        setTimeout(() => {
          setRecentlyClaimed(null);
        }, 3000); // Remove animation after 3 seconds

        // Don't close the modal automatically - let user close it manually
      } else {
        // If API call failed, revert the state change
        setRewards((prevRewards) =>
          prevRewards.map((reward) =>
            reward._id === rewardId ? { ...reward, claimed: false } : reward
          )
        );
        setError("Failed to claim reward. Please try again.");
      }
    } catch (err) {
      setError("Failed to claim reward. Please try again.");
      console.error("Error claiming reward:", err);
    } finally {
      setClaimingReward(null);
    }
  };

  if (loading) {
    return (
      <div>
        <h2 className="hidden sm:block capitalize text-2xl text-[#111111] font-medium font-pep mb-6 mt-4">
          {t("UPDATE.PROFILE_REWARDS_PAGE.REWARDS")}
        </h2>
        <BackButtton title="Rewards" />

        <RewardCardSkeleton count={8} />
      </div>
    );
  }

  return (
    <div>
      <h2 className="hidden sm:block capitalize text-2xl text-[#111111]	font-medium font-pep mb-6 mt-4">
        {t("UPDATE.PROFILE_REWARDS_PAGE.REWARDS")}
      </h2>
      <BackButtton title="Rewards" />

      {error && (
        <div className="mx-auto mb-4 p-4 bg-red-100 border border-red-400 text-red-700 rounded">
          {error}
        </div>
      )}

      <div className="mx-auto">
        {/* Instructions Section */}
        {/* <div className="mb-6 p-4 bg-primary border border-primary/20 rounded-lg">
          <h3 className="text-lg font-semibold text-white mb-2">
            {t("UPDATE.PROFILE_REWARDS_PAGE.HOW_TO_CLAIM_YOUR_REWARDS")}
          </h3>
          <div className="text-sm text-white/70 space-y-1">
            <p>
              • <strong>{t('UPDATE.PROFILE_REWARDS_PAGE.AVAILABLE_REWARDS')}</strong> {t('UPDATE.PROFILE_REWARDS_PAGE.CLICK_ON_ANY')}
            </p>
            <p>
              • <strong>{t('UPDATE.PROFILE_REWARDS_PAGE.CLIAM_PROCESS')}</strong> {t('UPDATE.PROFILE_REWARDS_PAGE.THE_REWARD_WILL_BE')}
            </p>
            <p>
              • <strong>{t('UPDATE.PROFILE_REWARDS_PAGE.COINS')}</strong> {t('UPDATE.PROFILE_REWARDS_PAGE.EARNED_COINS')}
            </p>
            <p>
              • <strong>{t('UPDATE.PROFILE_REWARDS_PAGE.EXPIRATION')}</strong> {t('UPDATE.PROFILE_REWARDS_PAGE.SOME_REWARDS_MAY_HAVE')}
            </p>
          </div>
        </div> */}

        {rewards.length === 0 ? (
          <div className="text-center py-8">
            <div className="mb-4">
              <Image
                src={rewardsIcon}
                alt="No rewards"
                width={120}
                height={120}
                className="mx-auto opacity-50"
              />
            </div>
            <p className="text-gray-500 text-lg">
              {t("UPDATE.PROFILE_REWARDS_PAGE.NO_REWARDS_AVAILABLE")}
            </p>
            <p className="text-gray-400 text-sm mt-2">
              {t("UPDATE.PROFILE_REWARDS_PAGE.COMPLETE_COURSES")}
            </p>
          </div>
        ) : (
          <div>
            {rewards.length === 0 ? (
              <div className="text-center py-8">
                <div className="mb-4">
                  <Image
                    src={rewardsIcon}
                    alt="No rewards"
                    width={120}
                    height={120}
                    className="mx-auto opacity-50"
                  />
                </div>
                <p className="text-gray-500 text-lg">
                  {t("UPDATE.PROFILE_REWARDS_PAGE.NO_REWARDS_AVAILABLE")}
                </p>
                <p className="text-gray-400 text-sm mt-2">
                  {t("UPDATE.PROFILE_REWARDS_PAGE.COMPLETE_COURSES")}
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-4 gap-6">
                {rewards.map((reward) => (
                  <div
                    key={reward._id}
                    className={`relative group ${
                      !reward.claimed ? "cursor-pointer" : "cursor-default"
                    }`}
                    onClick={() => {
                      if (!reward.claimed) {
                        handleOpenScratchModal(reward);
                      }
                    }}
                  >
                    {/* Reward Card Container */}
                    <div
                      className={`relative min-h-60 overflow-hidden rounded-[20px] custom-shadow-2 transition-all duration-300 ${
                        reward.claimed
                          ? "bg-green-50 border-2 border-green-200"
                          : "bg-white hover:shadow-xl hover:scale-105"
                      }`}
                    >
                      {/* Gift Box Illustration - Always show this section for consistent height */}
                      {!reward.claimed && (
                        <div className="relative flex items-center justify-center">
                          <div className="w-full h-full flex items-center justify-center">
                            <Image
                              src={"/rewards.svg"}
                              alt="No rewards"
                              width={200}
                              height={200}
                              className="mx-auto p-4"
                            />
                          </div>
                        </div>
                      )}

                      {/* Card Content */}
                      <div className="p-4 text-center">
                        {reward.claimed ? (
                          // Claimed Reward Content
                          <div className="space-y-3">
                            {/* Status Badge */}
                            <div className="flex items-center justify-center mb-3">
                              <span className="text-green-800 font-bold text-sm">
                                {t("UPDATE.PROFILE_REWARDS_PAGE.CLAIMED")}
                              </span>
                            </div>

                            {/* Coins Earned - More prominent */}
                            <div className="bg-green-100 rounded-lg p-3 mb-3">
                              <div className="flex items-center justify-center">
                                <span className="text-2xl mr-2">🪙</span>
                                <span className="text-green-800 font-bold text-lg">
                                  +{reward.coins} Coins
                                </span>
                              </div>
                            </div>

                            {/* Reward Title and Details */}
                            <div className="text-center space-y-2">
                              <h4 className="font-semibold text-gray-800 text-sm">
                                {reward.type === "course_complete"
                                  ? "Course Complete"
                                  : reward.type === "referral"
                                  ? "Referral Bonus"
                                  : reward.type === "achievement"
                                  ? "Achievement"
                                  : "Special Reward"}
                              </h4>
                              {reward.course && (
                                <p className="text-gray-600 text-xs font-medium">
                                  {reward.course.title}
                                </p>
                              )}
                              <p className="text-gray-400 text-xs">
                                Claimed on{" "}
                                {new Date(
                                  reward.createdAt
                                ).toLocaleDateString()}
                              </p>
                            </div>
                          </div>
                        ) : (
                          // Unclaimed Reward Content
                          <div>
                            <p className="text-gray-800 font-medium text-sm">
                              Tap to claim reward
                            </p>
                            {reward.expiresAt && (
                              <p className="text-xs text-gray-500 mt-1">
                                {t("UPDATE.PROFILE_REWARDS_PAGE.EXPIRES")}{" "}
                                {new Date(
                                  reward.expiresAt
                                ).toLocaleDateString()}
                              </p>
                            )}
                          </div>
                        )}
                      </div>

                      {/* Hover Effect for Unclaimed */}
                      {!reward.claimed && (
                        <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-10 transition-all duration-300 flex items-center justify-center">
                          <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                            <div className="bg-white bg-opacity-90 text-gray-800 px-4 py-2 rounded-full text-sm font-medium">
                              Tap to claim reward
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Scratch Reward Modal */}
      <ScratchRewardModal
        isOpen={isScratchModalOpen}
        onClose={handleCloseScratchModal}
        reward={selectedReward}
        onClaim={handleClaimReward}
        isClaiming={claimingReward === selectedReward?._id}
      />
    </div>
  );
};

export default overview;
