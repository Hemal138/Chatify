import { MessageCircleIcon } from "lucide-react";

const NoConversationPlaceholder = () => {
  const containerStyle = {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    height: "100%",
    textAlign: "center",
    padding: "24px",
  };

  const iconWrapper = {
    width: "80px",
    height: "80px",
    borderRadius: "50%",
    background: "rgba(34, 211, 238, 0.15)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: "20px",
  };

  const titleStyle = {
    fontSize: "18px",
    fontWeight: "600",
    color: "#e5e7eb",
    marginBottom: "6px",
  };

  const textStyle = {
    fontSize: "13px",
    color: "#94a3b8",
    maxWidth: "300px",
    lineHeight: "1.5",
  };

  return (
    <div style={containerStyle}>
      <div style={iconWrapper}>
        <MessageCircleIcon style={{ width: "36px", height: "36px", color: "#22d3ee" }} />
      </div>

      <h3 style={titleStyle}>Select a conversation</h3>

      <p style={textStyle}>
        Choose a contact from the sidebar to start chatting or continue a previous conversation.
      </p>
    </div>
  );
};

export default NoConversationPlaceholder;