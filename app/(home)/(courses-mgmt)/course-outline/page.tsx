"use client";
import React, { useState } from "react";

import Image from 'next/image';
import videoImg from "../../../../public/nl_img.png"

function MyComponent() {
  <><Image src={videoImg} alt="Check Icon" /></>
}

const page = () => {
  const [isVisible, setIsVisible] = useState(false);
  return (
    <div>
      <h4 className="text-2xl text-[#111111] font-medium font-pepi mb-5">Course Outline</h4>

      <div className="border border-[#0F431F] rounded-[12px] p-5">
        <div>
          <div className="flex justify-between">
            <div>
              <h5 className="text-lg text-[#111111] font-semibold">Chapter 1</h5>
            </div>
            <div>
              <button className="text-base text-[#0F431F] font-semibold duration-300 transition-colors hover:text-[#275535] hover:underline" onClick={() => setIsVisible(!isVisible)}>{isVisible ? "Cancel" : "Edit"}</button>
            </div>
          </div>

        </div>

        {isVisible && (
          <div className="mt-3">
            <div>
              <label className="block text-sm text-secondary mb-1">Course Title</label>
              <div>
                <input
                  type="text"
                  placeholder="Course Title"
                  className="w-full h-[50px] px-5 py-2 pr-16 text-sm border border-[#D6DCD8] rounded-[5px] transition-colors duration-300 focus:outline-none  focus:border focus:border-primary text-[#111111]"
                />
              </div>
            </div>
            <div className="mt-2">
              <label className="block text-sm text-secondary mb-1">Caption</label>
              <div>
                <textarea className="w-full min-h-[190px] px-5 py-2 pr-16 text-sm border border-[#D6DCD8] rounded-[5px] transition-colors duration-300 focus:outline-none  focus:border focus:border-primary text-[#696E6A]"></textarea>
              </div>
            </div>
            <div className="mt-2">
              <button className="primary-button w-full">Save</button>
            </div>
          </div>
        )}
      </div>

      <div className="border border-[#0F431F] rounded-[12px] p-5 mt-[10px]">
        <div className="flex justify-between">
          <div>
            <h5 className="text-lg text-[#111111] font-semibold">Chapter 2</h5>
          </div>
          <div>
            <a className="text-base text-[#0F431F] font-semibold duration-300 transition-colors hover:text-[#275535] hover:underline" href="javascript://">Edit</a>
          </div>
        </div>
        <p className="text-[#696E6A] text-base mt-2">Pellentesque habitant morbi tristique </p>

        <div className="mt-3">
          <Image className="w-full h-auto rounded-[24px]" src={videoImg} alt="Video Img" />
        </div>
        <div className="mt-3">
          <p className="text-[#696E6A] text-base">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce auctor lacus est, at convallis eros placerat sit amet. Integer dignissim leo id efficitur dignissim. Suspendisse at quam suscipit, auctor ante quis, pellentesque justo. Pellentesque quis metus porttitor, vulputate lorem sit amet, varius erat. Vestibulum pulvinar sit amet augue sit amet lobortis. Morbi a felis imperdiet mauris porta efficitur a at purus. Vestibulum vel odio ultrices, volutpat turpis vel, dapibus dui. Cras vitae mi vestibulum, maximus risus sit amet, varius neque. Morbi ullamcorper a erat ut rutrum. Etiam sit amet purus nec tortor tempus lacinia. Mauris nec mi maximus, consectetur dui vitae, tincidunt lacus.</p>
          <p className="text-[#696E6A] text-base mt-5">Nunc dapibus lorem leo, ac fermentum erat interdum quis. Pellentesque habitant morbi tristique senectus et netus et malesuada fames ac turpis egestas. Nulla ut tellus lobortis, pharetra dolor sit amet, facilisis nulla. Morbi et elit non augue luctus scelerisque in non ipsum. Suspendisse posuere imperdiet eros eget tincidunt. Maecenas at dolor et arcu ultrices tempus. Fusce vitae mi nec massa molestie finibus in at risus. Praesent at euismod purus, sit amet dapibus tellus. Proin eget augue eros. Aenean eget est sapien. Ut sagittis elit sit amet egestas congue. Duis auctor sapien commodo finibus cursus. Nam pharetra, tortor eget scelerisque dignissim, neque lacus sollicitudin enim, a laoreet lorem arcu lobortis justo. Duis efficitur, lorem non placerat lacinia, justo purus lobortis dui, vel fermentum purus sem ac mi.</p>
          <p className="text-[#696E6A] text-base mt-5">Nunc dapibus lorem leo, ac fermentum erat interdum quis. Pellentesque habitant morbi tristique senectus et netus et malesuada fames ac turpis egestas. Nulla ut tellus lobortis, pharetra dolor sit amet, facilisis nulla. Morbi et elit non augue luctus scelerisque in non ipsum. Suspendisse posuere imperdiet eros eget tincidunt. Maecenas at dolor et arcu ultrices tempus. Fusce vitae mi nec massa molestie finibus in at risus. Praesent at euismod purus, sit amet dapibus tellus. Proin eget augue eros. Aenean eget est sapien. Ut sagittis elit sit amet egestas congue. Duis auctor sapien commodo finibus cursus. Nam pharetra, tortor eget scelerisque dignissim, neque lacus sollicitudin enim, a laoreet lorem arcu lobortis justo. Duis efficitur, lorem non placerat lacinia, justo purus lobortis dui, vel fermentum purus sem ac mi.</p>
        </div>

      </div>

      <div className="border border-[#0F431F] rounded-[12px] p-5 mt-[10px]">
        <div className="flex justify-between">
          <div>
            <h5 className="text-lg text-[#111111] font-semibold">Chapter 3</h5>
          </div>
          <div>
            <a className="text-base text-[#0F431F] font-semibold duration-300 transition-colors hover:text-[#275535] hover:underline" href="javascript://">Edit</a>
          </div>
        </div>
        <p className="text-[#696E6A] text-base mt-2">Pellentesque habitant morbi tristique </p>

        <div className="mt-3">
          <Image className="w-full h-auto rounded-[24px]" src={videoImg} alt="Video Img" />
        </div>
        <div className="mt-3">
          <p className="text-[#696E6A] text-base">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce auctor lacus est, at convallis eros placerat sit amet. Integer dignissim leo id efficitur dignissim. Suspendisse at quam suscipit, auctor ante quis, pellentesque justo. Pellentesque quis metus porttitor, vulputate lorem sit amet, varius erat. Vestibulum pulvinar sit amet augue sit amet lobortis. Morbi a felis imperdiet mauris porta efficitur a at purus. Vestibulum vel odio ultrices, volutpat turpis vel, dapibus dui. Cras vitae mi vestibulum, maximus risus sit amet, varius neque. Morbi ullamcorper a erat ut rutrum. Etiam sit amet purus nec tortor tempus lacinia. Mauris nec mi maximus, consectetur dui vitae, tincidunt lacus.</p>
          <p className="text-[#696E6A] text-base mt-5">Nunc dapibus lorem leo, ac fermentum erat interdum quis. Pellentesque habitant morbi tristique senectus et netus et malesuada fames ac turpis egestas. Nulla ut tellus lobortis, pharetra dolor sit amet, facilisis nulla. Morbi et elit non augue luctus scelerisque in non ipsum. Suspendisse posuere imperdiet eros eget tincidunt. Maecenas at dolor et arcu ultrices tempus. Fusce vitae mi nec massa molestie finibus in at risus. Praesent at euismod purus, sit amet dapibus tellus. Proin eget augue eros. Aenean eget est sapien. Ut sagittis elit sit amet egestas congue. Duis auctor sapien commodo finibus cursus. Nam pharetra, tortor eget scelerisque dignissim, neque lacus sollicitudin enim, a laoreet lorem arcu lobortis justo. Duis efficitur, lorem non placerat lacinia, justo purus lobortis dui, vel fermentum purus sem ac mi.</p>
          <p className="text-[#696E6A] text-base mt-5">Nunc dapibus lorem leo, ac fermentum erat interdum quis. Pellentesque habitant morbi tristique senectus et netus et malesuada fames ac turpis egestas. Nulla ut tellus lobortis, pharetra dolor sit amet, facilisis nulla. Morbi et elit non augue luctus scelerisque in non ipsum. Suspendisse posuere imperdiet eros eget tincidunt. Maecenas at dolor et arcu ultrices tempus. Fusce vitae mi nec massa molestie finibus in at risus. Praesent at euismod purus, sit amet dapibus tellus. Proin eget augue eros. Aenean eget est sapien. Ut sagittis elit sit amet egestas congue. Duis auctor sapien commodo finibus cursus. Nam pharetra, tortor eget scelerisque dignissim, neque lacus sollicitudin enim, a laoreet lorem arcu lobortis justo. Duis efficitur, lorem non placerat lacinia, justo purus lobortis dui, vel fermentum purus sem ac mi.</p>
        </div>

      </div>

    </div>
  )
}

export default page