// import { useEffect, useRef } from "react";
// import { io } from "socket.io-client";

// export function useSocket(url) {
//   const ref = useRef(null);

//   useEffect(() => {
//     const socket = io(url, { autoConnect: true });
//     ref.current = socket;
//     return () => socket.disconnect();
//   }, [url]);

//   return ref;
// }

import { useRef, useEffect } from "react";
import { io, Socket } from "socket.io-client";
import { ClientToServerEvents, ServerToClientEvents } from "../types/socket";

export function useSocket(url: string) {
  const socketRef = useRef<Socket<
    ServerToClientEvents,
    ClientToServerEvents
  > | null>(null);

  useEffect(() => {
    const socket: Socket<ServerToClientEvents, ClientToServerEvents> = io(url);
    socketRef.current = socket;

    return () => {
      socket.disconnect();
    };
  }, [url]);

  return socketRef;
}
