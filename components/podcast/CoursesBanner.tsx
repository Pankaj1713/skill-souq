import Image from "next/image";
import React from "react";

const PodcastBanner = () => {
  return (
     <section className="bg-[#FAF9F7] dark:bg-gray-900 pt-16 md:pt-20 md:pb-0">
           <div className="container mx-auto px-4 md:px-6 xl:px-0">
           <div className="flex items-center justify-between gap-10">
             {/* Left Text */}
             <div className="max-w-[500px]">
               <h2 className="capitalize text-sm md:text-3xl lg:text-4xl font-medium mb-2">
                Listen. Learn. Repeat.
               </h2>
               <p className="text-xs md:text-lg">
            Choose from a variety of available courses and get the best
            professional experience and learn new things everyday
          </p>
             </div>
           {/* right Text */}
             <div className="pt-6 lg:pt-0">
            
               <Image
                 src="/coursesImages/c-img01.png"
                 alt="Students"
                 width={376}
                 height={308}
                 className="hidden md:block"
                 priority
               />
     
               <Image
                 src="/coursesImages/c-img02.png"
                 alt="Students"
                 width={320}
                 height={308}
                 className="block md:hidden"
                 priority
               />
      
             </div>
           </div>
           </div>
         </section>
  );
};

export default PodcastBanner;
