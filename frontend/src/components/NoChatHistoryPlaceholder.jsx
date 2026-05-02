import { MessageCircleIcon } from "lucide-react";

const NoChatHistoryPlaceholder = ({ name }) => {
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
    width: "64px",
    height: "64px",
    borderRadius: "50%",
    background: "linear-gradient(135deg, rgba(34,211,238,0.15), rgba(34,211,238,0.05))",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: "16px",
  };

  const titleStyle = {
    fontSize: "16px",
    fontWeight: "500",
    color: "#e5e7eb",
    marginBottom: "10px",
  };

  const textStyle = {
    fontSize: "13px",
    color: "#94a3b8",
    lineHeight: "1.5",
  };

  const divider = {
    height: "1px",
    width: "120px",
    margin: "12px auto",
    background:
      "linear-gradient(to right, transparent, rgba(34,211,238,0.3), transparent)",
  };



  return (
    <div style={containerStyle}>
      
      <div style={iconWrapper}>
        <MessageCircleIcon style={{ width: "26px", height: "26px", color: "#22d3ee" }} />
      </div>

      <h3 style={titleStyle}>
        Start your conversation with {name}
      </h3>

      <div style={{ maxWidth: "300px", marginBottom: "14px" }}>
        <p style={textStyle}>
          This is the beginning of your conversation. Send a message to start chatting!
        </p>

        <div style={divider}></div>
      </div>


    </div>
  );
};

export default NoChatHistoryPlaceholder;