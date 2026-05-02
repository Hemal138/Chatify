import { useRef, useState } from "react";
import useKeyboardSound from "../hooks/useKeyboardSound";
import { useChatStore } from "../store/useChatStore";
import toast from "react-hot-toast";
import { ImageIcon, SendIcon, XIcon } from "lucide-react";

function MessageInput() {
  const { playRandomKeyStrokeSound } = useKeyboardSound();
  const [text, setText] = useState("");
  const [imagePreview, setImagePreview] = useState(null);

  const fileInputRef = useRef(null);
  const { sendMessage, isSoundEnabled } = useChatStore();

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!text.trim() && !imagePreview) return;

    if (isSoundEnabled) playRandomKeyStrokeSound();

    sendMessage({
      text: text.trim(),
      image: imagePreview,
    });

    setText("");
    setImagePreview(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (!file || !file.type.startsWith("image/")) {
      toast.error("Please select an image file");
      return;
    }

    const reader = new FileReader();
    reader.onloadend = () => setImagePreview(reader.result);
    reader.readAsDataURL(file);
  };

  const removeImage = () => {
    setImagePreview(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  // 🎨 styles
  const containerStyle = {
    padding: "14px",
    borderTop: "1px solid rgba(255,255,255,0.05)",
  };

  const previewWrapper = {
    maxWidth: "700px",
    margin: "0 auto 10px",
    display: "flex",
    alignItems: "center",
  };

  const previewBox = {
    position: "relative",
  };

  const previewImg = {
    width: "70px",
    height: "70px",
    objectFit: "cover",
    borderRadius: "10px",
    border: "1px solid rgba(255,255,255,0.1)",
  };

  const removeBtn = {
    position: "absolute",
    top: "-6px",
    right: "-6px",
    width: "22px",
    height: "22px",
    borderRadius: "50%",
    border: "none",
    background: "#1e293b",
    color: "#e5e7eb",
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  };

  const formStyle = {
    maxWidth: "700px",
    margin: "0 auto",
    display: "flex",
    gap: "10px",
  };

  const inputStyle = {
    flex: 1,
    padding: "10px 14px",
    borderRadius: "10px",
    border: "1px solid rgba(255,255,255,0.08)",
    background: "rgba(30,41,59,0.6)",
    color: "#e5e7eb",
    fontSize: "14px",
    outline: "none",
  };

  const iconBtn = {
    padding: "10px",
    borderRadius: "10px",
    border: "none",
    background: "rgba(30,41,59,0.6)",
    color: "#94a3b8",
    cursor: "pointer",
    transition: "0.2s",
  };

  const sendBtn = {
    padding: "10px 14px",
    borderRadius: "10px",
    border: "none",
    background: "linear-gradient(135deg, #06b6d4, #0891b2)",
    color: "#fff",
    cursor: "pointer",
    transition: "0.2s",
    opacity: !text.trim() && !imagePreview ? 0.5 : 1,
  };

  return (
    <div style={containerStyle}>
      
      {/* IMAGE PREVIEW */}
      {imagePreview && (
        <div style={previewWrapper}>
          <div style={previewBox}>
            <img src={imagePreview} alt="preview" style={previewImg} />

            <button style={removeBtn} onClick={removeImage} type="button">
              <XIcon style={{ width: "12px", height: "12px" }} />
            </button>
          </div>
        </div>
      )}

      {/* FORM */}
      <form onSubmit={handleSendMessage} style={formStyle}>
        
        <input
          type="text"
          value={text}
          placeholder="Type your message..."
          onChange={(e) => {
            setText(e.target.value);
            if (isSoundEnabled) playRandomKeyStrokeSound();
          }}
          style={inputStyle}
        />

        <input
          type="file"
          accept="image/*"
          ref={fileInputRef}
          onChange={handleImageChange}
          hidden
        />

        {/* IMAGE BUTTON */}
        <button
          type="button"
          style={{
            ...iconBtn,
            color: imagePreview ? "#22d3ee" : "#94a3b8",
          }}
          onClick={() => fileInputRef.current?.click()}
          onMouseEnter={(e) => (e.currentTarget.style.color = "#e5e7eb")}
          onMouseLeave={(e) =>
            (e.currentTarget.style.color = imagePreview ? "#22d3ee" : "#94a3b8")
          }
        >
          <ImageIcon style={{ width: "18px", height: "18px" }} />
        </button>

        {/* SEND BUTTON */}
        <button
          type="submit"
          disabled={!text.trim() && !imagePreview}
          style={sendBtn}
        >
          <SendIcon style={{ width: "18px", height: "18px" }} />
        </button>

      </form>
    </div>
  );
}

export default MessageInput;