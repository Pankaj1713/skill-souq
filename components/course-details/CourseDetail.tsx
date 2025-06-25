import React, { useState } from "react";


export default function CourseDetail() {

  return (
    <>
      <div className="pt-12">
        {/* Course Details */}
        <section className="">
          <h2 className="text-2xl font-semibold text-secondary mb-3">
            Course Details
          </h2>
          <p className="text-sm text-black mb-2">
            Interested in the field of Machine Learning? Then this course is for
            you!
          </p>
          <p className="text-sm text-black mb-2">
            This course has been designed by a Data Scientist and a Machine
            Learning expert so that we can share our knowledge and help you
            learn complex theory, algorithms, and coding libraries in a simple
            way. Over 1 Million students world-wide trust this course.
          </p>
          <p className="text-sm text-black mb-2">
            We will walk you step-by-step into the World of Machine Learning.
            With every tutorial, you will develop new skills and improve your
            understanding of this challenging yet lucrative sub-field of Data
            Science.
          </p>
          <p className="text-sm text-black">
            This course can be completed by either doing either the Python
            tutorials, or R tutorials, or both - Python & R. Pick the
            programming language that you need for your career. This course is
            fun and exciting, and at the same time, we dive deep into Machine
            Learning
          </p>
          <button className="text-primary font-semibold mt-3 text-sm">
            Show More
          </button>
        </section>
      </div>
    </>
  );
}
