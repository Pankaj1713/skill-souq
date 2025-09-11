import React, { useState, useEffect } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import moment from "moment";
import { useForm, Controller, useFieldArray } from "react-hook-form";
import * as yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";

import filledCircleIcon07 from "../../public/filled-circle-icon-07.svg";
import filledCircleIcon08 from "../../public/filled-circle-icon-08.svg";
import filledCircleIcon09 from "../../public/filled-circle-icon-09.svg";
import {
  deleteCoupon,
  getCoupon,
  updateCourseDetails,
} from "@/api/instructor/ApiService";
import { toast } from "sonner";
import AddNewCouponInstructor from "../modal/addNewCouponInstructor";

const STORAGE_KEY = "instructor-step-six";

interface Option {
  text: string;
  isCorrect: boolean;
}

interface Question {
  question: string;
  options: Option[];
  marks: number;
}

type StepSixForm = {
  assessmentDuration: string;
  questions: Question[];
};

const optionSchema = yup.object({
  text: yup.string().trim().required("Option text is required"),
  isCorrect: yup.boolean().required(),
});

const questionSchema = yup.object({
  question: yup.string().trim().required("Question is required"),
  options: yup
    .array()
    .of(optionSchema)
    .min(4, "At least 4 options are required")
    .required("Options are required")
    .test(
      "one-correct",
      "Exactly one option must be marked as correct",
      function (options) {
        const correctCount =
          options?.filter((opt) => opt.isCorrect).length || 0;
        return correctCount === 1;
      }
    ),
  marks: yup
    .number()
    .min(1, "Marks must be at least 1")
    .positive("Marks must be a positive number")
    .required("Marks are required"),
});

const schema: yup.ObjectSchema<StepSixForm> = yup
  .object({
    assessmentDuration: yup
      .string()
      .trim()
      .required("Assessment duration is required")
      .test("is-positive-number", "Assessment duration must be a positive number", (value) => {
        if (!value) return false;
        const num = parseFloat(value);
        return !isNaN(num) && num > 0;
      }),
    questions: yup
      .array()
      .of(questionSchema)
      .min(1, "At least one question is required")
      .required(),
  })
  .required();

