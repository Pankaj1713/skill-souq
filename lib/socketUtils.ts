"use client";

import socketServices from './services/SocketServices';

/**
 * Utility function to manually initialize socket connection
 * This can be called from anywhere in the app after successful login
 */
export const initializeSocketConnection = (token: string, userId: string) => {
  try {
    socketServices.initializeSocket(token, () => {
      socketServices.emit("online_user", { userId });
    });
    return true;
  } catch (error) {
    return false;
  }
};

/**
 * Check if socket is currently connected
 */
export const isSocketConnected = () => {
  return socketServices.socket && socketServices.socket.connected;
};

/**
 * Get socket connection status
 */
export const getSocketStatus = () => {
  return {
    connected: socketServices.socket && socketServices.socket.connected,
    socket: socketServices.socket
  };
};
