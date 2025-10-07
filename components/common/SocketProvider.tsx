"use client";

import { useEffect } from "react";
import socketServices from "@/lib/services/SocketServices";
import { useLocalGetItem } from "@/lib/localStorage";

export default function SocketProvider({ children }: { children: React.ReactNode }) {
  const getItem = useLocalGetItem();

  useEffect(() => {
    const loggedIn = getItem("loggedIn") || false;
    
    if (loggedIn) {
      const token = localStorage.getItem("auth-token");
      const userDetails = (getItem("userDetails") as {
        id: string;
      }) || { id: "" };
      
      socketServices.initializeSocket(JSON.parse(token || ""), () => {
        // Emit online_user event after socket connects
        socketServices.emit("online_user", { userId: userDetails.id });
        console.log("Socket connected and online_user emitted for user:", userDetails.id);
      });

      // Only disconnect on page unload (refresh/close)
      const handleBeforeUnload = () => {
        socketServices.disconnect();
      };

      window.addEventListener("beforeunload", handleBeforeUnload);

      return () => {
        window.removeEventListener("beforeunload", handleBeforeUnload);
        // Don't disconnect here - let it persist across page navigation
      };
    }
  }, []);

  return <>{children}</>;
}
