import { useEffect } from "react";
import { useChatStore } from "../store/useChatStore";
import UsersLoadingSkeleton from "./UsersLoadingSkeleton";
import NoChatsFound from "./NoChatsFound";
import { useAuthStore } from "../store/useAuthStore";

import "../style/chatsList.css"; // 👈 new CSS file

function ChatsList() {
  const { getMyChatPartners, chats, isUsersLoading, setSelectedUser } = useChatStore();
  const { onlineUsers } = useAuthStore();

  useEffect(() => {
    getMyChatPartners();
  }, [getMyChatPartners]);

  if (isUsersLoading) return <UsersLoadingSkeleton />;
  if (!chats || chats.length === 0) return <NoChatsFound />;

  return (
    <div className="chatlist-container">
      {chats.map((chat) => {
        const isOnline = onlineUsers.includes(chat._id);

        return (
          <div
            key={chat._id}
            className="chat-card"
            onClick={() => setSelectedUser(chat)}
          >
            <div className="chat-row">
              
              {/* AVATAR */}
              <div className="chat-avatar">
                <img
                  src={chat.profilePic || "/avatar.png"}
                  alt={chat.fullName}
                />
                {isOnline && <span className="online-dot"></span>}
              </div>

              {/* NAME */}
              <h4 className="chat-name">{chat.fullName}</h4>

            </div>
          </div>
        );
      })}
    </div>
  );
}

export default ChatsList;