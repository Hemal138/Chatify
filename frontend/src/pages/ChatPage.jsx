import { useChatStore } from "../store/useChatStore";

import ProfileHeader from "../components/ProfileHeader";
import ActiveTabSwitch from "../components/ActiveTabSwitch";
import ChatsList from "../components/ChatsList";
import ContactList from "../components/ContactList";
import ChatContainer from "../components/ChatContainer";
import NoConversationPlaceholder from "../components/NoConversationPlaceholder";

import "../style/chat.css"; // 👈 new CSS file

function ChatPage() {
  const { activeTab, selectedUser } = useChatStore();

  return (
    <div className="chat-container">
      {/* LEFT PANEL */}
      <div className="chat-sidebar">
        <ProfileHeader />
        <ActiveTabSwitch />

        <div className="chat-list">
          {activeTab === "chats" ? <ChatsList /> : <ContactList />}
        </div>
      </div>

      {/* RIGHT PANEL */}
      <div className="chat-main">
        {selectedUser ? <ChatContainer /> : <NoConversationPlaceholder />}
      </div>
    </div>
  );
}

export default ChatPage;
