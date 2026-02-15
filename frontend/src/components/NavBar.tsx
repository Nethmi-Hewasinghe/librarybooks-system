import { NavLink, useNavigate } from "react-router-dom";
import "../styles/navbar.css";

export default function NavBar() {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");
  const email = localStorage.getItem("email");
  const displayName = localStorage.getItem("displayName");

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("email");
    localStorage.removeItem("displayName");
    navigate("/login", { replace: true });
  };

  return (
    <header className="nav">
      <div className="container nav-inner">
        <div className="brand" onClick={() => navigate("/")}>
          <img
            className="brand-logo"
            src="/logo.png"
            alt="LibraryBooks"
            onError={(e) => (e.currentTarget.style.display = "none")}
          />
          <div className="brand-text">
            <div className="brand-name">LibraCore</div>
            <div className="brand-tag">Library Management System</div>
          </div>
        </div>

        <nav className="nav-links">
          <NavLink className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")} to="/">
            Home
          </NavLink>

          {token && (
            <NavLink className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")} to="/books">
              Books
            </NavLink>
          )}
        </nav>

        <div className="nav-actions">
          {!token ? (
            <>
              <NavLink className="btn btn-ghost" to="/login">
                Login
              </NavLink>
              <NavLink className="btn btn-primary" to="/register">
                Register
              </NavLink>
            </>
          ) : (
            <>
              <div className="nav-user">
                {displayName ? displayName : email ? email : "Logged in"}
              </div>
              <button className="btn btn-danger" onClick={logout}>
                Logout
              </button>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
