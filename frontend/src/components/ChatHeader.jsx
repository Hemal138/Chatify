import { XIcon } from "lucide-react";
import { useChatStore } from "../store/useChatStore";
import { useEffect } from "react";
import { useAuthStore } from "../store/useAuthStore";

function ChatHeader() {
  const { selectedUser, setSelectedUser } = useChatStore();
  const { onlineUsers } = useAuthStore();

  const isOnline = selectedUser && onlineUsers.includes(selectedUser._id);

  useEffect(() => {
    const handleEscKey = (event) => {
      if (event.key === "Escape") setSelectedUser(null);
    };

    window.addEventListener("keydown", handleEscKey);
    return () => window.removeEventListener("keydown", handleEscKey);
  }, [setSelectedUser]);

  if (!selectedUser) return null;

  const containerStyle = {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "16px 20px",
    borderBottom: "1px solid rgba(255,255,255,0.05)",
    background: "rgba(30, 41, 59, 0.6)",
    backdropFilter: "blur(10px)",
  };

  const leftStyle = {
    display: "flex",
    alignItems: "center",
    gap: "12px",
  };

  const avatarWrapper = {
    position: "relative",
    width: "44px",
    height: "44px",
    borderRadius: "50%",
    overflow: "hidden",
  };

  const avatarImg = {
    width: "100%",
    height: "100%",
    objectFit: "cover",
  };

  const onlineDot = {
    position: "absolute",
    bottom: "2px",
    right: "2px",
    width: "10px",
    height: "10px",
    borderRadius: "50%",
    background: isOnline ? "#22c55e" : "#6b7280",
    border: "2px solid #0f172a",
  };

  const nameStyle = {
    color: "#e5e7eb",
    fontSize: "14px",
    fontWeight: "500",
  };

  const statusStyle = {
    fontSize: "12px",
    color: isOnline ? "#22c55e" : "#94a3b8",
  };

  const buttonStyle = {
    background: "transparent",
    border: "none",
    cursor: "pointer",
    color: "#94a3b8",
    transition: "0.2s",
  };

  return (
    <div style={containerStyle}>

      {/* LEFT */}
      <div style={leftStyle}>
        <div style={avatarWrapper}>
          <img
            src={selectedUser.profilePic || "/avatar.png"}
            alt={selectedUser.fullName}
            style={avatarImg}
          />
          <span style={onlineDot}></span>
        </div>

        <div>
          <h3 style={nameStyle}>{selectedUser.fullName}</h3>
          <p style={statusStyle}>{isOnline ? "Online" : "Offline"}</p>
        </div>
      </div>

      {/* RIGHT */}
      <button
        style={buttonStyle}
        onClick={() => setSelectedUser(null)}
        onMouseEnter={(e) => (e.currentTarget.style.color = "#e5e7eb")}
        onMouseLeave={(e) => (e.currentTarget.style.color = "#94a3b8")}
      >
        <XIcon style={{ width: "18px", height: "18px" }} />
      </button>

    </div>
  );
}

export default ChatHeader;