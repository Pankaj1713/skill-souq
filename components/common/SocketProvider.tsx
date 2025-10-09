"use client";

import { useEffect, useState } from "react";
import socketServices from "@/lib/services/SocketServices";
import { useLocalGetItem } from "@/lib/localStorage";

export default function SocketProvider({ children }: { children: React.ReactNode }) {
  const getItem = useLocalGetItem();
  const [isSocketInitialized, setIsSocketInitialized] = useState(false);

  useEffect(() => {
    const loggedIn = getItem("loggedIn") || false;
    
    console.log('🔌 SocketProvider: Checking login status:', { loggedIn, isSocketInitialized });
    
    if (loggedIn && !isSocketInitialized) {
      const token = localStorage.getItem("auth-token");
      const userDetails = (getItem("userDetails") as {
        id: string;
      }) || { id: "" };
      
      if (token && userDetails.id) {
        console.log('🚀 SocketProvider: Initializing socket for user:', userDetails.id);
        
        try {
          const parsedToken = JSON.parse(token);
          socketServices.initializeSocket(parsedToken, () => {
            // Emit online_user event after socket connects
            socketServices.emit("online_user", { userId: userDetails.id });
            console.log("✅ Socket connected and online_user emitted for user:", userDetails.id);
            setIsSocketInitialized(true);
          });
        } catch (error) {
          console.error('❌ SocketProvider: Error parsing token:', error);
        }
      } else {
        console.log('⚠️ SocketProvider: Missing token or user details');
      }
    } else if (!loggedIn && isSocketInitialized) {
      console.log('🔌 SocketProvider: User logged out, disconnecting socket');
      socketServices.disconnect();
      setIsSocketInitialized(false);
    }

    // Only disconnect on page unload (refresh/close)
    const handleBeforeUnload = () => {
      console.log('🔌 SocketProvider: Page unloading, disconnecting socket');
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
