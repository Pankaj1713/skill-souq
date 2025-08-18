import axios from "axios";

import axiosInstance from "../Instance";
import { GET_CATEGORY } from "./ApiEndPoint";

export function getCategory() {
  return axiosInstance.get(GET_CATEGORY);
}

export async function createVideo(title: any) {
  const response = await axios.post(
    `https://video.bunnycdn.com/library/${process.env.NEXT_PUBLIC_BUNNY_LIBRARY_ID}/videos`,
    { title },
    {
      headers: {
        AccessKey: process.env.NEXT_PUBLIC_BUNNY_KEY,
        "Content-Type": "application/json",
      },
    }
  );
  return response.data.guid;
}

export async function uploadWithProgress(
  file: any,
  url: any,
  onProgress: (percent: number) => void
) {
  return axios.put(url, file, {
    headers: {
      AccessKey: process.env.NEXT_PUBLIC_BUNNY_KEY,
      "Content-Type": "application/octet-stream",
    },
    onUploadProgress: (evt) => {
      if (evt.total) {
        const percent = Math.round((evt.loaded * 100) / evt.total);
        onProgress(percent);
      }
    },
  });
}
