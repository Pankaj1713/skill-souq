import React, { useState, useEffect } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";

import filledCircleIcon07 from "../../public/filled-circle-icon-07.svg";
import filledCircleIcon08 from "../../public/filled-circle-icon-08.svg";
import { createCourses } from "@/api/instructor/ApiService";
import { toast } from "sonner";

const STORAGE_KEY = "instructor-step-six";

const StepSix = ({ setStep }: any) => {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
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
  });

  // Load saved data on mount
  useEffect(() => {
    const savedData = localStorage.getItem(STORAGE_KEY);
    if (savedData) {
      const parsed = JSON.parse(savedData);
      if (parsed.stepSixData) {
        setFormData(parsed.stepSixData);
      }
    }
  }, []);

  // Save data on every change
  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    const parsed = saved ? JSON.parse(saved) : {};
    const updated = { ...parsed, stepSixData: formData };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  }, [formData]);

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
  const handleDurationChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, assessmentDuration: e.target.value });
  };

  const handleQuestionChange = (index: number, value: string) => {
    const newQuestions = [...formData.questions];
    newQuestions[index].question = value;
    setFormData({ ...formData, questions: newQuestions });
  };

  const handleOptionChange = (
    qIndex: number,
    optIndex: number,
    value: string
  ) => {
    const newQuestions = [...formData.questions];
    newQuestions[qIndex].options[optIndex].text = value;
    setFormData({ ...formData, questions: newQuestions });
  };

  const handleMarksChange = (qIndex: number, value: number) => {
    const newQuestions = [...formData.questions];
    newQuestions[qIndex].marks = value;
    setFormData({ ...formData, questions: newQuestions });
  };

  const addNewQuestion = () => {
    // If no questions exist yet, just add the first one
    if (formData.questions.length === 0) {
      setFormData({
        ...formData,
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
      });
      return;
    }

    // Validate last question before adding new
    const lastQuestion = formData.questions[formData.questions.length - 1];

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
    setFormData({
      ...formData,
      questions: [
        ...formData.questions,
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
    });
  };

  const removeQuestion = (qIndex: number) => {
    setFormData((prev) => ({
      ...prev,
      questions: prev.questions.filter((_, i) => i !== qIndex),
    }));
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

  const handleSubmit = async () => {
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

    // Step 6
    const stepSixRaw = localStorage.getItem("instructor-step-six");
    const stepSix = stepSixRaw ? JSON.parse(stepSixRaw).stepSixData : {};

    if (!stepSix.assessmentDuration) {
      toast.error("Assessment duration cannot be empty.");
      return;
    }

    const lastQuestion = formData.questions[formData.questions.length - 1];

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

    setLoading(true)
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
      coupons: stepFive?.coupons.map((q: any) => q._id) || [], // if added later
      assementDuration: stepSix?.assessmentDuration || 0,
      assessment: (stepSix?.questions || [])
        .filter((q: any) => q.question) // remove empty questions
        .map((q: any) => ({
          question: q.question,
          options: q.options || [],
          marks: q.marks || 1,
        })),
    };

    try {
      const response = await createCourses(payload);
      toast.success("Course created successfully!");
      localStorage.removeItem("instructor-step-six");
      localStorage.removeItem("instructor-step-five");
      localStorage.removeItem("instructor-step-four");
      localStorage.removeItem("instructor-step-three");
      localStorage.removeItem("instructor-step-one");
      router.push("/instructor/courses");
    } catch (error: any) {
      console.log(error);
      toast.error(error?.response?.data?.message || "Something went wrong");
      setLoading(false);
    }
  };

  return (
    <div className="container mx-auto px-4 md:px-6 xl:px-0">
      <div className="grid grid-cols-1 md:grid-cols-[25%_75%]">
        {/* left side bar */}
        <div className="hidden md:block">
          <h4 className="text-sm text-[#696E6A] font-semibold">
            Publish Course
          </h4>
          <div className="text-[#DCE3DD] border-l border-l-[#DCE3DD] pl-2 mt-3 space-y-2">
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
              className="text-sm text-[#696E6A] block text-left"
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

        {/* right section */}
        <div>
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
                  <input
                    type="number"
                    placeholder="Enter duration"
                    value={formData.assessmentDuration}
                    onChange={handleDurationChange}
                    className="w-full h-[50px] px-5 py-2 text-sm border border-[#D6DCD8] rounded-[5px] focus:outline-none focus:border focus:border-primary text-[#111111]"
                  />
                  <div className="pointer-events-none absolute inset-y-0 right-8 flex items-center px-4 text-gray-700">
                    Minutes
                  </div>
                </div>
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

            {formData.questions.map((q, qIndex) => (
              <div key={qIndex} className="relative mt-6 border p-4 rounded-lg">
                {/* Remove Question Icon */}
                <button
                  onClick={() => removeQuestion(qIndex)}
                  className="absolute top-0 right-0 translate-x-1/2 -translate-y-1/2 
             bg-white rounded-full shadow w-8 h-8 flex items-center justify-center 
             text-gray-500 hover:text-red-500"
                  title="Remove Part"
                >
                  ✖
                </button>

                <label className="text-lg text-[#111111] font-bold">
                  Question {qIndex + 1}
                </label>
                <textarea
                  placeholder="Enter Question here..."
                  value={q.question}
                  onChange={(e) => handleQuestionChange(qIndex, e.target.value)}
                  className="w-full h-[110px] px-5 py-2 text-sm border border-[#D6DCD8] rounded-[5px] focus:outline-none focus:border focus:border-primary text-[#111111]"
                />

                <h6 className="mt-4 text-[#111111] text-sm font-bold">
                  Options
                </h6>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-2">
                  {q.options.map((opt, optIndex) => (
                    <div
                      key={optIndex}
                      className="flex items-center space-x-2 p-2 rounded"
                    >
                      <input
                        type="text"
                        placeholder={`Option ${optIndex + 1}`}
                        value={opt.text ?? ""}
                        onChange={(e) =>
                          handleOptionChange(qIndex, optIndex, e.target.value)
                        }
                        className="flex-1 h-[50px] px-3 text-sm border border-[#D6DCD8] rounded focus:outline-none focus:border focus:border-primary text-[#111111]"
                      />

                      <label className="flex items-center text-sm cursor-pointer select-none">
                        <input
                          type="radio"
                          name={`correct-option-${qIndex}`} // unique per question
                          checked={opt.isCorrect}
                          onChange={() => {
                            const newQuestions = [...formData.questions];
                            newQuestions[qIndex].options = newQuestions[
                              qIndex
                            ].options.map((o, i) => ({
                              ...o,
                              isCorrect: i === optIndex, // only this option is correct
                            }));
                            setFormData({
                              ...formData,
                              questions: newQuestions,
                            });
                          }}
                          className="hidden peer"
                        />
                        <span
                          className="w-6 h-6 mr-2 flex items-center justify-center border-2 border-gray-400 rounded 
          peer-checked:bg-primary peer-checked:border-primary"
                        >
                          {/* Checkmark */}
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
                      </label>
                    </div>
                  ))}
                </div>

                <h6 className="mt-4 text-[#111111] text-sm font-bold">Marks</h6>
                <input
                  type="number"
                  min={1}
                  value={q.marks}
                  onChange={(e) =>
                    handleMarksChange(qIndex, Number(e.target.value))
                  }
                  className="w-24 h-[40px] px-3 text-sm border border-[#D6DCD8] rounded focus:outline-none focus:border focus:border-primary text-[#111111]"
                />
              </div>
            ))}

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
              onClick={handleSubmit}
            >
              {loading ? "Loading..." : "Done"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StepSix;
