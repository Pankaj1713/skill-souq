import React, { useState } from "react";

export default function CourseDetail({ data }: any) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="pt-12">
      {/* Course Details */}
      <section>
        <h2 className="capitalize text-2xl font-semibold text-secondary mb-3">
          Course Details
        </h2>

        <div
          className={`mt-3 text-[#696E6A] text-base space-y-4 ${
            expanded ? "" : "line-clamp-4"
          }`}
          dangerouslySetInnerHTML={{ __html: data?.description }}
        />

        <button
          onClick={() => setExpanded(!expanded)}
          className="text-primary font-semibold mt-3 text-sm"
        >
          {expanded ? "Show Less" : "Show More"}
        </button>
      </section>
    </div>
  );
}
