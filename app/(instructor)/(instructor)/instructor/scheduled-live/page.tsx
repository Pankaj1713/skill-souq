"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";

import deleteIcon from "../../../../../public/delete-white-icon.svg";
import liveIcon from "../../../../../public/live-icon.svg";
import {
  getSchedules,
  deleteLive,
} from "../../../../../api/instructor/ApiService";
import GoLive from "@/components/modal/GoLive";
import ScheduleLive from "@/components/modal/ScheduleLive";
import { toast } from "sonner";

interface ScheduleData {
  _id: string;
  channelName: string;
  createdAt: string;
  description: string;
  expire: boolean;
  instructorId: string;
  isLive: boolean;
  isScheduled: boolean;
  notifiedBeforeStart: boolean;
  startTime: string;
  updatedAt: string;
  users: any[];
  __v: number;
}

const page = () => {
  const [schedules, setSchedules] = useState<ScheduleData[]>([]);
  const [loading, setLoading] = useState(true);
  const [ModGoLive, setModGoLive] = useState(false);
  const [AddonsCredit, setAddonsCredit] = useState(false);
  const [selectedChannelName, setSelectedChannelName] = useState<string>("");
  const [deleteConfirm, setDeleteConfirm] = useState<{
    show: boolean;
    scheduleId: string;
    channelName: string;
  }>({
    show: false,
    scheduleId: "",
    channelName: "",
  });

  const fetchSchedules = async () => {
    try {
      const response = await getSchedules();
      setSchedules(response.data.data || []);
    } catch (error) {
      console.error("Error fetching schedules:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSchedules();
  }, []);

  const formatDateTime = (dateTimeString: string) => {
    const date = new Date(dateTimeString);
    return date.toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    });
  };

  const handleDeleteSchedule = async () => {
    try {
      await deleteLive(deleteConfirm.scheduleId);
      toast.success("Scheduled live session deleted successfully!");
      setDeleteConfirm({ show: false, scheduleId: "", channelName: "" });
      // Refresh the schedules list
      fetchSchedules();
    } catch (error: any) {
      console.error("Error deleting schedule:", error);
      toast.error(
        error.response?.data?.message || "Failed to delete scheduled session"
      );
    }
  };

  const showDeleteConfirm = (scheduleId: string, channelName: string) => {
    setDeleteConfirm({
      show: true,
      scheduleId,
      channelName,
    });
  };

  if (loading) {
    return (
      <div className="container mx-auto px-4 md:px-6 xl:px-0 my-24 min-h-[60vh] flex justify-center items-center">
        <div className="text-lg">Loading schedules...</div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 md:px-6 xl:px-0 my-24 min-h-[60vh]">
      <div className="flex mb-5">
        <div className="flex-1">
          <h3 className="text-4xl text-[#111111] font-medium font-pepi">
            Scheduled Live
          </h3>
        </div>
        <div>
          <button
            className="secondary-button"
            onClick={() => setModGoLive(true)}
          >
            Go Live
          </button>
        </div>
      </div>

      {/* table start */}
      <div>
        <div className="bg-white rounded-3xl overflow-x-auto border border-[#D6DCD8]">
          <table className="w-full border-collapse text-sm">
            <thead>
              <tr>
                <th className="bg-[#F4F4F4] text-sm text-[#696E6A] font-medium p-4 text-start whitespace-nowrap">
                  Sr. no.
                </th>
                <th className="bg-[#F4F4F4] text-sm text-[#696E6A] font-medium p-4 text-start whitespace-nowrap">
                  Title
                </th>
                <th className="bg-[#F4F4F4] text-sm text-[#696E6A] font-medium p-4 text-start whitespace-nowrap">
                  Date & Time
                </th>
                <th className="bg-[#F4F4F4] text-sm text-[#696E6A] font-medium p-4 text-start whitespace-nowrap">
                  Description
                </th>
                <th className="bg-[#F4F4F4] text-sm text-[#696E6A] font-medium pe-4 text-start whitespace-nowrap">
                  Action
                </th>
              </tr>
            </thead>
            <tbody>
              {schedules.length === 0 ? (
                <tr>
                  <td
                    colSpan={5}
                    className="p-8 text-center text-[#696E6A] text-[16px]"
                  >
                    No scheduled live sessions found
                  </td>
                </tr>
              ) : (
                schedules.map((schedule, index) => (
                  <tr
                    key={schedule._id}
                    className={`hover:bg-gray-100 ${
                      index % 2 === 1 ? "bg-[#ECF0ED]" : ""
                    }`}
                  >
                    <td className="p-4 text-[#111111] text-[16px] font-semibold whitespace-nowrap">
                      {index + 1}
                    </td>
                    <td className="p-4 text-[#111111] text-[16px] font-semibold whitespace-nowrap">
                      {schedule.channelName}
                    </td>
                    <td className="p-4 text-[#111111] text-[16px] font-semibold whitespace-nowrap">
                      {formatDateTime(schedule.startTime)}
                    </td>
                    <td className="p-4 text-[#111111] text-[16px] font-semibold whitespace-nowrap">
                      {schedule.description}
                    </td>
                    <td>
                      <div className="flex gap-2">
                        {/* Go Live Button */}
                        <button
                          className="w-[24px] h-[24px] rounded-full bg-[#0F431F] inline-flex justify-center items-center duration-300 transition-colors hover:bg-[#0a2e14] text-white p-[4px]"
                          onClick={() => {
                            setSelectedChannelName(schedule.channelName);
                            setModGoLive(true);
                          }}
                          title="Go Live"
                        >
                          <svg
                            width="25"
                            height="19"
                            viewBox="0 0 25 19"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                          >
                            <path
                              d="M14.5835 9.49984C14.5835 10.6457 13.646 11.5832 12.5002 11.5832C11.3543 11.5832 10.4168 10.6457 10.4168 9.49984C10.4168 8.354 11.3543 7.4165 12.5002 7.4165C13.646 7.4165 14.5835 8.354 14.5835 9.49984ZM9.55225 4.34359C8.93766 3.729 7.94808 3.729 7.34391 4.34359C4.50016 7.18734 4.50016 11.8123 7.34391 14.6561C7.646 14.9582 8.05225 15.1144 8.44808 15.1144C8.84391 15.1144 9.25016 14.9582 9.55225 14.6561C10.1668 14.0415 10.1668 13.0519 9.55225 12.4478C7.92725 10.8228 7.92725 8.17692 9.55225 6.55192C10.1668 5.93734 10.1668 4.94775 9.55225 4.34359ZM17.6564 4.34359C17.0418 3.729 16.0522 3.729 15.4481 4.34359C14.8439 4.95817 14.8335 5.94775 15.4481 6.55192C16.2397 7.34359 16.6668 8.38525 16.6668 9.49984C16.6668 10.6144 16.2293 11.6561 15.4481 12.4478C14.8335 13.0623 14.8335 14.0519 15.4481 14.6561C15.7502 14.9582 16.1564 15.1144 16.5522 15.1144C16.9481 15.1144 17.3543 14.9582 17.6564 14.6561C19.0314 13.2811 19.7918 11.4478 19.7918 9.49984C19.7918 7.55192 19.0314 5.71859 17.6564 4.34359ZM5.87516 2.87484C6.48975 2.26025 6.48975 1.27067 5.87516 0.666504C5.26058 0.0519206 4.271 0.0519206 3.66683 0.666504C-1.20817 5.53109 -1.20817 13.4686 3.65641 18.3436C3.9585 18.6457 4.36475 18.8019 4.76058 18.8019C5.15641 18.8019 5.56266 18.6457 5.86475 18.3436C6.47933 17.729 6.47933 16.7394 5.86475 16.1353C2.2085 12.479 2.2085 6.53109 5.86475 2.87484H5.87516ZM21.3439 0.666504C20.7293 0.0519206 19.7397 0.0519206 19.1356 0.666504C18.521 1.28109 18.521 2.27067 19.1356 2.87484C22.7918 6.53109 22.7918 12.479 19.1356 16.1353C18.521 16.7498 18.521 17.7394 19.1356 18.3436C19.4377 18.6457 19.8439 18.8019 20.2397 18.8019C20.6356 18.8019 21.0418 18.6457 21.3439 18.3436C26.2189 13.4686 26.2189 5.5415 21.3439 0.666504Z"
                              fill="white"
                            />
                          </svg>
                        </button>

                        {/* Delete Button */}
                        <button
                          className="w-[24px] h-[24px] rounded-full bg-[#FF4242] inline-flex justify-center items-center duration-300 transition-colors hover:bg-[#e91212]"
                          onClick={() =>
                            showDeleteConfirm(
                              schedule._id,
                              schedule.channelName
                            )
                          }
                          title="Delete Schedule"
                        >
                          <Image
                            src={deleteIcon}
                            alt="Delete Icon"
                            width={12}
                            height={12}
                          />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
      {AddonsCredit && (
        <ScheduleLive
          isOpen={AddonsCredit}
          onClose={() => setAddonsCredit(false)}
          onScheduleSuccess={fetchSchedules}
        />
      )}
      {ModGoLive && (
        <GoLive
          isOpen={ModGoLive}
          onClose={() => setModGoLive(false)}
          setAddonsCredit={setAddonsCredit}
          customChannelName={selectedChannelName}
        />
      )}

      {/* Delete Confirmation Dialog */}
      {deleteConfirm.show && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-70">
          <div className="bg-white rounded-2xl shadow-lg w-[90%] max-w-[400px] p-6 space-y-4">
            <h3 className="text-xl font-semibold text-[#1E242C] text-center">
              Delete Scheduled Live Session
            </h3>
            <p className="text-[#696E6A] text-center">
              Are you sure you want to delete the scheduled live session for{" "}
              <strong>"{deleteConfirm.channelName}"</strong>? This action cannot
              be undone.
            </p>
            <div className="flex gap-3 pt-4">
              <button
                className="flex-1 bg-gray-500 hover:bg-gray-600 transition-colors text-sm text-white font-bold p-3 rounded"
                onClick={() =>
                  setDeleteConfirm({
                    show: false,
                    scheduleId: "",
                    channelName: "",
                  })
                }
              >
                Cancel
              </button>
              <button
                className="flex-1 bg-[#FF4242] hover:bg-[#e91212] transition-colors text-sm text-white font-bold p-3 rounded"
                onClick={handleDeleteSchedule}
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default page;
