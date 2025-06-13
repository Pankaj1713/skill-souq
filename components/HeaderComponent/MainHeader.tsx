import React from "react";

import { useRouter } from "next/navigation";

const MainHeader = ({ title }: { title: string }) => {
  const route = useRouter();
  return (
    <div className="w-full h-[243px] bg-primary rounded-2xl cursor-pointer" onClick={() => route.push("/")}>
      <h1 className="flex justify-center items-center text-white text-4xl font-bold h-full">
        {title}
      </h1>
    </div>
  );
};

export default MainHeader;
