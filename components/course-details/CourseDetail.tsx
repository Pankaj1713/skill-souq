import React, { useState } from "react";
import useTranslation from "@/hooks/useTranslation";

export default function CourseDetail({ data }: any) {
  const [expanded, setExpanded] = useState(false);  
    const { t } = useTranslation();


  return (
    <div className="pt-12">
      {/* Course Details */}
      <section>
        <h2 className="capitalize text-2xl font-semibold text-secondary mb-3">
          {t('UPDATE.COURSE_DETAILS_PAGE.COURSE_DETAILS')}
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
          {expanded ? t('UPDATE.COURSE_DETAILS_PAGE.SHOW_LESS') : t('UPDATE.COURSE_DETAILS_PAGE.SHOW_MORE')}
        </button>
      </section>
    </div>
  );
}
