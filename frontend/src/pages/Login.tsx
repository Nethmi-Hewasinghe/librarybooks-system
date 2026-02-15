import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { loginUser } from "../api/authApi";
import "../styles/auth.css";

export default function Login() {
  const navigate = useNavigate();
  const location = useLocation();
  const from = (location.state as any)?.from || "/books";

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const onLogin = async () => {
    setError("");

    if (!email.trim() || !password.trim()) {
      return setError("Email and password are required.");
    }

    setLoading(true);
    try {
      const data = await loginUser({ email, password });
      

      localStorage.setItem("token", data.token);
      localStorage.setItem("username", data.email); // or full name if backend returns it

      navigate(from, { replace: true });
    } catch (e: any) {
      setError(e?.message ?? "Login failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-wrap">
      <div className="auth-card">
        <div className="auth-header">
          <img className="auth-logo" src="/logo.jpg" alt="LibraryBooks Logo" />
          <h1 className="auth-title">Welcome back</h1>
          <p className="auth-subtitle">Login to continue.</p>
        </div>

        {error && <div className="error">{error}</div>}

        <div className="field">
          <label>Email</label>
          <input className="input" value={email} onChange={(e) => setEmail(e.target.value)} />
        </div>

        <div className="field">
          <label>Password</label>
          <input className="input" type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
        </div>

        <button className="full-btn" onClick={onLogin} disabled={loading}>
          {loading ? "Logging in..." : "Login"}
        </button>

        <div className="link-row">
          No account? <Link to="/register">Register</Link>
        </div>
      </div>
    </div>
  );
}
