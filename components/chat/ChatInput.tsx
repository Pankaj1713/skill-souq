"use client";
import React, { useState } from "react";
import { toast } from "sonner";
import useTranslation from "@/hooks/useTranslation";

import socketServices from "@/lib/services/SocketServices";
import { useAppSelector } from "@/store/store";
import LoadingImage from "./../../app/assets/images/loading-image.webp";
import { addFileToS3Bucket } from "@/lib/Aws";

const maxInputHeight = 100;

function ChatInput({ userId }: any) {
  const { t } = useTranslation();

  const [inputMessage, setInputMessage] = useState("");
  const [imageUploading, setImageUploading] = useState(false);
  const [loading, setLoading] = useState(false);
  const [uploadingModal, setUploadingModal] = useState(false);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [fileType, setFileType] = useState<string>("");
  const [url, setUrl] = useState<string>("");

  const selectedConversation = useAppSelector(
    (state) => state.chatHandler.selectedConversationDetails
  );

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const validTypes = ["image/png", "image/jpeg", "image/jpg"];
    if (!validTypes.includes(file.type)) {
      toast.error("Invalid file type", {
        description: "Only PNG, JPG, and JPEG are allowed.",
      });
      return;
    }

    if (file.size > 10 * 1024 * 1024) {
      toast.error("File too large", {
        description: "File must be less than 10MB.",
      });
      return;
    }

    setImageFile(file);
    setImageUploading(true);
    setUrl("");
    setFileType("image");
    try {
      const response = await addFileToS3Bucket(file, "job");
      setUrl(response.imageUrl);
      setImageUploading(false);
    } catch (err) {
      toast.error("Upload failed", { description: "Could not upload file." });
      console.error(err);
    } finally {
      setImageUploading(false);
    }
  };

  async function sendMessage(e: any) {
    e.preventDefault();

    if (fileType === "image") {
      socketServices.emit("send_group_message", {
        connection_id: selectedConversation?.conversationId,
        send_by: userId,
        type: "image",
        message: url,
      });
      setFileType("");
      setInputMessage("");
      setUrl("");
      setImageFile(null);
      setImageUploading(false);
      setUploadingModal(false);
    } else {
      socketServices.emit("send_group_message", {
        connection_id: selectedConversation?.conversationId,
        send_by: userId,
        type: "text",
        message: inputMessage,
      });
      setInputMessage("");
    }
  }

  return (
    <>
      <form
        onSubmit={sendMessage}
        className="chat-input-container relative transition-all"
      >
        <div className="relative flex  items-center gap-2 w-full">
          <textarea
            // ref={textareaRef}
            className="w-100 no-scroll chat-input-container_input bg-[##FFFFFF] shadow-md text-[#5E5E5E]  border border-[#E5E5E5] rounded-md py-2 ps-4 pe-12"
            value={inputMessage}
            placeholder={t('UPDATE.CHAT_INPUT.WRITE_MESSAGE_PLACEHOLDER')}
            onChange={(e) => setInputMessage(e.target.value)}
            style={{
              maxHeight: `${maxInputHeight}px`,
              resize: "none",
            }}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                sendMessage(e);
              }
            }}
            disabled={loading}
          />
          <div className="absolute end-20 top-1/2 transform -translate-y-1/2 flex justify-between gap-2 items-center">
            <div
              className="cursor-pointer"
              onClick={() => setUploadingModal(true)}
            >
              <svg
                width="16"
                height="17"
                viewBox="0 0 16 17"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M9.88645 5.67156L6.11518 9.44278C5.85483 9.70311 5.85483 10.1252 6.11518 10.3856C6.37553 10.646 6.79765 10.646 7.05798 10.3856L10.8293 6.61437C11.6103 5.83332 11.6103 4.56699 10.8293 3.78594C10.0482 3.00489 8.78185 3.00489 8.00078 3.78594L4.22956 7.55718C2.92782 8.85891 2.92782 10.9694 4.22956 12.2712C5.53131 13.573 7.64185 13.573 8.94358 12.2712L12.7149 8.49998L13.6576 9.44278L9.88645 13.214C8.06398 15.0364 5.1092 15.0364 3.28676 13.214C1.46431 11.3916 1.46431 8.43685 3.28676 6.61437L7.05798 2.84313C8.35972 1.54138 10.4703 1.54138 11.7721 2.84313C13.0738 4.14488 13.0738 6.25542 11.7721 7.55718L8.00078 11.3284C7.21978 12.1094 5.95342 12.1094 5.17238 11.3284C4.39132 10.5474 4.39132 9.28104 5.17238 8.49998L8.94358 4.72875L9.88645 5.67156Z"
                  fill="#1D1E1C"
                />
              </svg>
            </div>
          </div>
          <div className="">
            <button
              className="bg-primary py-4 px-4 rounded-sm"
              disabled={inputMessage ? false : true}
              type="submit"
            >
              <svg
                width="23"
                height="23"
                viewBox="0 0 23 23"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="rtl:rotate-180"
              >
                <path
                  d="M3.35417 1.28949C3.43491 1.28949 3.51434 1.30989 3.58509 1.3488L21.2783 11.08C21.5102 11.2076 21.5948 11.4989 21.4672 11.7308C21.4234 11.8105 21.3579 11.876 21.2783 11.9198L3.58509 21.651C3.35321 21.7786 3.06185 21.694 2.93431 21.4621C2.8954 21.3913 2.875 21.312 2.875 21.2312V1.76866C2.875 1.50402 3.08953 1.28949 3.35417 1.28949ZM4.79167 4.19986V10.5415H9.58333V12.4582H4.79167V18.8L18.0645 11.4999L4.79167 4.19986Z"
                  fill="white"
                />
              </svg>
            </button>
          </div>
        </div>
      </form>
      {uploadingModal && (
        <div className="fixed inset-0 z-50 bg-black bg-opacity-50 flex items-center justify-center">
          <div className="bg-white p-6 rounded-lg w-full max-w-md relative">
            <button
              className="absolute top-2 right-2 text-gray-600"
              onClick={() => {
                setUploadingModal(false);
                setImageFile(null);
                setUrl("");
                setFileType("");
              }}
            >
              ✕
            </button>

            <h2 className="text-lg font-semibold mb-4">{t('UPDATE.CHAT_INPUT.UPLOAD_IMAGE')}</h2>
            {!url ? (
              <label
                className="w-full h-60 rounded-lg flex items-center justify-center text-4xl text-gray-300 mb-6 cursor-pointer bg-[#F6F6F6]"
                htmlFor="certificationsUpload"
              >
                <div className="flex flex-col items-center justify-center">
                  {imageUploading ? (
                    <img
                      src={LoadingImage.src}
                      alt="Uploading"
                      className="rounded-full object-cover"
                      style={{ width: "48px", height: "48px" }}
                    />
                  ) : (
                    <svg
                      width="64"
                      height="64"
                      viewBox="0 0 64 64"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M29.3333 29.3335V13.3335H34.6666V29.3335H50.6666V34.6668H34.6666V50.6668H29.3333V34.6668H13.3333V29.3335H29.3333Z"
                        fill="#CDCDCD"
                      />
                    </svg>
                  )}
                </div>
                <input
                  type="file"
                  onChange={handleFileChange}
                  className="hidden"
                  id="certificationsUpload"
                />
              </label>
            ) : (
              <div className="relative h-[22rem] w-full mb-4 bg-white rounded-lg p-4 flex flex-col items-center justify-start">
                {/* Image Preview */}
                <img
                  src={url || LoadingImage.src}
                  alt="Preview"
                  className="max-h-52 mb-4 rounded border"
                />

                {/* Button Container - pinned to bottom */}
                {!imageUploading && (
                  <div className="absolute bottom-4 left-4 right-4 flex flex-col gap-2">
                    <button
                      onClick={sendMessage}
                      className="bg-primary text-white px-4 py-2 rounded w-full"
                    >
                      {t('UPDATE.CHAT_INPUT.SEND_IMAGE')}
                    </button>

                    <label
                      htmlFor="certificationsUpload"
                      className="text-center text-primary px-4 py-2 rounded w-full cursor-pointer border border-primary"
                    >
                      {t('UPDATE.CHAT_INPUT.REUPLOAD_IMAGE')}
                    </label>

                    {/* Hidden File Input */}
                    <input
                      type="file"
                      onChange={handleFileChange}
                      className="hidden"
                      id="certificationsUpload"
                    />
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}

export default ChatInput;
