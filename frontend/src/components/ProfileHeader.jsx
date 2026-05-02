import { useState, useRef } from "react";
import { LogOutIcon, VolumeOffIcon, Volume2Icon } from "lucide-react";
import { useAuthStore } from "../store/useAuthStore";
import { useChatStore } from "../store/useChatStore";

import "../style/profileHeader.css";

const mouseClickSound = new Audio("/sounds/mouse-click.mp3");

function ProfileHeader() {
  const { logout, authUser, updateProfile } = useAuthStore();
  const { isSoundEnabled, toggleSound } = useChatStore();

  const [selectedImg, setSelectedImg] = useState(null);
  const fileInputRef = useRef(null);

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.readAsDataURL(file);

    reader.onloadend = async () => {
      const base64Image = reader.result;
      setSelectedImg(base64Image);
      await updateProfile({ profilePic: base64Image });
    };
  };

  // ✅ GUARD: prevent crash when authUser is null
  if (!authUser) {
    return (
      <div className="profile-header">
        <p className="profile-loading">Loading...</p>
      </div>
    );
  }

  return (
    <div className="profile-header">

      {/* LEFT */}
      <div className="profile-left">
        <div
          className="avatar-wrapper"
          onClick={() => fileInputRef.current.click()}
        >
          <img
            src={selectedImg || authUser.profilePic || "/avatar.png"}
            alt="user"
          />
          <div className="avatar-overlay">Change</div>
        </div>

        <input
          type="file"
          accept="image/*"
          ref={fileInputRef}
          onChange={handleImageUpload}
          hidden
        />

        <div className="user-info">
          <h3>{authUser.fullName}</h3>
          <p>Online</p>
        </div>
      </div>

      {/* RIGHT */}
      <div className="profile-actions">
        <button onClick={logout}>
          <LogOutIcon />
        </button>

        <button
          onClick={() => {
            mouseClickSound.currentTime = 0;
            mouseClickSound.play().catch(() => {});
            toggleSound();
          }}
        >
          {isSoundEnabled ? <Volume2Icon /> : <VolumeOffIcon />}
        </button>
      </div>

    </div>
  );
}

export default ProfileHeader;