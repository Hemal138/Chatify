import { useState } from "react";
import { useAuthStore } from "../store/useAuthStore";
import {
  MessageCircleIcon,
  MailIcon,
  LoaderIcon,
  LockIcon,
} from "lucide-react";
import { Link } from "react-router";
import "..//style/login.css";
function LoginPage() {
  const [formData, setFormData] = useState({ email: "", password: "" });
  const { login, isLoggingIn } = useAuthStore();

  const handleSubmit = (e) => {
    e.preventDefault();
    login(formData);
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        {/* HEADER */}
        <div className="auth-header">
          <MessageCircleIcon className="icon" />
          <h2>Welcome Back</h2>
          <p>Login to your account</p>
        </div>

        {/* FORM */}
        <form onSubmit={handleSubmit} className="auth-form">
          {/* EMAIL */}
          <div className="input-group">
            <label>Email</label>
            <div className="input-wrapper">
              <MailIcon />
              <input
                type="email"
                value={formData.email}
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
                placeholder="johndoe@gmail.com"
              />
            </div>
          </div>

          {/* PASSWORD */}
          <div className="input-group">
            <label>Password</label>
            <div className="input-wrapper">
              <LockIcon />
              <input
                type="password"
                value={formData.password}
                onChange={(e) =>
                  setFormData({ ...formData, password: e.target.value })
                }
                placeholder="Enter password"
              />
            </div>
          </div>

          {/* BUTTON */}
          <button type="submit" disabled={isLoggingIn}>
            {isLoggingIn ? <LoaderIcon className="spinner" /> : "Sign In"}
          </button>
        </form>

        {/* FOOTER */}
        <div className="auth-footer">
          <Link to="/signup">Create account</Link>
        </div>
      </div>
    </div>
  );
}
export default LoginPage;
