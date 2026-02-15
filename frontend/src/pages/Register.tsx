import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { registerUser } from "../api/authApi";
import "../styles/auth.css";

export default function Register() {
  const navigate = useNavigate();

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const isValidEmail = (value: string) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());

  const onRegister = async () => {
    setError("");
    setSuccess("");

    if (!firstName.trim()) return setError("First name is required.");
    if (!lastName.trim()) return setError("Last name is required.");
    if (!isValidEmail(email)) return setError("Enter a valid email (example@gmail.com).");
    if (password.length < 6) return setError("Password must be at least 6 characters.");
    if (password !== confirmPassword) return setError("Passwords do not match.");

    setLoading(true);
    try {
      await registerUser({ firstName, lastName, email, password, confirmPassword });
      setSuccess("Registered successfully! Redirecting to login...");
      setTimeout(() => navigate("/login"), 800);
    } catch (e: any) {
      setError(e?.message ?? "Register failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-wrap">
      <div className="auth-card">
        <div className="auth-header">
          <img className="auth-logo" src="/logo.jpg" alt="LibraryBooks Logo" />
          <h1 className="auth-title">Create account</h1>
          <p className="auth-subtitle">Register to manage your library books.</p>
        </div>

        {error && <div className="error">{error}</div>}
        {success && <div className="success">{success}</div>}

        <div className="grid-2">
          <div className="field">
            <label>First Name</label>
            <input className="input" value={firstName} onChange={(e) => setFirstName(e.target.value)} />
          </div>

          <div className="field">
            <label>Last Name</label>
            <input className="input" value={lastName} onChange={(e) => setLastName(e.target.value)} />
          </div>
        </div>

        <div className="field">
          <label>Email</label>
          <input className="input" value={email} onChange={(e) => setEmail(e.target.value)} />
          <div className="help">Use a valid email address.</div>
        </div>

        <div className="field">
          <label>Password</label>
          <input className="input" type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
        </div>

        <div className="field">
          <label>Confirm Password</label>
          <input
            className="input"
            type="password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
          />
        </div>

        <button className="full-btn" onClick={onRegister} disabled={loading}>
          {loading ? "Creating..." : "Create Account"}
        </button>

        <div className="link-row">
          Already have an account? <Link to="/login">Login</Link>
        </div>
      </div>
    </div>
  );
}
