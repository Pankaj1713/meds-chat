import { io } from "socket.io-client";
import { BASE_URL } from "../../services/AxiosInstance";

let socket = null;

export const initSocket = (token) => {
  if (!socket && token) {
    socket = io(BASE_URL, {
      transports: ["websocket"],
      autoConnect: true,
      auth: { token },
      query: { token },
    });

    socket.on("connect", () => console.log("🟢 Socket connected"));
    socket.on("connect_error", (err) =>
      console.error("❌ Connection Error:", err.message)
    );
  }
  return socket;
};

export const getSocket = () => socket;
