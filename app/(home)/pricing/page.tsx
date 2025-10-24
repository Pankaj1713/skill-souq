"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";

import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import checkIcon from "../../../public/check-icon.svg";
import checkIcon2 from "../../../public/check-icon-2.svg";
import crossIcon from "../../../public/cross-icon.svg";
import CreditAddons from "@/components/modal/CreditAddones";
import useTranslation from "@/hooks/useTranslation";
import { getPlansApi, subscribePlanApi, getProfileApi } from "@/api/user/ApiService";
import { useAuth } from "@/hooks/useAuth";
import { toast } from "sonner";
import { useDispatch, useSelector } from "react-redux";
import { setProfile } from "@/store/slice/profileSlice";
import { RootState } from "@/store/store";

const chooseplan = () => {
  const { t } = useTranslation();
  const { isLoggedIn } = useAuth();
  const dispatch = useDispatch();
  const profile = useSelector((state: RootState) => state.profile.profile);

  const [AddonsCredit, setAddonsCredit] = useState(false);
  const [plansData, setPlansData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [subscribing, setSubscribing] = useState<string | null>(null);

  useEffect(() => {
    const fetchPlans = async () => {
      try {
        setLoading(true);
        const response = await getPlansApi();
        setPlansData(response.data.data);
        setError(null);
      } catch (err) {
        console.error("Error fetching plans:", err);
        setError("Failed to load pricing plans");
      } finally {
        setLoading(false);
      }
    };

    const fetchProfile = async () => {
      try {
        const response = await getProfileApi();
        dispatch(setProfile(response.data.data));
      } catch (err) {
        console.error("Error fetching profile:", err);
      }
    };

    fetchPlans();
    if (isLoggedIn) {
      fetchProfile();
    }
  }, [isLoggedIn, dispatch]);


  // Helper functions to get plan data
  const getFreePlan = () => {
    if (!plansData || !Array.isArray(plansData)) return null;
    return plansData.find(
      (plan) => plan.type === "free" || plan.productId === "free"
    );
  };

  const getPrimePlan = () => {
    if (!plansData || !Array.isArray(plansData)) return null;
    return plansData.find(
      (plan) => plan.type === "prime" || plan.productId === "prime"
    );
  };

  const formatPrice = (amount: number, duration: number) => {
    if (duration === 0) return "Free";
    if (duration === 1) return `Rs ${amount}/month`;
    return `Rs ${amount * duration}/year`;
  };

  const hasFeature = (plan: any, feature: string) => {
    if (!plan) return false;
    return plan[feature] === true;
  };

  // Check if user already has an active subscription for the same productId
  const hasActiveSubscription = (productId: string) => {
    if (!profile?.subscription) {
      return false;
    }
    
    const subscription = profile.subscription;
    
    // Check if subscription is expired
    // For free plans, if expire is false, consider it active regardless of date
    // For paid plans, check both expire flag and date
    const isExpired = subscription.expire === true || 
      (subscription.subscriptionId?.productId !== "free" && 
       subscription.expiresAt && 
       new Date(subscription.expiresAt) < new Date());
    
    return !isExpired && subscription.subscriptionId?.productId === productId;
  };

  // Get button text based on subscription status
  const getButtonText = (productId: string) => {
    if (hasActiveSubscription(productId)) {
      return t("UPDATE.PRICING_PAGE.ALREADY_SUBSCRIBED") || "Already Subscribed";
    }
    if (productId === "free") {
      return t("UPDATE.PRICING_PAGE.GET_STARTED");
    }
    return t("UPDATE.PRICING_PAGE.PROCEED_TO_PAYMENT");
  };

  // Handle subscription
  const handleSubscribe = async (productId: string) => {
    if (!isLoggedIn) {
      toast.error("Please login to subscribe to a plan");
      return;
    }

    // Check if user already has an active subscription for the same productId
    if (hasActiveSubscription(productId)) {
      toast.error("You already have an active subscription for this plan");
      return;
    }

    try {
      setSubscribing(productId);
      const response = await subscribePlanApi(productId);
      toast.success("Successfully subscribed to the plan!");
      
      // Update profile data after successful purchase
      try {
        const profileResponse = await getProfileApi();
        dispatch(setProfile(profileResponse.data.data));
      } catch (profileError) {
        console.error("Error updating profile after subscription:", profileError);
        // Don't show error to user as subscription was successful
      }
    } catch (error: any) {
      console.error("Subscription error:", error);
      toast.error(
        error?.response?.data?.message ||
          "Failed to subscribe. Please try again."
      );
    } finally {
      setSubscribing(null);
    }
  };

  // Skeleton loader component
  const SkeletonLoader = () => (
    <div className="w-full h-full bg-white rounded-[24px] border p-4 flex flex-col items-center custom-shadow">
      <div className="text-center mt-2">
        <div className="animate-pulse bg-gray-300 h-8 w-32 rounded mx-auto mb-2"></div>
        <div className="animate-pulse bg-gray-300 h-4 w-48 rounded mx-auto mb-2"></div>
        <div className="animate-pulse bg-gray-300 h-8 w-20 rounded mx-auto mb-7"></div>
      </div>

      <div className="w-full space-y-4 flex-1">
        {[...Array(8)].map((_, i) => (
          <div key={i} className="flex justify-between items-center">
            <div className="animate-pulse bg-gray-300 h-4 w-3/4 rounded"></div>
            <div className="animate-pulse bg-gray-300 h-6 w-6 rounded"></div>
          </div>
        ))}
      </div>

      <div className="w-full mt-8">
        <div className="animate-pulse bg-gray-300 h-12 w-full rounded"></div>
      </div>
    </div>
  );

  if (error) {
    return (
      <div className="container mx-auto px-4 md:px-6 xl:px-0 my-20 mt-[130px]">
        <div className="flex justify-center items-center h-64">
          <div className="text-center">
            <p className="text-red-600 mb-4">{error}</p>
            <button
              onClick={() => window.location.reload()}
              className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
            >
              Try Again
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 md:px-6 xl:px-0 my-20 mt-[130px]">
      <h2 className="capitalize text-[#1E242C] text-[40px] text-center font-medium mb-4 font-pepi">
        {t("UPDATE.PRICING_PAGE.CHOOSE_YOUR_PLAN")}
      </h2>

      {/* tabs start */}
      <div className="pt-4">
        <Tabs defaultValue="Monthly" className="w-full">
          <div className="custom-tab">
            <TabsList className="border flex flex-row rtl:flex-row-reverse">
              <TabsTrigger
                value="Monthly"
                className="data-[state=active]:bg-[#0F431F] data-[state=active]:text-white text-[#848D9B] bg-transparent rounded-[5px] px-6 py-2 transition-colors"
              >
                {t("UPDATE.PRICING_PAGE.MONTHLY")}
              </TabsTrigger>
              <TabsTrigger
                value="Annual"
                className="data-[state=active]:bg-[#0F431F] data-[state=active]:text-white text-[#848D9B] bg-transparent rounded-[5px] px-6 py-2 transition-colors"
              >
                {t("UPDATE.PRICING_PAGE.ANNUAL")}
              </TabsTrigger>
            </TabsList>
          </div>

          <>
            <div className="mt-[30px]">
              <TabsContent value="Monthly">
                <div className="flex flex-col md:flex-row rtl:md:flex-row-reverse gap-3">
                  {/* Souq Starter - Free Plan */}
                  <div className="flex-1">
                    {loading ? (
                      <SkeletonLoader />
                    ) : (
                      <div className="w-full h-full bg-white rounded-[24px] border p-4 flex flex-col items-center custom-shadow">
                        <div className="text-center mt-2">
                          <div className="text-4xl mb-2">🎁</div>
                          <h2 className="capitalize text-[#0F431F] font-bold text-2xl font-pepi">
                            {getFreePlan()?.name ||
                              t("UPDATE.PRICING_PAGE.SOUQ_STARTER")}
                          </h2>
                          <p className="text-gray-600 text-sm mb-2">
                            {t(
                              "UPDATE.PRICING_PAGE.PERFECT_FOR_FOCUSED_LEARNERS"
                            )}
                          </p>
                          <p className="text-[#111111] text-[28px] font-bold mt-2 mb-7">
                            {formatPrice(
                              getFreePlan()?.amount || 0,
                              getFreePlan()?.duration || 0
                            )}
                          </p>
                        </div>

                        <ul className="w-full space-y-4 flex-1">
                          {/* Features included in free plan */}
                          <li className="flex justify-between items-center text-[#696E6A] text-base rtl:flex-row-reverse">
                            <span>
                              {t("UPDATE.PRICING_PAGE.ACCESS_FREE_COURSES")}
                            </span>
                            <span className="text-green-700 text-xl">
                              <Image src={checkIcon} alt="Check Icon" />
                            </span>
                          </li>
                          <li className="flex justify-between items-center text-[#696E6A] text-base rtl:flex-row-reverse">
                            <span>
                              {t(
                                "UPDATE.PRICING_PAGE.PURCHASE_INDIVIDUAL_COURSES"
                              )}
                            </span>
                            <span className="text-green-700 text-xl">
                              <Image src={checkIcon} alt="Check Icon" />
                            </span>
                          </li>
                          <li className="flex justify-between items-center text-[#696E6A] text-base rtl:flex-row-reverse">
                            <span>
                              {t("UPDATE.PRICING_PAGE.MONEY_BACK_GUARANTEE")}
                            </span>
                            <span className="text-green-700 text-xl">
                              <Image src={checkIcon} alt="Check Icon" />
                            </span>
                          </li>
                          <li className="flex justify-between items-center text-[#696E6A] text-base rtl:flex-row-reverse">
                            <span>
                              {t(
                                "UPDATE.PRICING_PAGE.COURSE_COMPLETION_CERTIFICATES"
                              )}
                            </span>
                            <span className="text-green-700 text-xl">
                              <Image src={checkIcon} alt="Check Icon" />
                            </span>
                          </li>
                          <li className="flex justify-between items-center text-[#696E6A] text-base rtl:flex-row-reverse">
                            <span>
                              {t("UPDATE.PRICING_PAGE.BASIC_COMMUNITY_ACCESS")}
                            </span>
                            <span className="text-green-700 text-xl">
                              <Image src={checkIcon} alt="Check Icon" />
                            </span>
                          </li>
                          <li className="flex justify-between items-center text-[#696E6A] text-base rtl:flex-row-reverse">
                            <span>
                              {t("UPDATE.PRICING_PAGE.STANDARD_EMAIL_SUPPORT")}
                            </span>
                            <span className="text-green-700 text-xl">
                              <Image src={checkIcon} alt="Check Icon" />
                            </span>
                          </li>
                          <li className="flex justify-between items-center text-[#696E6A] text-base rtl:flex-row-reverse">
                            <span>
                              {t("UPDATE.PRICING_PAGE.PODCAST_ACCESS")}
                            </span>
                            <span className="text-green-700 text-xl">
                              <Image src={checkIcon} alt="Check Icon" />
                            </span>
                          </li>
                          <li className="flex justify-between items-center text-[#696E6A] text-base rtl:flex-row-reverse">
                            <span>
                              {t("UPDATE.PRICING_PAGE.BASIC_GAMIFICATION")}
                            </span>
                            <span className="text-green-700 text-xl">
                              <Image src={checkIcon} alt="Check Icon" />
                            </span>
                          </li>
                          <li className="flex justify-between items-center text-[#696E6A] text-base rtl:flex-row-reverse">
                            <span>
                              {t("UPDATE.PRICING_PAGE.LIMITED_LIVE_WORKSHOPS")}
                            </span>
                            <span className="text-green-700 text-xl">
                              <Image src={checkIcon} alt="Check Icon" />
                            </span>
                          </li>
                          {/* Features NOT included in free plan */}
                          <li className="flex justify-between items-center text-[#696E6A] text-base rtl:flex-row-reverse">
                            <span>
                              {t("UPDATE.PRICING_PAGE.UNLIMITED_COURSE_ACCESS")}
                            </span>
                            <span className="text-red-600 text-xl">
                              <Image src={crossIcon} alt="Cross Icon" />
                            </span>
                          </li>
                          <li className="flex justify-between items-center text-[#696E6A] text-base rtl:flex-row-reverse">
                            <span>
                              {t("UPDATE.PRICING_PAGE.PREMIUM_CERTIFICATES")}
                            </span>
                            <span className="text-red-600 text-xl">
                              <Image src={crossIcon} alt="Cross Icon" />
                            </span>
                          </li>
                          <li className="flex justify-between items-center text-[#696E6A] text-base rtl:flex-row-reverse">
                            <span>
                              {t("UPDATE.PRICING_PAGE.AI_LEARNING_PATHS")}
                            </span>
                            <span className="text-red-600 text-xl">
                              <Image src={crossIcon} alt="Cross Icon" />
                            </span>
                          </li>
                          <li className="flex justify-between items-center text-[#696E6A] text-base rtl:flex-row-reverse">
                            <span>
                              {t("UPDATE.PRICING_PAGE.PRIORITY_SUPPORT")}
                            </span>
                            <span className="text-red-600 text-xl">
                              <Image src={crossIcon} alt="Cross Icon" />
                            </span>
                          </li>
                          <li className="flex justify-between items-center text-[#696E6A] text-base rtl:flex-row-reverse">
                            <span>
                              {t("UPDATE.PRICING_PAGE.ADVANCED_COMMUNITY")}
                            </span>
                            <span className="text-red-600 text-xl">
                              <Image src={crossIcon} alt="Cross Icon" />
                            </span>
                          </li>
                          <li className="flex justify-between items-center text-[#696E6A] text-base rtl:flex-row-reverse">
                            <span>
                              {t("UPDATE.PRICING_PAGE.FULL_LIVE_WORKSHOPS")}
                            </span>
                            <span className="text-red-600 text-xl">
                              <Image src={crossIcon} alt="Cross Icon" />
                            </span>
                          </li>
                          <li className="flex justify-between items-center text-[#696E6A] text-base rtl:flex-row-reverse">
                            <span>
                              {t("UPDATE.PRICING_PAGE.ENHANCED_GAMIFICATION")}
                            </span>
                            <span className="text-red-600 text-xl">
                              <Image src={crossIcon} alt="Cross Icon" />
                            </span>
                          </li>
                          <li className="flex justify-between items-center text-[#696E6A] text-base rtl:flex-row-reverse">
                            <span>
                              {t("UPDATE.PRICING_PAGE.OFFLINE_DOWNLOADS")}
                            </span>
                            <span className="text-red-600 text-xl">
                              <Image src={crossIcon} alt="Cross Icon" />
                            </span>
                          </li>
                          <li className="flex justify-between items-center text-[#696E6A] text-base rtl:flex-row-reverse">
                            <span>
                              {t(
                                "UPDATE.PRICING_PAGE.DIRECT_INSTRUCTOR_MESSAGING"
                              )}
                            </span>
                            <span className="text-red-600 text-xl">
                              <Image src={crossIcon} alt="Cross Icon" />
                            </span>
                          </li>
                        </ul>

                        <button
                          onClick={() => handleSubscribe("free")}
                          disabled={loading || subscribing === "free" || hasActiveSubscription("free")}
                          className="w-full bg-green-900 hover:bg-primary/90 ring-offset-background transition-colors text-white font-semibold p-[11px] rounded mt-8 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                          {subscribing === "free" ? (
                            <div className="flex items-center justify-center">
                              <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                              Subscribing...
                            </div>
                          ) : (
                            getButtonText("free")
                          )}
                        </button>
                      </div>
                    )}
                  </div>

                  {/* Souq Prime - Paid Plan */}
                  <div className="flex-1">
                    {loading ? (
                      <SkeletonLoader />
                    ) : (
                      <div className="w-full h-full bg-white rounded-[24px] border p-4 flex flex-col items-center custom-shadow">
                        <div className="text-center mt-2">
                          <div className="text-4xl mb-2">⭐</div>
                          <h2 className="capitalize text-[#0F431F] font-bold text-2xl font-pepi">
                            {getPrimePlan()?.name ||
                              t("UPDATE.PRICING_PAGE.SOUQ_PRIME")}
                          </h2>
                          <p className="text-gray-600 text-sm mb-2">
                            {t("UPDATE.PRICING_PAGE.UNLIMITED_LEARNING")}
                          </p>
                          <p className="text-[#111111] text-[28px] font-bold mt-2 mb-7">
                            {formatPrice(
                              getPrimePlan()?.amount || 10,
                              getPrimePlan()?.duration || 1
                            )}
                          </p>
                        </div>

                        <ul className="w-full space-y-4 flex-1">
                          {/* All features included in paid plan */}
                          <li className="flex justify-between items-center text-[#696E6A] text-base rtl:flex-row-reverse">
                            <span>
                              {t(
                                "UPDATE.PRICING_PAGE.EVERYTHING_IN_SOUQ_STARTER"
                              )}
                            </span>
                            <span className="text-green-700 text-xl">
                              <Image src={checkIcon} alt="Check Icon" />
                            </span>
                          </li>
                          <li className="flex justify-between items-center text-[#696E6A] text-base rtl:flex-row-reverse">
                            <span>
                              {t(
                                "UPDATE.PRICING_PAGE.UNLIMITED_ACCESS_ALL_COURSES"
                              )}
                            </span>
                            <span className="text-green-700 text-xl">
                              <Image src={checkIcon} alt="Check Icon" />
                            </span>
                          </li>
                          <li className="flex justify-between items-center text-[#696E6A] text-base rtl:flex-row-reverse">
                            <span>
                              {t(
                                "UPDATE.PRICING_PAGE.PREMIUM_VERIFIED_CERTIFICATES"
                              )}
                            </span>
                            <span className="text-green-700 text-xl">
                              <Image src={checkIcon} alt="Check Icon" />
                            </span>
                          </li>
                          <li className="flex justify-between items-center text-[#696E6A] text-base rtl:flex-row-reverse">
                            <span>
                              {t(
                                "UPDATE.PRICING_PAGE.AI_POWERED_LEARNING_PATHS"
                              )}
                            </span>
                            <span className="text-green-700 text-xl">
                              <Image src={checkIcon} alt="Check Icon" />
                            </span>
                          </li>
                          <li className="flex justify-between items-center text-[#696E6A] text-base rtl:flex-row-reverse">
                            <span>
                              {t("UPDATE.PRICING_PAGE.PRIORITY_SUPPORT_24H")}
                            </span>
                            <span className="text-green-700 text-xl">
                              <Image src={checkIcon} alt="Check Icon" />
                            </span>
                          </li>
                          <li className="flex justify-between items-center text-[#696E6A] text-base rtl:flex-row-reverse">
                            <span>
                              {t(
                                "UPDATE.PRICING_PAGE.ADVANCED_COMMUNITY_FEATURES"
                              )}
                            </span>
                            <span className="text-green-700 text-xl">
                              <Image src={checkIcon} alt="Check Icon" />
                            </span>
                          </li>
                          <li className="flex justify-between items-center text-[#696E6A] text-base rtl:flex-row-reverse">
                            <span>
                              {t(
                                "UPDATE.PRICING_PAGE.FULL_LIVE_WORKSHOP_ACCESS"
                              )}
                            </span>
                            <span className="text-green-700 text-xl">
                              <Image src={checkIcon} alt="Check Icon" />
                            </span>
                          </li>
                          <li className="flex justify-between items-center text-[#696E6A] text-base rtl:flex-row-reverse">
                            <span>
                              {t(
                                "UPDATE.PRICING_PAGE.ENHANCED_GAMIFICATION_REWARDS"
                              )}
                            </span>
                            <span className="text-green-700 text-xl">
                              <Image src={checkIcon} alt="Check Icon" />
                            </span>
                          </li>
                          <li className="flex justify-between items-center text-[#696E6A] text-base rtl:flex-row-reverse">
                            <span>
                              {t(
                                "UPDATE.PRICING_PAGE.DOWNLOAD_OFFLINE_VIEWING"
                              )}
                            </span>
                            <span className="text-green-700 text-xl">
                              <Image src={checkIcon} alt="Check Icon" />
                            </span>
                          </li>
                          <li className="flex justify-between items-center text-[#696E6A] text-base rtl:flex-row-reverse">
                            <span>
                              {t(
                                "UPDATE.PRICING_PAGE.DIRECT_MESSAGING_INSTRUCTORS"
                              )}
                            </span>
                            <span className="text-green-700 text-xl">
                              <Image src={checkIcon} alt="Check Icon" />
                            </span>
                          </li>
                          <li className="flex justify-between items-center text-[#696E6A] text-base rtl:flex-row-reverse">
                            <span>
                              {t(
                                "UPDATE.PRICING_PAGE.NEW_COURSES_AUTOMATICALLY"
                              )}
                            </span>
                            <span className="text-green-700 text-xl">
                              <Image src={checkIcon} alt="Check Icon" />
                            </span>
                          </li>
                          <li className="flex justify-between items-center text-[#696E6A] text-base rtl:flex-row-reverse">
                            <span>
                              {t("UPDATE.PRICING_PAGE.CANCEL_ANYTIME")}
                            </span>
                            <span className="text-green-700 text-xl">
                              <Image src={checkIcon} alt="Check Icon" />
                            </span>
                          </li>
                        </ul>

                        <button
                          disabled={loading || subscribing === "prime" || hasActiveSubscription("prime")}
                          onClick={() => handleSubscribe("prime")}
                          className="w-full bg-primary hover:bg-primary/90 ring-offset-background transition-colors text-white font-semibold p-[11px] rounded mt-8 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                          {subscribing === "prime" ? (
                            <div className="flex items-center justify-center">
                              <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                              Subscribing...
                            </div>
                          ) : (
                            getButtonText("prime")
                          )}
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="Annual">
                <div className="flex flex-col md:flex-row rtl:md:flex-row-reverse gap-3">
                  {/* Souq Starter - Free Plan (Annual) */}
                  <div className="flex-1">
                    {loading ? (
                      <SkeletonLoader />
                    ) : (
                      <div className="w-full h-full bg-white rounded-[24px] border p-4 flex flex-col items-center custom-shadow">
                        <div className="text-center mt-2">
                          <div className="text-4xl mb-2">🎁</div>
                          <h2 className="capitalize text-[#0F431F] font-bold text-2xl font-pepi">
                            {getFreePlan()?.name ||
                              t("UPDATE.PRICING_PAGE.SOUQ_STARTER")}
                          </h2>
                          <p className="text-gray-600 text-sm mb-2">
                            {t(
                              "UPDATE.PRICING_PAGE.PERFECT_FOR_FOCUSED_LEARNERS"
                            )}
                          </p>
                          <p className="text-[#111111] text-[28px] font-bold mt-2 mb-7">
                            {formatPrice(
                              getFreePlan()?.amount || 0,
                              getFreePlan()?.duration || 0
                            )}
                          </p>
                        </div>

                        <ul className="w-full space-y-4 flex-1">
                          {/* Features included in free plan */}
                          <li className="flex justify-between items-center text-[#696E6A] text-base rtl:flex-row-reverse">
                            <span>
                              {t("UPDATE.PRICING_PAGE.ACCESS_FREE_COURSES")}
                            </span>
                            <span className="text-green-700 text-xl">
                              <Image src={checkIcon} alt="Check Icon" />
                            </span>
                          </li>
                          <li className="flex justify-between items-center text-[#696E6A] text-base rtl:flex-row-reverse">
                            <span>
                              {t(
                                "UPDATE.PRICING_PAGE.PURCHASE_INDIVIDUAL_COURSES"
                              )}
                            </span>
                            <span className="text-green-700 text-xl">
                              <Image src={checkIcon} alt="Check Icon" />
                            </span>
                          </li>
                          <li className="flex justify-between items-center text-[#696E6A] text-base rtl:flex-row-reverse">
                            <span>
                              {t("UPDATE.PRICING_PAGE.MONEY_BACK_GUARANTEE")}
                            </span>
                            <span className="text-green-700 text-xl">
                              <Image src={checkIcon} alt="Check Icon" />
                            </span>
                          </li>
                          <li className="flex justify-between items-center text-[#696E6A] text-base rtl:flex-row-reverse">
                            <span>
                              {t(
                                "UPDATE.PRICING_PAGE.COURSE_COMPLETION_CERTIFICATES"
                              )}
                            </span>
                            <span className="text-green-700 text-xl">
                              <Image src={checkIcon} alt="Check Icon" />
                            </span>
                          </li>
                          <li className="flex justify-between items-center text-[#696E6A] text-base rtl:flex-row-reverse">
                            <span>
                              {t("UPDATE.PRICING_PAGE.BASIC_COMMUNITY_ACCESS")}
                            </span>
                            <span className="text-green-700 text-xl">
                              <Image src={checkIcon} alt="Check Icon" />
                            </span>
                          </li>
                          <li className="flex justify-between items-center text-[#696E6A] text-base rtl:flex-row-reverse">
                            <span>
                              {t("UPDATE.PRICING_PAGE.STANDARD_EMAIL_SUPPORT")}
                            </span>
                            <span className="text-green-700 text-xl">
                              <Image src={checkIcon} alt="Check Icon" />
                            </span>
                          </li>
                          <li className="flex justify-between items-center text-[#696E6A] text-base rtl:flex-row-reverse">
                            <span>
                              {t("UPDATE.PRICING_PAGE.PODCAST_ACCESS")}
                            </span>
                            <span className="text-green-700 text-xl">
                              <Image src={checkIcon} alt="Check Icon" />
                            </span>
                          </li>
                          <li className="flex justify-between items-center text-[#696E6A] text-base rtl:flex-row-reverse">
                            <span>
                              {t("UPDATE.PRICING_PAGE.BASIC_GAMIFICATION")}
                            </span>
                            <span className="text-green-700 text-xl">
                              <Image src={checkIcon} alt="Check Icon" />
                            </span>
                          </li>
                          <li className="flex justify-between items-center text-[#696E6A] text-base rtl:flex-row-reverse">
                            <span>
                              {t("UPDATE.PRICING_PAGE.LIMITED_LIVE_WORKSHOPS")}
                            </span>
                            <span className="text-green-700 text-xl">
                              <Image src={checkIcon} alt="Check Icon" />
                            </span>
                          </li>
                          {/* Features NOT included in free plan */}
                          <li className="flex justify-between items-center text-[#696E6A] text-base rtl:flex-row-reverse">
                            <span>
                              {t("UPDATE.PRICING_PAGE.UNLIMITED_COURSE_ACCESS")}
                            </span>
                            <span className="text-red-600 text-xl">
                              <Image src={crossIcon} alt="Cross Icon" />
                            </span>
                          </li>
                          <li className="flex justify-between items-center text-[#696E6A] text-base rtl:flex-row-reverse">
                            <span>
                              {t("UPDATE.PRICING_PAGE.PREMIUM_CERTIFICATES")}
                            </span>
                            <span className="text-red-600 text-xl">
                              <Image src={crossIcon} alt="Cross Icon" />
                            </span>
                          </li>
                          <li className="flex justify-between items-center text-[#696E6A] text-base rtl:flex-row-reverse">
                            <span>
                              {t("UPDATE.PRICING_PAGE.AI_LEARNING_PATHS")}
                            </span>
                            <span className="text-red-600 text-xl">
                              <Image src={crossIcon} alt="Cross Icon" />
                            </span>
                          </li>
                          <li className="flex justify-between items-center text-[#696E6A] text-base rtl:flex-row-reverse">
                            <span>
                              {t("UPDATE.PRICING_PAGE.PRIORITY_SUPPORT")}
                            </span>
                            <span className="text-red-600 text-xl">
                              <Image src={crossIcon} alt="Cross Icon" />
                            </span>
                          </li>
                          <li className="flex justify-between items-center text-[#696E6A] text-base rtl:flex-row-reverse">
                            <span>
                              {t("UPDATE.PRICING_PAGE.ADVANCED_COMMUNITY")}
                            </span>
                            <span className="text-red-600 text-xl">
                              <Image src={crossIcon} alt="Cross Icon" />
                            </span>
                          </li>
                          <li className="flex justify-between items-center text-[#696E6A] text-base rtl:flex-row-reverse">
                            <span>
                              {t("UPDATE.PRICING_PAGE.FULL_LIVE_WORKSHOPS")}
                            </span>
                            <span className="text-red-600 text-xl">
                              <Image src={crossIcon} alt="Cross Icon" />
                            </span>
                          </li>
                          <li className="flex justify-between items-center text-[#696E6A] text-base rtl:flex-row-reverse">
                            <span>
                              {t("UPDATE.PRICING_PAGE.ENHANCED_GAMIFICATION")}
                            </span>
                            <span className="text-red-600 text-xl">
                              <Image src={crossIcon} alt="Cross Icon" />
                            </span>
                          </li>
                          <li className="flex justify-between items-center text-[#696E6A] text-base rtl:flex-row-reverse">
                            <span>
                              {t("UPDATE.PRICING_PAGE.OFFLINE_DOWNLOADS")}
                            </span>
                            <span className="text-red-600 text-xl">
                              <Image src={crossIcon} alt="Cross Icon" />
                            </span>
                          </li>
                          <li className="flex justify-between items-center text-[#696E6A] text-base rtl:flex-row-reverse">
                            <span>
                              {t(
                                "UPDATE.PRICING_PAGE.DIRECT_INSTRUCTOR_MESSAGING"
                              )}
                            </span>
                            <span className="text-red-600 text-xl">
                              <Image src={crossIcon} alt="Cross Icon" />
                            </span>
                          </li>
                        </ul>

                        <button
                          onClick={() => handleSubscribe("free")}
                          disabled={loading || subscribing === "free" || hasActiveSubscription("free")}
                          className="w-full bg-green-900 hover:bg-primary/90 ring-offset-background transition-colors text-white font-semibold p-[11px] rounded mt-8 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                          {subscribing === "free" ? (
                            <div className="flex items-center justify-center">
                              <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                              Subscribing...
                            </div>
                          ) : (
                            getButtonText("free")
                          )}
                        </button>
                      </div>
                    )}
                  </div>

                  {/* Souq Prime - Paid Plan (Annual) */}
                  <div className="flex-1">
                    {loading ? (
                      <SkeletonLoader />
                    ) : (
                      <div className="w-full h-full bg-white rounded-[24px] border p-4 flex flex-col items-center custom-shadow">
                        <div className="text-center mt-2">
                          <div className="text-4xl mb-2">⭐</div>
                          <h2 className="capitalize text-[#0F431F] font-bold text-2xl font-pepi">
                            {getPrimePlan()?.name ||
                              t("UPDATE.PRICING_PAGE.SOUQ_PRIME")}
                          </h2>
                          <p className="text-gray-600 text-sm mb-2">
                            {t("UPDATE.PRICING_PAGE.UNLIMITED_LEARNING")}
                          </p>
                          <p className="text-[#111111] text-[28px] font-bold mt-2 mb-7">
                            {formatPrice(getPrimePlan()?.amount || 10, 12)}{" "}
                            {/* Annual pricing */}
                          </p>
                        </div>

                        <ul className="w-full space-y-4 flex-1">
                          {/* All features included in paid plan */}
                          <li className="flex justify-between items-center text-[#696E6A] text-base rtl:flex-row-reverse">
                            <span>
                              {t(
                                "UPDATE.PRICING_PAGE.EVERYTHING_IN_SOUQ_STARTER"
                              )}
                            </span>
                            <span className="text-green-700 text-xl">
                              <Image src={checkIcon} alt="Check Icon" />
                            </span>
                          </li>
                          <li className="flex justify-between items-center text-[#696E6A] text-base rtl:flex-row-reverse">
                            <span>
                              {t(
                                "UPDATE.PRICING_PAGE.UNLIMITED_ACCESS_ALL_COURSES"
                              )}
                            </span>
                            <span className="text-green-700 text-xl">
                              <Image src={checkIcon} alt="Check Icon" />
                            </span>
                          </li>
                          <li className="flex justify-between items-center text-[#696E6A] text-base rtl:flex-row-reverse">
                            <span>
                              {t(
                                "UPDATE.PRICING_PAGE.PREMIUM_VERIFIED_CERTIFICATES"
                              )}
                            </span>
                            <span className="text-green-700 text-xl">
                              <Image src={checkIcon} alt="Check Icon" />
                            </span>
                          </li>
                          <li className="flex justify-between items-center text-[#696E6A] text-base rtl:flex-row-reverse">
                            <span>
                              {t(
                                "UPDATE.PRICING_PAGE.AI_POWERED_LEARNING_PATHS"
                              )}
                            </span>
                            <span className="text-green-700 text-xl">
                              <Image src={checkIcon} alt="Check Icon" />
                            </span>
                          </li>
                          <li className="flex justify-between items-center text-[#696E6A] text-base rtl:flex-row-reverse">
                            <span>
                              {t("UPDATE.PRICING_PAGE.PRIORITY_SUPPORT_24H")}
                            </span>
                            <span className="text-green-700 text-xl">
                              <Image src={checkIcon} alt="Check Icon" />
                            </span>
                          </li>
                          <li className="flex justify-between items-center text-[#696E6A] text-base rtl:flex-row-reverse">
                            <span>
                              {t(
                                "UPDATE.PRICING_PAGE.ADVANCED_COMMUNITY_FEATURES"
                              )}
                            </span>
                            <span className="text-green-700 text-xl">
                              <Image src={checkIcon} alt="Check Icon" />
                            </span>
                          </li>
                          <li className="flex justify-between items-center text-[#696E6A] text-base rtl:flex-row-reverse">
                            <span>
                              {t(
                                "UPDATE.PRICING_PAGE.FULL_LIVE_WORKSHOP_ACCESS"
                              )}
                            </span>
                            <span className="text-green-700 text-xl">
                              <Image src={checkIcon} alt="Check Icon" />
                            </span>
                          </li>
                          <li className="flex justify-between items-center text-[#696E6A] text-base rtl:flex-row-reverse">
                            <span>
                              {t(
                                "UPDATE.PRICING_PAGE.ENHANCED_GAMIFICATION_REWARDS"
                              )}
                            </span>
                            <span className="text-green-700 text-xl">
                              <Image src={checkIcon} alt="Check Icon" />
                            </span>
                          </li>
                          <li className="flex justify-between items-center text-[#696E6A] text-base rtl:flex-row-reverse">
                            <span>
                              {t(
                                "UPDATE.PRICING_PAGE.DOWNLOAD_OFFLINE_VIEWING"
                              )}
                            </span>
                            <span className="text-green-700 text-xl">
                              <Image src={checkIcon} alt="Check Icon" />
                            </span>
                          </li>
                          <li className="flex justify-between items-center text-[#696E6A] text-base rtl:flex-row-reverse">
                            <span>
                              {t(
                                "UPDATE.PRICING_PAGE.DIRECT_MESSAGING_INSTRUCTORS"
                              )}
                            </span>
                            <span className="text-green-700 text-xl">
                              <Image src={checkIcon} alt="Check Icon" />
                            </span>
                          </li>
                          <li className="flex justify-between items-center text-[#696E6A] text-base rtl:flex-row-reverse">
                            <span>
                              {t(
                                "UPDATE.PRICING_PAGE.NEW_COURSES_AUTOMATICALLY"
                              )}
                            </span>
                            <span className="text-green-700 text-xl">
                              <Image src={checkIcon} alt="Check Icon" />
                            </span>
                          </li>
                          <li className="flex justify-between items-center text-[#696E6A] text-base rtl:flex-row-reverse">
                            <span>
                              {t("UPDATE.PRICING_PAGE.CANCEL_ANYTIME")}
                            </span>
                            <span className="text-green-700 text-xl">
                              <Image src={checkIcon} alt="Check Icon" />
                            </span>
                          </li>
                        </ul>

                        <button
                          onClick={() => handleSubscribe("prime")}
                          disabled={loading || subscribing === "prime" || hasActiveSubscription("prime")}
                          className="w-full bg-primary hover:bg-primary/90 ring-offset-background transition-colors text-white font-semibold p-[11px] rounded mt-8 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                          {subscribing === "prime" ? (
                            <div className="flex items-center justify-center">
                              <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                              Subscribing...
                            </div>
                          ) : (
                            getButtonText("prime")
                          )}
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </TabsContent>
            </div>
          </>
        </Tabs>
      </div>
      {/* tabs end */}

      {AddonsCredit && (
        <CreditAddons
          isOpen={AddonsCredit}
          onClose={() => setAddonsCredit(false)}
        />
      )}
    </div>
  );
};

export default chooseplan;
