"use client";

import { useEffect, useState } from "react";
import socketServices from "@/lib/services/SocketServices";
import { useLocalGetItem } from "@/lib/localStorage";

export default function SocketProvider({ children }: { children: React.ReactNode }) {
  const getItem = useLocalGetItem();
  const [isSocketInitialized, setIsSocketInitialized] = useState(false);

  useEffect(() => {
    const loggedIn = getItem("loggedIn") || false;
    
    if (loggedIn && !isSocketInitialized) {
      const token = localStorage.getItem("auth-token");
      const userDetails = (getItem("userDetails") as {
        id: string;
      }) || { id: "" };
      
      if (token && userDetails.id) {
        
        try {
          const parsedToken = JSON.parse(token);
          socketServices.initializeSocket(parsedToken, () => {
            // Emit online_user event after socket connects
            socketServices.emit("online_user", { userId: userDetails.id });
            setIsSocketInitialized(true);
          });
        } catch (error) {
          console.error('error');
        }
      }
    } else if (!loggedIn && isSocketInitialized) {
      socketServices.disconnect();
      setIsSocketInitialized(false);
    }

    // Only disconnect on page unload (refresh/close)
    const handleBeforeUnload = () => {
      socketServices.disconnect();
    };

    window.addEventListener("beforeunload", handleBeforeUnload);

    return () => {
      window.removeEventListener("beforeunload", handleBeforeUnload);
      // Don't disconnect here - let it persist across page navigation
    };
  }, [getItem, isSocketInitialized]); // Add dependencies to re-run when login state changes

  return <>{children}</>;
}
