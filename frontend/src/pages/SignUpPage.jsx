import { useState } from "react";
import { useAuthStore } from "../store/useAuthStore";
import { MessageCircleIcon, LockIcon, MailIcon, UserIcon, LoaderIcon } from "lucide-react";
import { Link } from "react-router";

function SignUpPage() {
  const [formData, setFormData] = useState({ fullName: "", email: "", password: "" });
  const { signup, isSigningUp } = useAuthStore();

  const handleSubmit = (e) => {
    e.preventDefault();
    signup(formData);
  };

  return (
<div className="auth-container">
  <div className="auth-card">

    {/* HEADER */}
    <div className="auth-header">
      <MessageCircleIcon className="icon" />
      <h2>Create Account</h2>
      <p>Sign up for a new account</p>
    </div>

    {/* FORM */}
    <form onSubmit={handleSubmit} className="auth-form">

      {/* FULL NAME */}
      <div className="input-group">
        <label>Full Name</label>
        <div className="input-wrapper">
          <UserIcon />
          <input
            type="text"
            value={formData.fullName}
            onChange={(e) =>
              setFormData({ ...formData, fullName: e.target.value })
            }
            placeholder="John Doe"
          />
        </div>
      </div>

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
      <button type="submit" disabled={isSigningUp}>
        {isSigningUp ? <LoaderIcon className="spinner" /> : "Create Account"}
      </button>
    </form>

    {/* FOOTER */}
    <div className="auth-footer">
      <Link to="/login">Already have an account? Login</Link>
    </div>

  </div>
</div>
  );
}
export default SignUpPage;
