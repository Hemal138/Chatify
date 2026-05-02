import { useEffect, useRef } from "react";
import { useAuthStore } from "../store/useAuthStore";
import { useChatStore } from "../store/useChatStore";
import ChatHeader from "./ChatHeader";
import NoChatHistoryPlaceholder from "./NoChatHistoryPlaceholder";
import MessageInput from "./MessageInput";
import MessagesLoadingSkeleton from "./MessagesLoadingSkeleton";

import "../style/chatContainer.css"; // 👈 new CSS file

function ChatContainer() {
  const {
    selectedUser,
    getMessagesByUserId,
    messages,
    isMessagesLoading,
    subscribeToMessages,
    unsubscribeFromMessages,
  } = useChatStore();

  const { authUser } = useAuthStore();
  const messageEndRef = useRef(null);

  useEffect(() => {
    if (!selectedUser) return;

    getMessagesByUserId(selectedUser._id);
    subscribeToMessages();

    return () => unsubscribeFromMessages();
  }, [selectedUser, getMessagesByUserId, subscribeToMessages, unsubscribeFromMessages]);

  useEffect(() => {
    messageEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  return (
    <div className="chat-container-main">
      
      <ChatHeader />

      <div className="chat-messages">
        {messages.length > 0 && !isMessagesLoading ? (
          <div className="chat-inner">

            {messages.map((msg) => {
              const isOwn = msg.senderId === authUser?._id;

              return (
                <div
                  key={msg._id}
                  className={`message-row ${isOwn ? "own" : ""}`}
                >
                  <div className={`message-bubble ${isOwn ? "own" : ""}`}>

                    {msg.image && (
                      <img
                        src={msg.image}
                        alt="shared"
                        className="message-image"
                      />
                    )}

                    {msg.text && <p>{msg.text}</p>}

                    <span className="message-time">
                      {new Date(msg.createdAt).toLocaleTimeString([], {
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </span>

                  </div>
                </div>
              );
            })}

            <div ref={messageEndRef} />
          </div>
        ) : isMessagesLoading ? (
          <MessagesLoadingSkeleton />
        ) : (
          <NoChatHistoryPlaceholder name={selectedUser?.fullName} />
        )}
      </div>

      <MessageInput />

    </div>
  );
}

export default ChatContainer;