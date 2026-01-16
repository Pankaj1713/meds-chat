import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useRef, useState, useCallback } from "react";
import { getSocket } from "../socket";
import {
  ArrowLeft,
  Send,
  Loader2,
  MessageSquare,
  Image as ImageIcon,
  X,
} from "lucide-react";
import { useSelector } from "react-redux";
import { getAPI, postAPI } from "../../services/Admin/adminServices";
import { useLocation } from "react-router-dom";
import { getAvatarColor } from "../utils/utils";
import {
  GET_DARKSTORE_MESSAGES,
  GET__MESSAGES,
} from "../../services/Admin/adminEndPoints";

const BASE_URL = "https://api.meds15.com";
const ChatRoom = () => {
  const { type, id } = useParams();
  const navigate = useNavigate();
  const socket = getSocket();
  const user = useSelector((state) => state.auth.user);
  const fileInputRef = useRef();
  const { state } = useLocation();
  const chatUser = state?.chatUser;

  const [messages, setMessages] = useState([]);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [selectedImg, setSelectedImg] = useState(null);
  const [isUploading, setIsUploading] = useState(false);
  const endRef = useRef();

  const messageInputRef = useRef(null);

  // track created object URLs (blob:) so we can revoke them later
  const objectUrlsRef = useRef(new Set());

  useEffect(() => {
    const timer = setTimeout(() => {
      messageInputRef.current?.focus();
    }, 100);

    return () => clearTimeout(timer);
  }, [id]);

  useEffect(() => {
    if (socket && id) {
      socket.emit("mark_as_read", id);
    }
  }, [id, socket]);

  const fetchHistory = useCallback(async () => {
    try {
      setLoading(true);
      // const url = `doctor/chat/messages?conversationId=${id}&page=0&limit=200`;
      // const url = `doctor/chat/messages?conversationId=${id}&page=0&limit=200`;
      const url = `${GET__MESSAGES}?page=${currentPage}&limit=200&conversationId=${id}`;
      const darkstoreUrl = `${GET_DARKSTORE_MESSAGES}?page=${currentPage}&limit=20&conversationId=${id}`;
      const res =
        userType === "pharmacy"
          ? await getAPI(url)
          : await getAPI(darkstoreUrl);
      if (res?.data) {
        setMessages(Array.isArray(res.data) ? res.data : []);
      }
    } catch (err) {
      console.error("Failed to load history:", err);
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    fetchHistory();
  }, [fetchHistory]);

  // cleanup all object URLs on unmount
  useEffect(() => {
    return () => {
      objectUrlsRef.current.forEach((url) => {
        try {
          URL.revokeObjectURL(url);
        } catch (e) {
          /* ignore */
        }
      });
      objectUrlsRef.current.clear();
    };
  }, []);

  useEffect(() => {
    if (!socket || !id) return;
    socket.emit("join_room", id);

    const handleMessage = (newMsg) => {
      socket.emit("mark_as_read", id);

      setMessages((prev) => {
        const tempMsg = prev.find((m) => m._id === "temp-upload");
        if (
          tempMsg &&
          typeof tempMsg.message === "string" &&
          tempMsg.message.startsWith("blob:")
        ) {
          try {
            URL.revokeObjectURL(tempMsg.message);
            objectUrlsRef.current.delete(tempMsg.message);
          } catch (e) {
            console.debug(e);
          }
        }

        const filtered = prev.filter((m) => m._id !== "temp-upload");
        const isDuplicate = filtered.some((m) => m._id === newMsg._id);
        if (isDuplicate) return filtered;
        return [...filtered, newMsg];
      });
    };

    socket.on("receive_message", handleMessage);
    return () => {
      socket.off("receive_message", handleMessage);
    };
  }, [id, socket]);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const sendMessage = (e) => {
    e.preventDefault();
    if (!message.trim() || !socket) return;
    socket.emit("send_message", {
      conversationId: id,
      message: message.trim(),
      messageType: "text",
    });
    setMessage("");
  };

  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file || !socket) return;

    const localUrl = URL.createObjectURL(file);
    // track created object URL
    objectUrlsRef.current.add(localUrl);

    setIsUploading(true); // Start uploading state

    // Add temporary message (unique temp id could be used for concurrent uploads)
    const tempMsg = {
      _id: "temp-upload",
      senderId: user?._id,
      sender: user?._id,
      message: localUrl,
      messageType: "image",
      sentAt: new Date().toISOString(),
      sending: true,
    };
    setMessages((prev) => [...prev, tempMsg]);

    try {
      const formData = new FormData();
      formData.append("file", file);

      const res = await postAPI("file-upload", formData);
      if (res?.data?.files) {
        socket.emit("send_message", {
          conversationId: id,
          message: res.data.files[0].path,
          messageType: "image",
        });
      }
    } catch (err) {
      console.error("Upload failed:", err);
      // remove temp upload and revoke URL
      setMessages((prev) => {
        const removed = prev.find((m) => m._id === "temp-upload");
        if (
          removed &&
          typeof removed.message === "string" &&
          removed.message.startsWith("blob:")
        ) {
          try {
            URL.revokeObjectURL(removed.message);
            objectUrlsRef.current.delete(removed.message);
          } catch (e) {
            /* ignore */
          }
        }
        return prev.filter((m) => m._id !== "temp-upload");
      });
    } finally {
      setIsUploading(false);
      e.target.value = null;
    }
  };

  // helper to compute image src (handles blob/data/http and server-relative paths)
  const computeImgSrc = (msg) => {
    if (!msg || !msg.message) return null;
    const path = String(msg.message);
    if (/^(https?:\/\/|data:|blob:)/i.test(path)) return path;
    return `${BASE_URL}${path.startsWith("/") ? "" : "/"}${path}`;
  };

  return (
    <div className="flex flex-col h-full bg-[#F8FAFB] relative">
      {selectedImg && (
        <div
          className="fixed inset-0 z-[100] bg-black/80 flex items-center justify-center p-4 backdrop-blur-sm"
          onClick={() => setSelectedImg(null)}
        >
          <div className="relative max-w-4xl w-full h-[80vh] flex items-center justify-center">
            <button
              className="absolute -top-10 right-0 text-white hover:text-gray-300 transition-colors"
              onClick={() => setSelectedImg(null)}
            >
              <X size={32} />
            </button>
            <img
              src={selectedImg}
              alt="Full view"
              className="max-w-full max-h-full object-contain rounded-lg shadow-2xl"
            />
          </div>
        </div>
      )}

      <header className="flex items-center justify-between px-6 py-4 bg-white border-b border-gray-100 shadow-sm z-10">
        <div className="flex items-center gap-4">
          <button
            onClick={() => navigate("/chat")}
            className="md:hidden text-gray-500"
          >
            <ArrowLeft size={20} />
          </button>
          <div className="w-10 h-10 rounded-full bg-[#298E9E] flex items-center justify-center overflow-hidden">
            {chatUser?.image ? (
              <img
                src={chatUser.image}
                alt={chatUser?.name}
                className="w-full h-full object-cover"
              />
            ) : (
              <div
                className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-sm shadow-sm ${
                  getAvatarColor(chatUser?.name).bg
                } ${getAvatarColor(chatUser?.name).text}`}
              >
                {chatUser?.name?.charAt(0).toUpperCase()}
              </div>
            )}
          </div>

          <h2 className="text-gray-800 leading-tight text-sm">
            {chatUser?.name}
          </h2>
        </div>
      </header>

      <div className="flex-1 overflow-y-auto p-6 space-y-6 custom-scrollbar">
        {loading ? (
          <div className="flex flex-col justify-center items-center h-full text-gray-400">
            <Loader2 className="animate-spin text-[#298E9E]" size={32} />
            <p className="text-xs text-gray-400 font-medium">
              Fetching messages...
            </p>
          </div>
        ) : messages.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-center px-4">
            <div className="w-20 h-20 bg-white rounded-3xl flex items-center justify-center shadow-sm mb-4 border border-gray-50">
              <MessageSquare size={32} className="text-[#298E9E] opacity-40" />
            </div>
            <h3 className="text-gray-800 font-bold text-lg">No messages yet</h3>
            <p className="text-gray-500 text-sm max-w-[250px] mt-1">
              Be the first to say hello! Type a message below to start the
              conversation.
            </p>
          </div>
        ) : (
          messages.map((msg, i) => {
            const isMe = (msg.sender || msg.senderId) === user?._id;
            const imgSrc =
              msg.messageType === "image" ? computeImgSrc(msg) : null;
            return (
              <div
                key={msg._id || i}
                className={`flex ${isMe ? "justify-end" : "justify-start"}`}
              >
                <div className={`max-w-[75%] ${isMe ? "order-1" : "order-2"}`}>
                  <div
                    className={`px-2 py-2 shadow-sm rounded-2xl text-sm relative overflow-hidden ${
                      isMe
                        ? "bg-[#298E9E] text-white rounded-tr-none"
                        : "bg-white border border-gray-100 text-gray-800 rounded-tl-none"
                    }`}
                  >
                    {msg.messageType === "image" ? (
                      <div className="relative">
                        <img
                          src={imgSrc}
                          alt="Shared"
                          loading="lazy"
                          className={`w-64 h-48 object-cover rounded-xl cursor-pointer transition-opacity ${
                            msg.sending
                              ? "opacity-40 grayscale"
                              : "hover:opacity-90"
                          }`}
                          onClick={() => !msg.sending && setSelectedImg(imgSrc)}
                        />
                        {/* Per-message uploading overlay (only for the temp/uploading message) */}
                        {msg.sending && (
                          <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/30 rounded-xl">
                            <Loader2
                              className="animate-spin text-white mb-2"
                              size={28}
                            />
                            <span className="text-sm text-white font-semibold tracking-wide">
                              Uploading...
                            </span>
                          </div>
                        )}
                      </div>
                    ) : (
                      <div className="px-2 py-1">{msg.message}</div>
                    )}
                  </div>
                  <p
                    className={`text-[10px] mt-1 text-gray-400 font-medium ${
                      isMe ? "text-right" : "text-left"
                    }`}
                  >
                    {new Date(msg.sentAt || new Date()).toLocaleTimeString([], {
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </p>
                </div>
              </div>
            );
          })
        )}
        <div ref={endRef} />
      </div>

      <footer className="p-6 bg-white border-t border-gray-100">
        <form onSubmit={sendMessage}>
          <div className="relative flex items-center gap-2">
            {/* Hidden file input */}
            <input
              type="file"
              accept="image/*"
              ref={fileInputRef}
              className="hidden"
              onChange={handleImageUpload}
            />

            {/* Message input */}
            <input
              ref={messageInputRef}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Write your message..."
              className="w-full bg-gray-50 border border-gray-100 rounded-xl
                 px-5 pr-14 py-3 text-sm outline-none
                 focus:ring-2 focus:ring-[#298E9E]"
            />

            {/* Image icon inside input */}
            <button
              type="button"
              disabled={isUploading}
              onClick={() => fileInputRef.current.click()}
              className="absolute right-14 text-gray-400 hover:text-[#298E9E]
                 transition-colors disabled:opacity-30"
            >
              <ImageIcon size={22} />
            </button>

            {/* Send button */}
            <button
              type="submit"
              disabled={!message.trim() || isUploading}
              className="absolute right-2 bg-[#298E9E] text-white p-2 rounded-lg
                 shadow-md active:scale-95 disabled:opacity-50"
            >
              <Send size={18} />
            </button>
          </div>
        </form>
      </footer>
    </div>
  );
};

export default ChatRoom;
