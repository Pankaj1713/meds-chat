import { useEffect, useState, useCallback } from "react";
import { useNavigate, useParams, Outlet, Link } from "react-router-dom";
import {
  Search,
  MessageSquare,
  Loader2,
  Image as ImageIcon,
} from "lucide-react";
import { getAPI } from "../../services/Admin/adminServices";
import {
  GET_CONVERSATION,
  GET_DARKSTORE_CONVERSATION,
} from "../../services/Admin/adminEndPoints";
import { getAvatarColor } from "../utils/utils";
import { useSelector } from "react-redux";
import { getSocket } from "../socket";

const Chat = () => {
  const navigate = useNavigate();
  const { id: activeConversationId, type: urlType } = useParams();
  const socket = getSocket();
  const currentUser = useSelector((s) => s.auth?.user);
  const currentUserId = currentUser?._id;

  const [chats, setChats] = useState([]);
  const [search, setSearch] = useState("");
  const [activeTab, setActiveTab] = useState(urlType || "pharmacy");
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(0);

  const userType = useSelector((state) => state?.auth?.userType);
  console.log({ userType });

  useEffect(() => {
    if (urlType) setActiveTab(urlType);
  }, [urlType]);

  useEffect(() => {
    if (!socket) return;

    const handleUnseenCount = (data) => {
      const unseenMap = Array.isArray(data) ? data[0] : data;

      setChats((prevChats) =>
        prevChats.map((chat) => {
          const count = unseenMap?.[chat._id];

          if (count === undefined) return chat;

          return {
            ...chat,
            unreadCount: count,
          };
        })
      );
    };

    socket.on("conversation_unseen_count", handleUnseenCount);

    return () => {
      socket.off("conversation_unseen_count", handleUnseenCount);
    };
  }, [socket]);

  useEffect(() => {
    if (activeConversationId) {
      setChats((prevChats) =>
        prevChats.map((c) =>
          String(c._id) === String(activeConversationId)
            ? { ...c, unreadCount: 0 }
            : c
        )
      );
    }
  }, [activeConversationId, chats.length]);

  // Normalize conversation item coming from API
  const normalizeConversation = (c) => {
    const rawLast =
      c.lastMessage ??
      c.last_message ??
      (c.last_message && (c.last_message.message ?? c.last_message.text)) ??
      "";

    let lastMessage = "";
    if (typeof rawLast === "string") {
      lastMessage = rawLast;
    } else if (rawLast && typeof rawLast === "object") {
      lastMessage = rawLast.message ?? rawLast.text ?? "";
    } else {
      lastMessage = "";
    }

    let lastMessageType =
      c.lastMessageType ??
      c.last_message?.messageType ??
      c.last_message?.type ??
      (typeof lastMessage === "string" &&
      (lastMessage.startsWith("data:image") ||
        /\.(jpeg|jpg|gif|png|webp)(\?.*)?$/i.test(lastMessage))
        ? "image"
        : "text");

    return {
      ...c,
      lastMessage,
      lastMessageType,
    };
  };

  const fetchConversations = useCallback(
    async (reset = false) => {
      try {
        setLoading(true);
        const currentPage = reset ? 0 : page;
        const url = `${GET_CONVERSATION}?page=${currentPage}&limit=20&userType=${activeTab}`;
        const darkstoreUrl = `${GET_DARKSTORE_CONVERSATION}?page=${currentPage}&limit=20&userType=${activeTab}`;
        const res =
          userType === "pharmacy"
            ? await getAPI(url)
            : await getAPI(darkstoreUrl);
        if (res?.data) {
          const normalized = res.data.map(normalizeConversation);
          setChats((prev) => (reset ? normalized : [...prev, ...normalized]));
        }
      } catch (error) {
        console.error("Error:", error);
      } finally {
        setLoading(false);
      }
    },
    [activeTab, page]
  );

  useEffect(() => {
    setPage(0);
    fetchConversations(true);
  }, [activeTab, fetchConversations]);

  useEffect(() => {
    if (!socket) return;

    const handleInbox = (data) => {
      if (Array.isArray(data)) setChats(data.map(normalizeConversation));
    };

    const handleNewMessage = (newMsg) => {
      // Prefer explicit conversation id fields
      const explicitConvId =
        newMsg.conversationId ??
        newMsg.roomId ??
        newMsg.conversation?._id ??
        newMsg.room?._id;

      // sender/receiver fields in your payload
      const senderId = newMsg.sender ?? newMsg.senderId;
      const receiverId = newMsg.receiver ?? newMsg.receiverId;

      // is message from current user?
      const isFromMe =
        senderId && currentUserId && String(senderId) === String(currentUserId);

      // If explicit conversation id exists use it; otherwise we'll try to find a chat by participant id
      setChats((prevChats) => {
        const updatedAt = newMsg.sentAt ?? new Date().toISOString();

        if (explicitConvId) {
          const incomingIdStr = String(explicitConvId);
          const idx = prevChats.findIndex(
            (c) => String(c._id) === incomingIdStr
          );

          if (idx !== -1) {
            const existing = prevChats[idx];
            const updated = {
              ...existing,
              lastMessage: newMsg.message ?? existing.lastMessage,
              lastMessageType: newMsg.messageType ?? existing.lastMessageType,
              updatedAt,
              unreadCount:
                String(incomingIdStr) === String(activeConversationId)
                  ? 0
                  : isFromMe
                  ? existing.unreadCount ?? 0
                  : (existing.unreadCount ?? 0) + 1,
            };

            const copy = [...prevChats];
            copy.splice(idx, 1);
            copy.unshift(updated);
            return copy;
          }

          // Not present: create placeholder using explicit id
          const placeholder = {
            _id: incomingIdStr,
            user: newMsg.user ??
              newMsg.senderUser ??
              prevChats.find((c) => String(c._id) === incomingIdStr)?.user ?? {
                name: newMsg.senderName ?? "Unknown",
              },
            lastMessage: newMsg.message ?? "",
            lastMessageType: newMsg.messageType ?? "text",
            updatedAt,
            unreadCount: isFromMe ? 0 : 1,
          };
          return [placeholder, ...prevChats];
        }

        // No explicit conversation id — derive by matching other participant
        const otherUserId =
          String(senderId) === String(currentUserId) ? receiverId : senderId;
        if (!otherUserId) {
          // Can't resolve — prepend a generic placeholder keyed by message id
          const fallbackPlaceholder = {
            _id: `temp-msg-${newMsg._id ?? Date.now()}`,
            user: { name: newMsg.senderName ?? "Unknown" },
            lastMessage: newMsg.message ?? "",
            lastMessageType: newMsg.messageType ?? "text",
            updatedAt,
            unreadCount: isFromMe ? 0 : 1,
          };
          return [fallbackPlaceholder, ...prevChats];
        }

        // Try find local conversation by matching participant user._id
        const idxByUser = prevChats.findIndex(
          (c) => String(c.user?._id) === String(otherUserId)
        );
        if (idxByUser !== -1) {
          const existing = prevChats[idxByUser];
          const updated = {
            ...existing,
            lastMessage: newMsg.message ?? existing.lastMessage,
            lastMessageType: newMsg.messageType ?? existing.lastMessageType,
            updatedAt,
            unreadCount:
              String(existing._id) === String(activeConversationId)
                ? 0
                : isFromMe
                ? existing.unreadCount ?? 0
                : (existing.unreadCount ?? 0) + 1,
          };

          const copy = [...prevChats];
          copy.splice(idxByUser, 1);
          copy.unshift(updated);
          return copy;
        }

        const placeholder = {
          _id: `temp-${otherUserId}`,
          user: {
            _id: otherUserId,
            name: newMsg.senderName ?? newMsg.user?.name ?? "Unknown",
            image: newMsg.user?.image ?? null,
          },
          lastMessage: newMsg.message ?? "",
          lastMessageType: newMsg.messageType ?? "text",
          updatedAt,
          unreadCount: isFromMe ? 0 : 1,
        };
        return [placeholder, ...prevChats];
      });
    };

    socket.on("chat_inbox", handleInbox);
    socket.on("receive_message", handleNewMessage);

    return () => {
      socket.off("chat_inbox", handleInbox);
      socket.off("receive_message", handleNewMessage);
    };
  }, [socket, activeConversationId, currentUserId]);

  const filteredChats = chats.filter((c) =>
    (c?.user?.name || "").toLowerCase().includes(search.toLowerCase())
  );

  const handleTabChange = (tab) => {
    setActiveTab(tab);
    navigate("/chat");
  };

  // Robust render for last message preview
  const renderLastMessage = (chat) => {
    const last = chat?.lastMessage;
    if (!last || last === "") return "Start a conversation";

    const isImage =
      chat.lastMessageType === "image" ||
      (typeof last === "string" &&
        (last.startsWith("data:image") ||
          /\.(jpeg|jpg|gif|png|webp)(\?.*)?$/i.test(last)));

    if (isImage) {
      return (
        <span className="flex items-center gap-1 text-[#298E9E]">
          <ImageIcon size={14} />
          <span>Photo</span>
        </span>
      );
    }

    return typeof last === "string" ? last : String(last);
  };

  return (
    <div className="flex h-full bg-gray-50 overflow-hidden font-sans">
      <div
        className={`${
          activeConversationId ? "hidden md:flex" : "flex"
        } w-full md:w-80 lg:w-96 bg-white border-r border-gray-200 flex flex-col`}
      >
        <div className="py-5 px-2 border-b border-gray-100 space-y-4 bg-white">
          <Link to="/" className="flex items-center gap-2">
            <img src="/logo.svg" alt="Logo" />
          </Link>
          <div className="flex bg-gray-100 p-1 rounded-xl">
            {["pharmacy", "user", "dark_store"].map((tab) => (
              <button
                key={tab}
                onClick={() => handleTabChange(tab)}
                className={`flex-1 py-2 text-[11px] font-bold rounded-lg capitalize transition-all ${
                  activeTab === tab
                    ? "bg-white text-[#298E9E] shadow-sm"
                    : "text-gray-500"
                }`}
              >
                {tab.replace("_", " ")}
              </button>
            ))}
          </div>
          <div className="relative">
            <Search
              className="absolute left-3 top-2.5 text-gray-400"
              size={18}
            />
            <input
              placeholder="Search conversations..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-gray-50 border border-gray-100 rounded-xl text-sm outline-none focus:ring-2 focus:ring-[#298E9E]/20 transition-all"
            />
          </div>
        </div>

        <div className="flex-1 overflow-y-auto bg-white custom-scrollbar">
          {loading && page === 0 ? (
            <div className="flex flex-col items-center justify-center p-10 space-y-3">
              <Loader2 className="animate-spin text-[#298E9E]" size={24} />
              <p className="text-xs text-gray-400 font-medium">
                Fetching chats...
              </p>
            </div>
          ) : filteredChats.length === 0 ? (
            <div className="flex flex-col items-center justify-center p-10 text-center mt-10">
              <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mb-4">
                <MessageSquare className="text-gray-200" size={32} />
              </div>
              <p className="text-gray-500 font-bold text-sm">
                No conversations
              </p>
            </div>
          ) : (
            filteredChats.map((chat) => (
              <div
                key={chat._id}
                onClick={() => {
                  navigate(`/chat/${activeTab}/${chat._id}`, {
                    state: {
                      chatUser: chat.user,
                    },
                  });
                  setChats((prevChats) =>
                    prevChats.map((c) =>
                      String(c._id) === String(chat._id)
                        ? { ...c, unreadCount: 0 }
                        : c
                    )
                  );
                }}
                className={`px-4 py-3 mx-2 my-1 cursor-pointer flex items-center gap-3 rounded-xl transition-all relative group ${
                  String(activeConversationId) === String(chat._id)
                    ? "bg-[#298E9E0D]"
                    : "hover:bg-gray-50"
                }`}
              >
                {String(activeConversationId) === String(chat._id) && (
                  <div className="absolute left-0 top-0 bottom-0 w-1 bg-[#298E9E] rounded-r-full" />
                )}
                <div className="relative flex-shrink-0">
                  {chat?.user?.image ? (
                    <img
                      src={chat.user.image}
                      className="w-12 h-12 rounded-full object-cover shadow-sm border border-gray-100"
                    />
                  ) : (
                    <div
                      className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-sm shadow-sm ${
                        getAvatarColor(chat?.user?.name).bg
                      } ${getAvatarColor(chat?.user?.name).text}`}
                    >
                      {chat?.user?.name?.charAt(0).toUpperCase()}
                    </div>
                  )}
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-baseline mb-0.5">
                    <h3
                      className={`text-sm truncate ${
                        String(activeConversationId) === String(chat._id)
                          ? "text-[#298E9E]"
                          : "text-gray-900"
                      }`}
                    >
                      {chat?.user?.name || "Unknown User"}
                    </h3>
                    <span className="text-[10px] text-gray-400 font-medium whitespace-nowrap ml-2">
                      {chat.updatedAt
                        ? new Date(chat.updatedAt).toLocaleTimeString([], {
                            hour: "2-digit",
                            minute: "2-digit",
                          })
                        : ""}
                    </span>
                  </div>

                  <div className="flex items-center justify-between gap-2">
                    <p className="text-xs text-gray-500 truncate font-medium flex-1">
                      {renderLastMessage(chat)}
                    </p>

                    {chat.unreadCount > 0 && (
                      <span className="min-w-[18px] h-[18px] flex items-center justify-center bg-[#298E9E] text-white text-[10px] font-bold px-1 rounded-full shadow-sm">
                        {chat.unreadCount}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      <div
        className={`${
          !activeConversationId ? "hidden md:flex" : "flex"
        } flex-1 flex flex-col bg-white`}
      >
        {!activeConversationId ? (
          <div className="flex flex-col items-center justify-center h-full text-center bg-[#F8FAFB]">
            <div className="w-24 h-24 bg-white rounded-[32px] shadow-sm flex items-center justify-center relative">
              <MessageSquare size={40} className="text-[#298E9E]" />
            </div>
            <h2 className="text-xl font-bold text-gray-800 mt-4">
              Your Messages
            </h2>
            <p className="text-gray-500 text-sm mt-2 max-w-sm mx-auto px-6">
              Select a conversation to start chatting.
            </p>
          </div>
        ) : (
          <Outlet />
        )}
      </div>
    </div>
  );
};

export default Chat;
