"use client";

import React from 'react';
import { useAppSelector } from '@/store/store';
import { UserProfile } from '@/types/common.types';
import useTranslation from "@/hooks/useTranslation";


interface WalletModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const WalletModal: React.FC<WalletModalProps> = ({ isOpen, onClose }) => {
    const { t } = useTranslation();

  const { profile } = useAppSelector((state) => state.profile);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white dark:bg-gray-800 rounded-lg p-6 max-w-md w-full mx-4 relative">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        <div className="text-center">
          <div className="mb-6">
            <div className="w-16 h-16 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-green-600 dark:text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
              </svg>
            </div>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">{t('UPDATE.MODAL_WALLET_MODAL.AVAILABLE_COINS')}</h2>
            <p className="text-gray-600 dark:text-gray-400">{t('UPDATE.MODAL_WALLET_MODAL.YOUR_CURRENT_WALLET_BALANCE')}</p>
          </div>

          {profile ? (
            <div className="space-y-4">
              <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4">
                <div className="flex items-center justify-between">
                  <span className="text-gray-600 dark:text-gray-400">{t('UPDATE.MODAL_WALLET_MODAL.WALLET_BALANCE')}</span>
                  <span className="text-2xl font-bold text-green-600 dark:text-green-400">
                    {profile.wallet || 0}
                  </span>
                </div>
              </div>

              <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4">
                <div className="flex items-center justify-between">
                  <span className="text-gray-600 dark:text-gray-400">{t('UPDATE.MODAL_WALLET_MODAL.EARNED_COINS')}</span>
                  <span className="text-2xl font-bold text-blue-600 dark:text-blue-400">
                    {profile.earnedCoins || 0}
                  </span>
                </div>
              </div>

              <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4">
                <div className="flex items-center justify-between">
                  <span className="text-gray-600 dark:text-gray-400">{t('UPDATE.MODAL_WALLET_MODAL.TOTAL_BALANCE')}</span>
                  <span className="text-2xl font-bold text-purple-600 dark:text-purple-400">
                    {profile.balance || 0}
                  </span>
                </div>
              </div>

              <div className="pt-4 border-t border-gray-200 dark:border-gray-600">
                <p className="text-sm text-gray-500 dark:text-gray-400 text-center">
                  {t('UPDATE.MODAL_WALLET_MODAL.USE_YOUR_COINS_TO_PURCHASE')}
                </p>
              </div>
            </div>
          ) : (
            <div className="text-center py-8">
              <p className="text-gray-500 dark:text-gray-400">{t('UPDATE.MODAL_WALLET_MODAL.LOADING_PROFILE_DATA')}</p>
            </div>
          )}

          <div className="mt-6 flex gap-3">
            <button
              onClick={onClose}
              className="flex-1 bg-gray-200 dark:bg-gray-600 text-gray-800 dark:text-white py-2 px-4 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-500 transition-colors"
            >
              {t('UPDATE.MODAL_WALLET_MODAL.CLOSE')}
            </button>
            <button
              onClick={() => {
                // Navigate to rewards page or wallet page
                window.location.href = '/profile/rewards';
              }}
              className="flex-1 bg-green-600 text-white py-2 px-4 rounded-lg hover:bg-green-700 transition-colors"
            >
              {t('UPDATE.MODAL_WALLET_MODAL.VIEW_REWARDS')}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WalletModal;
