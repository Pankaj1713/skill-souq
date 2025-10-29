"use client";

import React, { useState, useRef, useEffect } from "react";
import { Reward } from "@/types/common.types";
import { ScratchReward } from "@/app/assets/svg";

interface ScratchRewardModalProps {
  isOpen: boolean;
  onClose: () => void;
  reward: Reward | null;
  onClaim: (rewardId: string) => Promise<void>;
  isClaiming: boolean;
}

const ScratchRewardModal: React.FC<ScratchRewardModalProps> = ({
  isOpen,
  onClose,
  reward,
  onClaim,
  isClaiming,
}) => {
  const [isScratched, setIsScratched] = useState(false);
  const [scratchProgress, setScratchProgress] = useState(0);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const isDrawingRef = useRef(false);

  useEffect(() => {
    if (isOpen && reward && !reward.claimed) {
      setIsScratched(false);
      setScratchProgress(0);
    } else if (isOpen && reward && reward.claimed) {
      setIsScratched(true);
      setScratchProgress(100);
    }
  }, [isOpen, reward]);

  useEffect(() => {
    if (isOpen && canvasRef.current && reward && !reward.claimed) {
      // Add a small delay to ensure the canvas is properly mounted
      setTimeout(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        // Set canvas size
        canvas.width = canvas.offsetWidth;
        canvas.height = canvas.offsetHeight;

        // Clear the canvas first
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        // Create solid primary color scratch surface
        ctx.fillStyle = "var(--primary)";
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        // Add darker primary pattern for scratch texture
        ctx.fillStyle = "var(--primary-dark)";
        for (let i = 0; i < 100; i++) {
          const x = Math.random() * canvas.width;
          const y = Math.random() * canvas.height;
          const size = Math.random() * 2 + 1;
          ctx.fillRect(x, y, size, size);
        }

        // Add smaller dots for texture
        ctx.fillStyle = "var(--primary-darker)";
        for (let i = 0; i < 200; i++) {
          const x = Math.random() * canvas.width;
          const y = Math.random() * canvas.height;
          ctx.fillRect(x, y, 1, 1);
        }

        // Ensure the canvas is fully opaque
        ctx.globalAlpha = 1.0;
      }, 100);
    }
  }, [isOpen, reward]);

  const handleMouseDown = (e: React.MouseEvent) => {
    if (isScratched) return;
    isDrawingRef.current = true;
    scratch(e);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDrawingRef.current || isScratched) return;
    scratch(e);
  };

  const handleMouseUp = () => {
    isDrawingRef.current = false;
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    if (isScratched) return;
    isDrawingRef.current = true;
    e.preventDefault();
    const touch = e.touches[0];
    const mouseEvent = new MouseEvent("mousedown", {
      clientX: touch.clientX,
      clientY: touch.clientY,
    });
    scratch(mouseEvent as any);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!isDrawingRef.current || isScratched) return;
    e.preventDefault();
    const touch = e.touches[0];
    const mouseEvent = new MouseEvent("mousemove", {
      clientX: touch.clientX,
      clientY: touch.clientY,
    });
    scratch(mouseEvent as any);
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    isDrawingRef.current = false;
  };

  const scratch = (e: React.MouseEvent) => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Set composite operation to erase
    ctx.globalCompositeOperation = "destination-out";
    ctx.globalAlpha = 1.0;

    // Clear the scratched area with a larger brush
    ctx.beginPath();
    ctx.arc(x, y, 30, 0, Math.PI * 2);
    ctx.fill();

    // Reset composite operation for progress calculation
    ctx.globalCompositeOperation = "source-over";

    // Calculate scratch progress
    const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
    const pixels = imageData.data;
    let transparentPixels = 0;
    let totalPixels = 0;

    for (let i = 3; i < pixels.length; i += 4) {
      totalPixels++;
      if (pixels[i] < 50) transparentPixels++; // Lower threshold for better detection
    }

    const progress =
      totalPixels > 0 ? (transparentPixels / totalPixels) * 100 : 0;
    setScratchProgress(progress);

    // If 5% or more is scratched, reveal the reward and auto-claim
    if (progress >= 5 && !isScratched) {
      setIsScratched(true);
      // Clear the entire canvas to show the reward
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      // Automatically claim the reward after scratching
      handleClaim();
    }
  };

  const handleClaim = async () => {
    if (reward && !reward.claimed) {
      await onClaim(reward._id);
    }
  };

  if (!isOpen || !reward) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl max-w-lg w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-gray-800">
              Scratch to Reveal
            </h2>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600 text-2xl font-bold w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-100 transition-colors"
            >
              ×
            </button>
          </div>
        </div>

        {/* Scratch Area */}
        <div className="p-6">
          {reward.claimed || isScratched ? (
            <div className=""></div>
          ) : (
            <div className="relative bg-white rounded-xl overflow-hidden shadow-lg">
              {/* Scratch Surface - Square primary color section */}
              <div className="relative w-full aspect-square bg-primary/20">
                {/* Scratch Pattern Overlay */}
                <div className="absolute inset-0 bg-primary/40 opacity-80">
                  <div
                    className="absolute inset-0 bg-repeat opacity-60"
                    style={{
                      backgroundImage: `url("data:image/svg+xml,%3Csvg width='8' height='8' viewBox='0 0 8 8' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23000000' fill-opacity='0.1'%3E%3Crect width='2' height='2' x='0' y='0'/%3E%3Crect width='2' height='2' x='4' y='0'/%3E%3Crect width='2' height='2' x='2' y='2'/%3E%3Crect width='2' height='2' x='6' y='2'/%3E%3Crect width='2' height='2' x='0' y='4'/%3E%3Crect width='2' height='2' x='4' y='4'/%3E%3Crect width='2' height='2' x='2' y='6'/%3E%3Crect width='2' height='2' x='6' y='6'/%3E%3C/g%3E%3C/svg%3E")`,
                    }}
                  />
                </div>

                {/* Scratch Instructions */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-primary text-sm font-medium">
                    Scratch to Reveal
                  </div>
                </div>

                {/* Scratch Canvas */}
                <canvas
                  ref={canvasRef}
                  className="absolute inset-0 cursor-crosshair w-full h-full"
                  style={{
                    backgroundColor: "var(--primary)",
                    opacity: 1,
                    zIndex: 10,
                  }}
                  onMouseDown={handleMouseDown}
                  onMouseMove={handleMouseMove}
                  onMouseUp={handleMouseUp}
                  onMouseLeave={handleMouseUp}
                  onTouchStart={handleTouchStart}
                  onTouchMove={handleTouchMove}
                  onTouchEnd={handleTouchEnd}
                />
              </div>
            </div>
          )}

          {/* Instructions */}
          {/* {!isScratched && (
            <div className="mt-4 text-center">
              <p className="text-sm text-gray-600">
                {t('UPDATE.PROFILE_REWARDS_PAGE.SCRATCH_INSTRUCTIONS')}
              </p>
              <div className="mt-2 bg-gray-100 rounded-lg p-2">
                <div className="text-xs text-gray-500">
                  {t('UPDATE.PROFILE_REWARDS_PAGE.SCRATCH_PROGRESS')}: {Math.round(scratchProgress)}%
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2 mt-1">
                  <div
                    className="bg-yellow-500 h-2 rounded-full transition-all duration-300"
                    style={{ width: `${Math.min(scratchProgress, 100)}%` }}
                  />
                </div>
              </div>
            </div>
          )} */}

          {/* Revealed Content */}
          {(reward.claimed || isScratched) && (
            <div className="mt-6 space-y-4">
              {/* Astronaut Illustration */}
              <div className="flex justify-center mb-6">
                <div className="relative w-40 h-40 bg-gradient-to-br from-blue-100 to-purple-100 rounded-full flex items-center justify-center">
                  {ScratchReward}
                </div>
              </div>

              {/* Congratulations Message */}
              <div className="text-center space-y-4">
                <h4 className="text-3xl font-bold text-primary">
                  Congratulations!
                </h4>
                <h3 className="text-3xl font-bold text-[#111111]">
                  You've Won +{reward.coins} Skillcoins!
                </h3>
                <p className="text-[#696E6A] px-4">
                  You've successfully scratched and unlocked{" "}
                  {reward.type === "course_complete"
                    ? "Course Complete"
                    : reward.type === "referral"
                    ? "Referral Bonus"
                    : reward.type === "achievement"
                    ? "Achievement"
                    : "Special"}{" "}
                  reward! <br /> Enjoy your reward and keep learning – more
                  surprises await you.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ScratchRewardModal;
