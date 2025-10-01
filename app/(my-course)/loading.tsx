import Image from "next/image";
import React from "react";

const loading = () => {
  return (
    <div className="flex justify-center items-center h-screen">
      <Image src="/loaderSkill.gif" alt="Loading..." width={300} height={300} />
    </div>
  );
};

export default loading;
