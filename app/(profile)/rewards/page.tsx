"use client";

import React, { useState, useEffect } from "react";

import Image from "next/image";
import rewardsIcon from "../../../public/rewards.svg";
import BackButtton from "@/components/auth/BackButtton";
import { getRewardsApi, claimRewardApi } from "@/api/user/ApiService";
import { Reward } from "@/types/common.types";
import useTranslation from "@/hooks/useTranslation";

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

  useEffect(() => {
    fetchRewards();
  }, []);

  const fetchRewards = async () => {
    try {
      setLoading(true);
      setRefreshing(true);
      const response = await getRewardsApi({ page: 1, limit: 20 });
      console.log("Fetched rewards:", response.data);
      setRewards(response.data.data || []);
    } catch (err) {
      setError("Failed to fetch rewards");
      console.error("Error fetching rewards:", err);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  const handleClaimReward = async (rewardId: string) => {
    try {
      setClaimingReward(rewardId);
      const response = await claimRewardApi(rewardId);

      console.log("Claim reward response:", response.data);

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
        console.log("Updated rewards:", updatedRewards);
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
          {t('UPDATE.PROFILE_REWARDS_PAGE.REWARDS')}
        </h2>
        <BackButtton title="Rewards" />
        <div className="flex justify-center items-center h-64">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#0F431F]"></div>
          <span className="ml-2 text-[#696E6A]">{t('UPDATE.PROFILE_REWARDS_PAGE.LOADING_REWARDS')}</span>
        </div>
      </div>
    );
  }

  return (
    <div>
      <h2 className="hidden sm:block capitalize text-2xl text-[#111111]	font-medium font-pep mb-6 mt-4">
      {t('UPDATE.PROFILE_REWARDS_PAGE.REWARDS')}
      </h2>
      <BackButtton title="Rewards" />

      {error && (
        <div className="mx-auto mb-4 p-4 bg-red-100 border border-red-400 text-red-700 rounded">
          {error}
        </div>
      )}

      <div className="mx-auto">
        {/* Instructions Section */}
        <div className="mb-6 p-4 bg-primary border border-primary/20 rounded-lg">
          <h3 className="text-lg font-semibold text-white mb-2">
            {t('UPDATE.PROFILE_REWARDS_PAGE.HOW_TO_CLAIM_YOUR_REWARDS')}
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
        </div>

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
              {t('UPDATE.PROFILE_REWARDS_PAGE.NO_REWARDS_AVAILABLE')}
            </p>
            <p className="text-gray-400 text-sm mt-2">
              {t('UPDATE.PROFILE_REWARDS_PAGE.COMPLETE_COURSES')}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {rewards.map((reward) => (
              <div
                key={reward._id}
                className={`p-6 rounded-[20px] custom-shadow-2 transition-all duration-500 ${
                  reward.claimed
                    ? `opacity-60 cursor-not-allowed bg-green-50 border-2 border-green-200 ${
                        recentlyClaimed === reward._id
                          ? "animate-pulse bg-green-100"
                          : ""
                      }`
                    : "hover:shadow-xl cursor-pointer hover:scale-105 border-2 border-transparent"
                }`}
                onClick={() => !reward.claimed && handleClaimReward(reward._id)}
              >
                {/* Reward Header */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-2">
                    <div
                      className={`w-8 h-8 rounded-full flex items-center justify-center ${
                        reward.claimed ? "bg-green-100" : "bg-yellow-100"
                      }`}
                    >
                      <span
                        className={`font-bold text-sm ${
                          reward.claimed ? "text-green-600" : "text-yellow-600"
                        }`}
                      >
                        {reward.claimed ? "✅" : "💰"}
                      </span>
                    </div>
                    <div>
                      <h4
                        className={`text-sm font-semibold ${
                          reward.claimed ? "text-green-700" : "text-gray-800"
                        }`}
                      >
                        {reward.claimed
                          ? "Claimed Reward"
                          : reward.type === "course_complete"
                          ? "Course Complete"
                          : reward.type === "referral"
                          ? "Referral Bonus"
                          : reward.type === "achievement"
                          ? "Achievement"
                          : "Reward"}
                      </h4>
                    </div>
                  </div>
                  <div className="text-right">
                    <div
                      className={`text-lg font-bold ${
                        reward.claimed ? "text-green-600" : "text-green-600"
                      }`}
                    >
                      +{reward.coins} 🪙
                    </div>
                    <div className="text-xs text-gray-500">coins</div>
                  </div>
                </div>

                {/* Reward Content */}
                <div className="mb-4">
                  <p className="text-sm text-gray-700 leading-relaxed">
                    {reward.message}
                  </p>
                  {reward.course && (
                    <div className="mt-2 p-2 bg-blue-50 rounded-lg">
                      <p className="text-xs text-secondary font-medium">
                        {t('UPDATE.PROFILE_REWARDS_PAGE.COURSE')}: {reward.course.title}
                      </p>
                    </div>
                  )}
                </div>

                {/* Reward Footer */}
                <div
                  className={`border-t pt-3 ${
                    reward.claimed ? "border-green-200" : "border-gray-200"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="text-xs text-gray-500">
                      {new Date(reward.createdAt).toLocaleDateString()}
                    </div>
                    <div className="text-xs">
                      {reward.claimed ? (
                        <div className="flex items-center space-x-1">
                          <span className="text-green-600 font-bold text-sm">
                            ✓
                          </span>
                          <span className="text-green-600 font-semibold">
                            {t('UPDATE.PROFILE_REWARDS_PAGE.CLAIMED')}
                          </span>
                        </div>
                      ) : claimingReward === reward._id ? (
                        <div className="flex items-center space-x-1">
                          <div className="w-3 h-3 border-2 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
                          <span className="text-blue-600 font-medium">
                            {t('UPDATE.PROFILE_REWARDS_PAGE.CLAIMING')}
                          </span>
                        </div>
                      ) : (
                        <span className="text-blue-600 font-medium hover:text-blue-800 cursor-pointer">
                          {t('UPDATE.PROFILE_REWARDS_PAGE.CLICK_TO_CLAIM')}
                        </span>
                      )}
                    </div>
                  </div>
                  {reward.expiresAt && !reward.claimed && (
                    <div className="mt-2 text-xs text-orange-600">
                      {t('UPDATE.PROFILE_REWARDS_PAGE.EXPIRES')} {new Date(reward.expiresAt).toLocaleDateString()}
                    </div>
                  )}
                  {reward.claimed && (
                    <div className="mt-2 text-xs text-green-600 font-medium">
                      🎉 {t('UPDATE.PROFILE_REWARDS_PAGE.SUCCESSFULLY_CLAIMED')}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default overview;
