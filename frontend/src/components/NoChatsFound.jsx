import { MessageCircleIcon } from "lucide-react";
import { useChatStore } from "../store/useChatStore";

function NoChatsFound() {
  const { setActiveTab } = useChatStore();

  const containerStyle = {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    padding: "40px 0",
    textAlign: "center",
    gap: "12px",
  };

  const iconWrapper = {
    width: "64px",
    height: "64px",
    borderRadius: "50%",
    background: "rgba(34, 211, 238, 0.08)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  };

  const titleStyle = {
    color: "#e5e7eb",
    fontSize: "14px",
    fontWeight: "500",
    marginBottom: "4px",
  };

  const textStyle = {
    color: "#94a3b8",
    fontSize: "12px",
    padding: "0 20px",
    lineHeight: "1.5",
  };

  const buttonStyle = {
    marginTop: "6px",
    padding: "8px 14px",
    fontSize: "13px",
    borderRadius: "10px",
    border: "none",
    background: "rgba(34, 211, 238, 0.1)",
    color: "#22d3ee",
    cursor: "pointer",
    transition: "0.2s",
  };

  return (
    <div style={containerStyle}>
      
      <div style={iconWrapper}>
        <MessageCircleIcon style={{ width: "28px", height: "28px", color: "#22d3ee" }} />
      </div>

      <div>
        <h4 style={titleStyle}>No conversations yet</h4>
        <p style={textStyle}>
          Start a new chat by selecting a contact from the contacts tab
        </p>
      </div>

      <button
        style={buttonStyle}
        onClick={() => setActiveTab("contacts")}
        onMouseEnter={(e) =>
          (e.currentTarget.style.background = "rgba(34, 211, 238, 0.18)")
        }
        onMouseLeave={(e) =>
          (e.currentTarget.style.background = "rgba(34, 211, 238, 0.1)")
        }
      >
        Find contacts
      </button>

    </div>
  );
}

export default NoChatsFound;