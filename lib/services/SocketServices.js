"use client";

import io from 'socket.io-client';
const SOCKET_URL = process.env.NEXT_PUBLIC_SOCKET_URL;

class WSService {
    //vatiables

socket;
  initializeSocket = async (token,initialConnect = () => {}, disconnectCleanup = () => {}) => {

    try {
      this.socket = io(`${SOCKET_URL}?token=${token}`);
      this.socket.on('connect', data => {
        initialConnect?.();
        console.log('===== socket connected =====');
      });

      this.socket.on('connection', data => {
        console.log('===== socket connected =====');
        initialConnect?.();
      });


      this.socket.on('disconnect', err => {
        console.log('===== socket disconnected =====');
        console.log('socket disconnected', err);
        disconnectCleanup?.();
      });
    } catch (error) {
      console.log(error, 'hter tereo');
    }
  };
  
  emit(event, data = {}) {
    this.socket?.emit(event, data);
  }

  disconnect() {
    if (this.socket) {
      this.socket.disconnect(); // built-in socket.io method
      this.socket = null; // optional: clear reference
    }
  }

  on(event, cb) {
    this?.socket?.removeListener?.(event);
    this?.socket?.on?.(event, data => {
      cb(data);
    });
  }

  removeListener(listenerName) {
    this.socket?.removeListener(listenerName);
  }
}

const socketServices = new WSService();

export default socketServices;