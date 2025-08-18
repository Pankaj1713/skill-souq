import React, { useState, useEffect } from "react";
import Image from "next/image";
import filledCircleIcon07 from "../../public/filled-circle-icon-07.svg";
import filledCircleIcon08 from "../../public/filled-circle-icon-08.svg";

const STORAGE_KEY = "instructor-step-six";

const StepSix = ({ setStep }: any) => {
  const [formData, setFormData] = useState({
    assessmentDuration: "",
    questions: [
      {
        question: "",
        options: ["", "", "", ""],
        correctAnswer: "",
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

  // Field handlers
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
    newQuestions[qIndex].options[optIndex] = value;
    setFormData({ ...formData, questions: newQuestions });
  };

  const handleCorrectAnswerChange = (index: number, value: string) => {
    const newQuestions = [...formData.questions];
    newQuestions[index].correctAnswer = value;
    setFormData({ ...formData, questions: newQuestions });
  };

  const addNewQuestion = () => {
    setFormData({
      ...formData,
      questions: [
        ...formData.questions,
        { question: "", options: ["", "", "", ""], correctAnswer: "" },
      ],
    });
  };

  const removeQuestion = (qIndex: number) => {
    setFormData((prev) => ({
      ...prev,
      questions: prev.questions.filter((_, i) => i !== qIndex),
    }));
  };

  return (
    <div className="container mx-auto px-4 md:px-6 xl:px-0">
      <div className="grid grid-cols-1 md:grid-cols-[25%_75%]">
        {/* left side bar start */}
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
        {/* left side bar end */}

        {/* right section start */}
        <div>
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
                <label className="text-sm text-[#111111]">
                  Assessment Duration
                </label>
                <input
                  type="text"
                  placeholder="Enter duration"
                  value={formData.assessmentDuration}
                  onChange={handleDurationChange}
                  className="w-full h-[50px] px-5 py-2 text-sm border border-[#D6DCD8] rounded-[5px] focus:outline-none focus:border focus:border-primary text-[#111111]"
                />
              </div>
            </div>
          </section>

          <div className="border-t-2 border-t-[#D6DCD8] mt-14 mb-12"></div>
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
                    <input
                      key={optIndex}
                      type="text"
                      placeholder={`Option ${optIndex + 1}`}
                      value={opt}
                      onChange={(e) =>
                        handleOptionChange(qIndex, optIndex, e.target.value)
                      }
                      className="w-full h-[50px] px-5 py-2 text-sm border border-[#D6DCD8] rounded-[5px] focus:outline-none focus:border focus:border-primary text-[#111111]"
                    />
                  ))}
                </div>

                <h6 className="mt-4 text-[#111111] text-sm font-bold">
                  Correct Answer
                </h6>
                <input
                  type="text"
                  placeholder="Correct Answer"
                  value={q.correctAnswer}
                  onChange={(e) =>
                    handleCorrectAnswerChange(qIndex, e.target.value)
                  }
                  className="w-full h-[50px] px-5 py-2 text-sm border border-[#D6DCD8] rounded-[5px] focus:outline-none focus:border focus:border-primary text-[#111111]"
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
              className="outline-secondary-button"
              onClick={handleBack}
            >
              Back
            </button>
            <button type="submit" className="primary-button">
              Done
            </button>
          </div>
        </div>
        {/* right section end */}
      </div>
    </div>
  );
};

export default StepSix;
