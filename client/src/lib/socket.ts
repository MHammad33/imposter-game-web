import { io } from "socket.io-client";

// connect the browser to our local socket server
export const socket = io("http://localhost:3001")