import Image from "next/image";
import React from "react";

import EducatorImage from "../../app/assets/images/Educator.svg";

const Educator = () => {
  return (
    <div>
      <section className="py-12">
        <h2 className="text-2xl font-semibold text-secondary mb-3">Educator</h2>
        <div className="flex flex-col md:flex-row items-start gap-6">
          <Image
            src={EducatorImage}
            alt="Light"
            width={200}
            height={200}
            className="object-contain"
          />
          <div className="flex-1">
            <p className="text-sm font-semibold text-secondary">
              Daniel Bourke,{" "}
              <span className="font-normal">Founder of zerotomastery.io</span>
            </p>
            <p className="text-sm text-black mt-2">
              I’ve worked on machine learning and data problems across a wide
              range of industries including healthcare, eCommerce, finance,
              retail and more.
              <br />
              Two of my favourite projects include building a machine learning
              model to extract information from doctors notes for one of
              Australia’s leading medical research facilities, as well as
              building a natural language model to assess insurance claims for
              one of Australia’s largest insurance groups.
            </p>
            <div className="border-b border-[#e5e5e5] mt-4"></div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4 text-sm text-paragraph">
              <div>
                Company
                <br />
                <strong>Microsoft</strong>
              </div>
              <div>
                No of Courses
                <br />
                <strong>54</strong>
              </div>
              <div>
                No of Learners
                <br />
                <strong>8,729</strong>
              </div>
              <div>
                Reviewed By
                <br />
                <strong>2,548</strong>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Educator;
