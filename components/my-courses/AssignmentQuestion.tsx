"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import useTranslation from "@/hooks/useTranslation";

import { submitAssessment } from "@/api/user/ApiService";
import backArrow from "../../public/back-arrow-dark-icon.svg";

type Option = {
  text: string;
  isCorrect: boolean;
  _id: string;
};

type Question = {
  _id: string;
  question: string;
  options: Option[];
  marks: number;
};

type Answer = { questionIndex: number; selectedOption: string };

const getTimerKey = (courseId: string) => `assessment:${courseId}:timer`;
const getAnswersKey = (courseId: string) => `assessment:${courseId}:answers`;

function formatHHMMSS(ms: number) {
  const total = Math.max(0, Math.floor(ms / 1000));
  const h = Math.floor(total / 3600);
  const m = Math.floor((total % 3600) / 60);
  const s = total % 60;
  const pad = (n: number) => String(n).padStart(2, "0");
  return h > 0 ? `${pad(h)}:${pad(m)}:${pad(s)}` : `${pad(m)}:${pad(s)}`;
}

const AssignmentQuestion = ({
  data,
  courseId,
}: {
  data: any;
  courseId: string;
}) => {
  const { t } = useTranslation();

  const router = useRouter();
  const durationMinutes = Number(data?.assementDuration || 0); // minutes
  const durationMs = useMemo(
    () => durationMinutes * 60 * 1000,
    [durationMinutes]
  );

  const [answers, setAnswers] = useState<Answer[]>([]);
  const [remainingMs, setRemainingMs] = useState<number>(durationMs);
  const [submitting, setSubmitting] = useState(false);

  const autoSubmittedRef = useRef(false);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  // Load persisted answers on mount
  useEffect(() => {
    try {
      const saved = localStorage.getItem(getAnswersKey(courseId));
      if (saved) {
        const parsed: Answer[] = JSON.parse(saved);
        if (Array.isArray(parsed)) setAnswers(parsed);
      }
    } catch {}
  }, [courseId]);

  // Persist answers whenever they change
  useEffect(() => {
    try {
      localStorage.setItem(getAnswersKey(courseId), JSON.stringify(answers));
    } catch {}
  }, [courseId, answers]);

  // Initialize or restore timer
  useEffect(() => {
    if (!durationMs || durationMs <= 0) return;

    const key = getTimerKey(courseId);
    let timerData: { startedAt: number; endAt: number } | null = null;

    try {
      const raw = localStorage.getItem(key);
      if (raw) timerData = JSON.parse(raw);
    } catch {}

    const now = Date.now();

    if (!timerData || !timerData.endAt || !timerData.startedAt) {
      timerData = { startedAt: now, endAt: now + durationMs };
      try {
        localStorage.setItem(key, JSON.stringify(timerData));
      } catch {}
    }

    const tick = () => {
      const left = (timerData!.endAt ?? now) - Date.now();
      setRemainingMs(left);
      if (left <= 0) {
        if (!autoSubmittedRef.current) {
          autoSubmittedRef.current = true;
          handleSubmit(true); // auto
        }
      }
    };

    // initial compute and start interval
    tick();
    intervalRef.current = setInterval(tick, 1000);

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [courseId, durationMs]);

  // Select an option
  const handleSelect = (qIndex: number, optionText: string) => {
    setAnswers((prev) => {
      const idx = prev.findIndex((a) => a.questionIndex === qIndex);
      if (idx >= 0) {
        const next = prev.slice();
        next[idx] = { questionIndex: qIndex, selectedOption: optionText };
        return next;
      } else {
        return [...prev, { questionIndex: qIndex, selectedOption: optionText }];
      }
    });
  };

  // Submit (manual or auto)
  const handleSubmit = async (auto = false) => {
    if (submitting) return;
    setSubmitting(true);

    const payload = { courseId, answers };

    try {
      const res = await submitAssessment(payload);

      // Clear persistence after successful submit
      try {
        localStorage.removeItem(getTimerKey(courseId));
        localStorage.removeItem(getAnswersKey(courseId));
      } catch {}

      if (auto) {
        toast.success(t('UPDATE.MY_COURSES_ASSIGNMENT_QUESTION.TIMES_UP'));
      } else {
        toast.success(t('UPDATE.MY_COURSES_ASSIGNMENT_QUESTION.ASSESSMENT_SUBMITTED_SUCCESSFULLY'));
      }
      if (res?.data?.data?.isCompleted) {
        router.push(`/congratulations`);
      } else {
        router.push(`/my-course/${courseId}`);
      }
    } catch (error: any) {
      // If auto-submit failed, keep data so the user can retry
      if (auto) {
        toast.error(t('UPDATE.MY_COURSES_ASSIGNMENT_QUESTION.AUTO_SUBMIT_FAILED'));
        autoSubmittedRef.current = false; // allow manual try
      } else {
        toast.error(error?.message || t('UPDATE.MY_COURSES_ASSIGNMENT_QUESTION.FAILED_TO_SUBMIT_ASSESSMENT'));
      }
      setSubmitting(false);
    }
  };

  const timeLabel = formatHHMMSS(remainingMs);

  return (
    <div className="relative min-h-screen">
      {/* Top header */}
      <div className="border-b border-b-[#D6DCD8] pb-6 pt-24 mb-6 bg-white/70 backdrop-blur supports-[backdrop-filter]:bg-white/60 sticky top-0 z-30">
        <div className="container mx-auto px-4 md:px-6 xl:px-0">
          <div className="flex flex-col sm:flex-row gap-5 justify-between items-center">
            <div className="flex gap-4 sm:gap-10 items-center">
              <Link href={`/my-course/${courseId}`}>
                <Image src={backArrow} alt="Back" />
              </Link>
              <div>
                <h3 className="text-[24px] text-[#111111] font-medium font-pepi">
                  {data?.title}
                </h3>
                <p className="text-sm text-[#696E6A]">
                  {t('UPDATE.MY_COURSES_ASSIGNMENT_QUESTION.GRADED_ASSIGNMENT')} {data?.assementDuration} {t('UPDATE.MY_COURSES_ASSIGNMENT_QUESTION.MINS')}
                </p>
              </div>
            </div>

            {/* Countdown pill */}
            {durationMs > 0 && (
              <div
                className={`rounded-full px-4 py-2 text-sm font-semibold ${
                  remainingMs <= 60_000
                    ? "bg-red-100 text-red-700"
                    : "bg-[#0F431F]/10 text-[#0F431F]"
                }`}
                title="Remaining time"
              >
                ⏳ {timeLabel}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Questions */}
      <div className="container mx-auto px-4 md:px-6 xl:px-0">
        <div className="flex flex-col gap-4">
          {data?.assessment?.map((q: Question, qIndex: number) => (
            <div
              key={q._id}
              className="border border-[#D6DCD8] rounded-[12px] pt-8 px-8 pb-5"
            >
              <div className="flex mb-6">
                <div className="flex-1">
                  <h4 className="text-lg font-semibold text-[#111111]">
                    {q.question}
                  </h4>
                </div>
                <div>
                  <span className="text-sm font-semibold text-white bg-[#0F431F] py-[4px] px-[12px] rounded-[4px]">
                    {q.marks} point{q.marks > 1 ? "s" : ""}
                  </span>
                </div>
              </div>

              <div>
                {q.options.map((opt) => {
                  const checked =
                    answers.find((a) => a.questionIndex === qIndex)
                      ?.selectedOption === opt.text;
                  return (
                    <label
                      key={opt._id}
                      className="custom-radio-2 block mb-2 cursor-pointer"
                    >
                      <input
                        type="radio"
                        name={`q-${qIndex}`}
                        value={opt.text}
                        checked={checked}
                        onChange={() => handleSelect(qIndex, opt.text)}
                      />
                      <span className="checkmark"></span>
                      <span className="ml-2">{opt.text}</span>
                    </label>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom submit bar */}
      <div className="border-t border-t-[#D6DCD8] pt-6 pb-10 mt-6 bg-white/70 backdrop-blur supports-[backdrop-filter]:bg-white/60 sticky bottom-0 z-30">
        <div className="container mx-auto px-4 md:px-6 xl:px-0">
          <button
            className="primary-button w-full disabled:opacity-60 disabled:cursor-not-allowed"
            onClick={() => handleSubmit(false)}
            disabled={submitting || remainingMs <= 0}
          >
            {submitting ? t('UPDATE.MY_COURSES_ASSIGNMENT_QUESTION.SUBMITTING') : t('UPDATE.MY_COURSES_ASSIGNMENT_QUESTION.SUBMIT')}
          </button>
        </div>
      </div>
    </div>
  );
};

export default AssignmentQuestion;
