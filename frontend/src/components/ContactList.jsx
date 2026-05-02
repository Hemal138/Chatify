import { useEffect } from "react";
import { useChatStore } from "../store/useChatStore";
import UsersLoadingSkeleton from "./UsersLoadingSkeleton";
import { useAuthStore } from "../store/useAuthStore";

import "../style/chatsList.css"; // 👈 reuse same CSS

function ContactList() {
  const { getAllContacts, allContacts, setSelectedUser, isUsersLoading } = useChatStore();
  const { onlineUsers } = useAuthStore();

  useEffect(() => {
    getAllContacts();
  }, [getAllContacts]);

  if (isUsersLoading) return <UsersLoadingSkeleton />;
  if (!allContacts || allContacts.length === 0) return null;

  return (
    <div className="chatlist-container">
      {allContacts.map((contact) => {
        const isOnline = onlineUsers.includes(contact._id);

        return (
          <div
            key={contact._id}
            className="chat-card"
            onClick={() => setSelectedUser(contact)}
          >
            <div className="chat-row">

              {/* AVATAR */}
              <div className="chat-avatar">
                <img
                  src={contact.profilePic || "/avatar.png"}
                  alt={contact.fullName}
                />
                {isOnline && <span className="online-dot"></span>}
              </div>

              {/* NAME */}
              <h4 className="chat-name">{contact.fullName}</h4>

            </div>
          </div>
        );
      })}
    </div>
  );
}

export default ContactList;