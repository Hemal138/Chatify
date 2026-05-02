import { useChatStore } from "../store/useChatStore";

function ActiveTabSwitch() {
  const { activeTab, setActiveTab } = useChatStore();

  const containerStyle = {
    display: "flex",
    gap: "8px",
    padding: "8px",
    margin: "8px",
    borderRadius: "10px",
    background: "rgba(255,255,255,0.03)",
  };

  const baseTabStyle = {
    flex: 1,
    padding: "8px 12px",
    borderRadius: "8px",
    border: "none",
    cursor: "pointer",
    fontSize: "13px",
    transition: "0.2s ease",
    background: "transparent",
  };

  const activeStyle = {
    background: "rgba(34, 211, 238, 0.15)", // cyan soft
    color: "#22d3ee",
  };

  const inactiveStyle = {
    color: "#94a3b8",
  };

  return (
    <div style={containerStyle}>
      <button
        onClick={() => setActiveTab("chats")}
        style={{
          ...baseTabStyle,
          ...(activeTab === "chats" ? activeStyle : inactiveStyle),
        }}
      >
        Chats
      </button>

      <button
        onClick={() => setActiveTab("contacts")}
        style={{
          ...baseTabStyle,
          ...(activeTab === "contacts" ? activeStyle : inactiveStyle),
        }}
      >
        Contacts
      </button>
    </div>
  );
}

export default ActiveTabSwitch;