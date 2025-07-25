import React from 'react'
import Image from 'next/image';
import deleteIcon from "../../../public/delete-icon.svg"
function MyComponent() {
  <><Image src={deleteIcon} alt="Check Icon" /></>
}
const page = () => {
  return (

    <div className="px-6 lg:px-12 my-20 lg:my-24 lg:w-[650px] mx-auto">
      <div className='flex space-x-3 mb-4'>
        <div className='flex-1'><h4 className="text-[24px] font-medium mb-4">Notification</h4></div>
        <div> <button className="text-base font-medium text-[#0F431F] underline">Clear all</button></div>
      </div>

      <div className='flex space-x-3 mb-3'>
        <div className='flex-1'><h4 className="text-lg font-bold mb-4">Unread Notifications</h4></div>
        <div> <button className="text-base font-medium text-[#0F431F] underline">Mark all as read</button></div>
      </div>
      
      <div className="space-y-4">
        <div className="flex border rounded-[12px] p-[20px] items-center gap-3">
          <div className="flex-1 space-y-2">
            <h6 className="text-base text-[#111111] font-semibold">Lorem ipsum dolor sit amet.</h6>
            <p className="text-sm text-[#696E6A] font-semibold">Duis ultrices porta tortor tristique tristique.</p>
            <span className="text-[12px] text-[#696E6A] block">10:00 AM</span>
          </div>
          <div>
            <button> <Image src={deleteIcon} alt="Delete Icon" /></button>
          </div>
        </div>
        <div className="flex border rounded-[12px] p-[20px] items-center gap-3">
          <div className="flex-1 space-y-2">
            <h6 className="text-base text-[#111111] font-semibold">Lorem ipsum dolor sit amet.</h6>
            <p className="text-sm text-[#696E6A] font-semibold">Duis ultrices porta tortor tristique tristique.</p>
            <span className="text-[12px] text-[#696E6A] block">10:00 AM</span>
          </div>
          <div>
            <button> <Image src={deleteIcon} alt="Delete Icon" /></button>
          </div>
        </div>
        <div className="flex border rounded-[12px] p-[20px] items-center gap-3">
          <div className="flex-1 space-y-2">
            <h6 className="text-base text-[#111111] font-semibold">Lorem ipsum dolor sit amet.</h6>
            <p className="text-sm text-[#696E6A] font-semibold">Duis ultrices porta tortor tristique tristique.</p>
            <span className="text-[12px] text-[#696E6A] block">10:00 AM</span>
          </div>
          <div>
            <button> <Image src={deleteIcon} alt="Delete Icon" /></button>
          </div>
        </div>
      </div>

      <div className='flex space-x-3 mb-3 mt-6'>
        <div className='flex-1'><h4 className="text-lg font-bold mb-4">Previous Notifications</h4></div>

      </div>
      <div className="space-y-4">
        <div className="flex border rounded-[12px] p-[20px] items-center gap-3">
          <div className="flex-1 space-y-2">
            <h6 className="text-base text-[#111111] font-semibold">Lorem ipsum dolor sit amet.</h6>
            <p className="text-sm text-[#696E6A] font-semibold">Duis ultrices porta tortor tristique tristique.</p>
            <span className="text-[12px] text-[#696E6A] block">10:00 AM</span>
          </div>
          <div>
            <button> <Image src={deleteIcon} alt="Delete Icon" /></button>
          </div>
        </div>
        <div className="flex border rounded-[12px] p-[20px] items-center gap-3">
          <div className="flex-1 space-y-2">
            <h6 className="text-base text-[#111111] font-semibold">Lorem ipsum dolor sit amet.</h6>
            <p className="text-sm text-[#696E6A] font-semibold">Duis ultrices porta tortor tristique tristique.</p>
            <span className="text-[12px] text-[#696E6A] block">10:00 AM</span>
          </div>
          <div>
            <button> <Image src={deleteIcon} alt="Delete Icon" /></button>
          </div>
        </div>
        <div className="flex border rounded-[12px] p-[20px] items-center gap-3">
          <div className="flex-1 space-y-2">
            <h6 className="text-base text-[#111111] font-semibold">Lorem ipsum dolor sit amet.</h6>
            <p className="text-sm text-[#696E6A] font-semibold">Duis ultrices porta tortor tristique tristique.</p>
            <span className="text-[12px] text-[#696E6A] block">10:00 AM</span>
          </div>
          <div>
            <button> <Image src={deleteIcon} alt="Delete Icon" /></button>
          </div>
        </div>
      </div>


    </div>


  )
}

export default page