const StepSix = ({ setStep }: any) => {
  const router = useRouter();
  const [Coupon, setCoupon] = useState(false);
  const [loading, setLoading] = useState(false);
  const [couponList, setCouponList] = useState([]);
  const [open, setOpen] = useState(false);
  const [couponId, setCouponId] = useState("");
  const [dataLoaded, setDataLoaded] = useState(false);

  const {
    control,
    handleSubmit,
    setValue,
    watch,
    reset,
    formState: { errors },
  } = useForm<StepSixForm>({
    resolver: yupResolver<StepSixForm>(schema),
    defaultValues: {
      assessmentDuration: "",
      questions: [
        {
          question: "",
          options: [
            { text: "", isCorrect: false },
            { text: "", isCorrect: false },
            { text: "", isCorrect: false },
            { text: "", isCorrect: false },
          ],
          marks: 1,
        },
      ],
    },
  });

  const {
    fields: questionFields,
    append: appendQuestion,
    remove: removeQuestion,
  } = useFieldArray({
    control,
    name: "questions",
  });

  // Load saved data on mount
  useEffect(() => {
    const savedData = localStorage.getItem(STORAGE_KEY);
    if (savedData) {
      const parsed = JSON.parse(savedData);
      if (parsed.stepSixData) {
        reset(parsed.stepSixData);
        setDataLoaded(true);
      } else {
        setDataLoaded(true);
      }
    } else {
      setDataLoaded(true);
    }
  }, [reset]);

  // Save data on every change
  useEffect(() => {
    if (dataLoaded) {
      const subscription = watch((value) => {
        const saved = localStorage.getItem(STORAGE_KEY);
        const parsed = saved ? JSON.parse(saved) : {};
        const updated = { ...parsed, stepSixData: value };
        localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      });
      return () => subscription.unsubscribe();
    }
  }, [watch, dataLoaded]);

  const updateStep = (newStep: number) => {
    setStep(newStep);
    const savedData = localStorage.getItem(STORAGE_KEY);
    const parsed = savedData ? JSON.parse(savedData) : {};
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ ...parsed, step: newStep })
    );
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleBack = () => updateStep(5);

  // Handlers
  const handleOptionChange = (
    qIndex: number,
    optIndex: number,
    value: string
  ) => {
    const currentQuestions = watch("questions");
    const newQuestions = [...currentQuestions];
    newQuestions[qIndex].options[optIndex].text = value;
    setValue("questions", newQuestions);
  };

  const handleMarksChange = (qIndex: number, value: number) => {
    const currentQuestions = watch("questions");
    const newQuestions = [...currentQuestions];
    newQuestions[qIndex].marks = value;
    setValue("questions", newQuestions);
  };

  const addNewQuestion = () => {
    const currentQuestions = watch("questions");

    // If no questions exist yet, just add the first one
    if (currentQuestions.length === 0) {
      appendQuestion({
        question: "",
        options: [
          { text: "", isCorrect: false },
          { text: "", isCorrect: false },
          { text: "", isCorrect: false },
          { text: "", isCorrect: false },
        ],
        marks: 1,
      });
      return;
    }

    // Validate last question before adding new
    const lastQuestion = currentQuestions[currentQuestions.length - 1];

    const allOptionsFilled = lastQuestion.options.every(
      (opt) => opt.text.trim() !== ""
    );

    const correctAnswersCount = lastQuestion.options.filter(
      (opt) => opt.isCorrect
    ).length;

    if (!lastQuestion.question.trim()) {
      toast.error("Question text cannot be empty.");
      return;
    }

    if (!allOptionsFilled) {
      toast.error("All options must be filled.");
      return;
    }

    if (correctAnswersCount !== 1) {
      toast.error("Please mark exactly one correct answer.");
      return;
    }

    // If validation passes, add new question
    appendQuestion({
      question: "",
      options: [
        { text: "", isCorrect: false },
        { text: "", isCorrect: false },
        { text: "", isCorrect: false },
        { text: "", isCorrect: false },
      ],
      marks: 1,
    });
  };

  const handleRemoveQuestion = (qIndex: number) => {
    removeQuestion(qIndex);
  };

  function convertSections(sections: any) {
    return sections.map((sec: any, index: any) => ({
      title: sec.sectionTitle || `Week ${index + 1}`,
      description: sec.description,
      syllabus: sec.parts.map((part: any) => {
        return {
          thumbnail: part.thumbnail,
          title: part.title,
          description: part.description,
          videoUrl: part.videoUrl,
          videoId: part.videoId,
        };
      }),
    }));
  }

  const onSubmit = handleSubmit(async (data) => {
    // Step 1
    const stepOneRaw = localStorage.getItem("instructor-step-one");
    const stepOne = stepOneRaw ? JSON.parse(stepOneRaw) : {};

    // Step 3
    const stepThreeRaw = localStorage.getItem("instructor-step-three");
    const stepThree = stepThreeRaw ? JSON.parse(stepThreeRaw).stepThree : {};

    // Step 4
    const stepFourRaw = localStorage.getItem("instructor-step-four");
    const stepFour = stepFourRaw ? JSON.parse(stepFourRaw).stepFourData : {};

    // Step 5
    const stepFiveRaw = localStorage.getItem("instructor-step-five");
    const stepFive = stepFiveRaw ? JSON.parse(stepFiveRaw).stepFiveData : {};

    // Step 6 - validation is now handled by the form

    setLoading(true);
    const payload = {
      title: stepFive?.courseTitle || "",
      description: stepFive?.courseDescription || "",
      objective1: stepThree?.learningObjective1 || "",
      objective2: stepThree?.learningObjective2 || "",
      requiredSkills: stepThree?.requirement || "",
      promotionalVideo: stepFive?.promoVideo || "",
      courseImages: stepFive?.courseImage ? [stepFive.courseImage] : [],
      category: stepOne?.category || "",
      subCategory: stepOne?.subCategory || "",
      currency: stepFive?.currency || "",
      price: stepFive?.price ? Number(stepFive.price) : 0,
      section: convertSections(stepFour?.sections),
      language: stepFive?.language || "",
      level: stepFive?.level || "",
      welcomeMessage: stepFive?.welcomeMessage || "",
      congratsMessage: stepFive?.congratulationsMessage || "",
      weeklyStudy: stepFive?.weeklyStudy || "",
      courseDuration: stepFive?.courseDuration || "",
      coupons: couponList.map((q: any) => q._id) || [],
      assementDuration: data.assessmentDuration || 0,
      assessment: (data.questions || [])
        .filter((q: any) => q.question)
        .map((q: any) => ({
          question: q.question,
          options: q.options || [],
          marks: q.marks || 1,
        })),
    };
    const coureseId = localStorage.getItem("course-id");
    if (coureseId) {
      try {
        const response = await updateCourseDetails({
          ...payload,
          courseId: coureseId,
          status: "pending",
        });
        toast.success("Course created successfully!");
        localStorage.removeItem("instructor-step-six");
        localStorage.removeItem("instructor-step-five");
        localStorage.removeItem("instructor-step-four");
        localStorage.removeItem("instructor-step-three");
        localStorage.removeItem("instructor-step-one");
        localStorage.removeItem("course-id");
        router.push("/instructor/courses");
      } catch (error: any) {
        console.log(error);
        toast.error(error?.response?.data?.message || "Something went wrong");
        setLoading(false);
      }
    }
  });

  const CouponHandler = async () => {
    const coureseId: any = localStorage.getItem("course-id");
    try {
      const response = await getCoupon(coureseId);
      setCouponList(response.data.data);
    } catch (error) {
      console.log(error);
    }
  };

  const onDelete = async (id: string) => {
    try {
      const response = await deleteCoupon(id);
      CouponHandler();
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    CouponHandler();
  }, []);

  return (
    <div className="container mx-auto px-4 md:px-6 xl:px-0 mt-8">
      <div className="grid grid-cols-1 md:grid-cols-[25%_75%]">
        {/* left side bar */}
        <div>
          <div className="hidden md:block sticky top-36">
            <h4 className="text-sm text-[#696E6A] font-semibold">
              Publish Course
            </h4>
            <div className="text-[#DCE3DD] border-l border-l-[#DCE3DD] pl-2 mt-3 space-y-2">
              <button
                className="text-sm text-[#0F431F] block text-left"
                onClick={() =>
                  document
                    .getElementById("coupons")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
              >
                Promotions & Coupons
              </button>
              <button
                className="text-sm text-[#0F431F] font-bold block text-left"
                onClick={() =>
                  document
                    .getElementById("assessment-duration")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
              >
                Assessment Duration
              </button>
              <button
                className="text-sm text-[#0F431F] block text-left"
                onClick={() =>
                  document
                    .getElementById("add-mcqs")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
              >
                Add MCQs
              </button>
            </div>
          </div>
        </div>

        {/* right section */}
        <div>
          <section id="coupons">
            <div className="flex gap-3 items-center mb-3">
              <i>
                <Image src={filledCircleIcon09} alt="Filled Circle Icon" />
              </i>
              <h3 className="text-2xl font-medium text-[#111111] font-pepi">
                Promotions & Coupons
              </h3>
            </div>
            <div>
              <div className="border border-[#D6DCD8] rounded-[21px] overflow-hidden">
                {/* Scroll wrapper */}
                <div className="overflow-x-auto">
                  <table className="w-full min-w-max">
                    <thead>
                      <tr className="bg-[#F4F4F4] text-sm font-medium">
                        <th className="text-sm text-[#696E6A] font-medium text-left pl-5 py-3">
                          Sr. no.
                        </th>
                        <th className="text-sm text-[#696E6A] font-medium text-left">
                          Coupon Code
                        </th>
                        <th className="text-sm text-[#696E6A] font-medium text-left">
                          Description
                        </th>
                        <th className="text-sm text-[#696E6A] font-medium text-left">
                          Type
                        </th>
                        <th className="text-sm text-[#696E6A] font-medium text-left">
                          Value
                        </th>
                        <th className="text-sm text-[#696E6A] font-medium text-left">
                          Expiry
                        </th>
                        <th className="text-sm text-[#696E6A] font-medium text-center">
                          Action
                        </th>
                      </tr>
                    </thead>

                    {couponList.length === 0 && (
                      <tbody>
                        <tr>
                          <td className="pl-5 text-[#111111] text-base">-</td>
                          <td className="py-3 text-[#111111] text-base">-</td>
                          <td className="py-3 text-[#111111] text-base">-</td>
                          <td className="py-3 text-[#111111] text-base">-</td>
                          <td className="py-3 text-[#111111] text-base">-</td>
                          <td className="py-3 text-[#111111] text-base">-</td>
                          {/* <td className="text-center">-</td> */}
                        </tr>
                      </tbody>
                    )}

                    <tbody>
                      {couponList.length > 0 &&
                        couponList.map((coupon: any, index) => (
                          <tr key={coupon._id}>
                            <td className="py-3 text-[#111111] text-center">
                              {index + 1}
                            </td>
                            <td className="py-3 text-[#111111] text-base">
                              {coupon.code}
                            </td>
                            <td className="py-3 text-[#111111] text-base">
                              {coupon.description}
                            </td>
                            <td className="py-3 text-[#111111] text-base">
                              {coupon.type}
                            </td>
                            <td className="py-3 text-[#111111] text-base">
                              {coupon.value}
                            </td>
                            <td className="py-3 text-[#111111] text-base">
                              {moment(coupon.expiry).format("DD/MM/YYYY")}
                            </td>
                            <td className="text-center relative">
                              <span
                                onClick={() => {
                                  setOpen(!open);
                                  setCouponId(coupon._id);
                                }}
                                className="w-[23px] h-[23px] rounded-full inline-flex justify-center items-center bg-[#0F431F] cursor-pointer transition-colors duration-300 hover:bg-[#275535]"
                              >
                                <span>
                                  <span className="w-[3px] h-[3px] rounded-full bg-white block"></span>
                                  <span className="w-[3px] h-[3px] rounded-full bg-white block my-[1px]"></span>
                                  <span className="w-[3px] h-[3px] rounded-full bg-white block"></span>
                                </span>
                              </span>

                              {open && couponId === coupon._id && (
                                <div className="absolute right-20 mt-[-28px] w-20 bg-white border border-gray-200 rounded-lg shadow-lg z-50">
                                  <button
                                    onClick={() => {
                                      // setOpen(false);
                                      onDelete(coupon._id);
                                    }}
                                    className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-gray-100"
                                  >
                                    Delete
                                  </button>
                                </div>
                              )}
                            </td>
                          </tr>
                        ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="text-center mt-5">
                <button
                  type="submit"
                  className="outline-secondary-button w-full md:w-auto"
                  onClick={() => setCoupon(true)}
                >
                  Add New Coupon
                </button>
              </div>
            </div>
          </section>

          <div className="border-t-2 border-t-[#D6DCD8] mt-14 mb-12"></div>

          {/* Assessment Duration */}
          <section id="assessment-duration">
            <div>
              <div className="flex gap-3 items-center mb-3">
                <i>
                  <Image src={filledCircleIcon07} alt="Filled Circle Icon" />
                </i>
                <h3 className="text-2xl font-medium text-[#111111] font-pepi">
                  Course Assessment (Optional)
                </h3>
              </div>
              <p className="text-sm text-[#111111] leading-[1.4]">
                You have to upload at least 10 MCQs for your students.
              </p>
              <div className="mt-2">
                <label className="block text-sm text-secondary mb-1">
                  Assessment Duration
                </label>
                <div className="relative">
                  <Controller
                    name="assessmentDuration"
                    control={control}
                    render={({ field }) => (
                      <input
                        type="number"
                        min="0"
                        step="1"
                        placeholder="Enter duration"
                        className="w-full h-[50px] px-5 py-2 text-sm border border-[#D6DCD8] rounded-[5px] focus:outline-none focus:border focus:border-primary text-[#111111]"
                        {...field}
                      />
                    )}
                  />
                  <div className="pointer-events-none absolute inset-y-0 right-8 flex items-center px-4 text-gray-700">
                    Minutes
                  </div>
                </div>
                {errors.assessmentDuration && (
                  <p className="text-xs text-red-600 mt-1">
                    {errors.assessmentDuration.message}
                  </p>
                )}
              </div>
            </div>
          </section>

          <div className="border-t-2 border-t-[#D6DCD8] mt-14 mb-12"></div>

          {/* Add MCQs */}
          <section id="add-mcqs">
            <div className="flex gap-3 items-center mb-3">
              <i>
                <Image src={filledCircleIcon08} alt="Filled Circle Icon" />
              </i>
              <h3 className="text-2xl font-medium text-[#111111] font-pepi">
                Add MCQs
              </h3>
            </div>

            {!dataLoaded ? (
              <div className="text-center py-8">
                <p>Loading form data...</p>
              </div>
            ) : (
              watch("questions")?.map((q, qIndex) => (
                <div
                  key={qIndex}
                  className="relative mt-6 border p-4 rounded-lg"
                >
                  {/* Remove Question Icon */}
                  <button
                    onClick={() => handleRemoveQuestion(qIndex)}
                    className="absolute top-0 right-0 translate-x-1/2 -translate-y-1/2 
             bg-white rounded-full shadow w-8 h-8 flex items-center justify-center 
             text-gray-500 hover:text-red-500"
                    title="Remove Question"
                  >
                    ✖
                  </button>

                  <label className="text-lg text-[#111111] font-bold">
                    Question {qIndex + 1}
                  </label>
                  <Controller
                    name={`questions.${qIndex}.question`}
                    control={control}
                    render={({ field }) => (
                      <textarea
                        placeholder="Enter Question here..."
                        className="w-full h-[110px] px-5 py-2 text-sm border border-[#D6DCD8] rounded-[5px] focus:outline-none focus:border focus:border-primary text-[#111111]"
                        {...field}
                      />
                    )}
                  />
                  {errors.questions?.[qIndex]?.question && (
                    <p className="text-xs text-red-600 mt-1">
                      {errors.questions[qIndex]?.question?.message}
                    </p>
                  )}

                  <h6 className="mt-4 text-[#111111] text-sm font-bold">
                    Options
                  </h6>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-2">
                    {q.options.map((opt, optIndex) => (
                      <div
                        key={optIndex}
                        className="flex items-center space-x-2 p-2 rounded"
                      >
                        <Controller
                          name={`questions.${qIndex}.options.${optIndex}.text`}
                          control={control}
                          render={({ field }) => (
                            <input
                              type="text"
                              placeholder={`Option ${optIndex + 1}`}
                              className="flex-1 h-[50px] px-3 text-sm border border-[#D6DCD8] rounded focus:outline-none focus:border focus:border-primary text-[#111111]"
                              {...field}
                            />
                          )}
                        />

                        <label className="flex items-center text-sm cursor-pointer select-none">
                          <Controller
                            name={`questions.${qIndex}.options.${optIndex}.isCorrect`}
                            control={control}
                            render={({ field }) => (
                              <>
                                <input
                                  type="radio"
                                  name={`correct-option-${qIndex}`} // group per question
                                  checked={field.value}
                                  onChange={() => {
                                    // Update the specific field value
                                    field.onChange(true);
                                    // Also update all options to ensure only one is correct
                                    const currentQuestions = watch("questions");
                                    const updatedQuestions = [
                                      ...currentQuestions,
                                    ];
                                    updatedQuestions[qIndex].options =
                                      updatedQuestions[qIndex].options.map(
                                        (o, i) => ({
                                          ...o,
                                          isCorrect: i === optIndex,
                                        })
                                      );
                                    setValue("questions", updatedQuestions, {
                                      shouldDirty: true,
                                      shouldValidate: true,
                                    });
                                  }}
                                  className="hidden peer"
                                />
                                <span
                                  className="w-6 h-6 mr-2 flex items-center justify-center border-2 border-gray-400 rounded 
          peer-checked:bg-primary peer-checked:border-primary"
                                >
                                  <svg
                                    className="w-4 h-4 text-white"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="3"
                                    viewBox="0 0 24 24"
                                  >
                                    <path
                                      strokeLinecap="round"
                                      strokeLinejoin="round"
                                      d="M5 13l4 4L19 7"
                                    />
                                  </svg>
                                </span>
                                Correct
                              </>
                            )}
                          />
                        </label>
                      </div>
                    ))}
                  </div>
                  {errors.questions?.[qIndex]?.options && (
                    <p className="text-xs text-red-600 mt-1">
                      {errors.questions[qIndex]?.options?.message}
                    </p>
                  )}

                  <h6 className="mt-4 text-[#111111] text-sm font-bold">
                    Marks
                  </h6>
                  <Controller
                    name={`questions.${qIndex}.marks`}
                    control={control}
                    render={({ field }) => (
                      <input
                        type="number"
                        min="1"
                        step="1"
                        className="w-24 h-[40px] px-3 text-sm border border-[#D6DCD8] rounded focus:outline-none focus:border focus:border-primary text-[#111111]"
                        {...field}
                      />
                    )}
                  />
                  {errors.questions?.[qIndex]?.marks && (
                    <p className="text-xs text-red-600 mt-1">
                      {errors.questions[qIndex]?.marks?.message}
                    </p>
                  )}
                </div>
              ))
            )}

            <div className="mt-8 text-center">
              <button
                type="button"
                className="outline-secondary-button"
                onClick={addNewQuestion}
              >
                Add New Question
              </button>
            </div>
          </section>

          <div className="flex justify-center mt-14 gap-3 mb-8">
            <button
              type="button"
              className="outline-secondary-button flex-1 md:flex-none"
              onClick={handleBack}
            >
              Back
            </button>
            <button
              type="submit"
              className="primary-button flex-1 md:flex-none"
              onClick={onSubmit}
            >
              {loading ? "Loading..." : "Done"}
            </button>
          </div>
        </div>
      </div>
      {Coupon && (
        <AddNewCouponInstructor
          isOpen={Coupon}
          onClose={() => setCoupon(false)}
          CouponHandler={CouponHandler}
        />
      )}
    </div>
  );
};

export default StepSix;
