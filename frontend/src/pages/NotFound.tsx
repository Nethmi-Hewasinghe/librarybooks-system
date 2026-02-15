import { Link } from "react-router-dom";
import NavBar from "../components/NavBar";
import "../styles/layout.css";

export default function NotFound() {
  return (
    <div>
      <NavBar />
      <div className="container">
        <h1>404</h1>
        <p className="muted">Page not found.</p>
        <Link to="/" className="btn btn-primary">
          Go Home
        </Link>
      </div>
    </div>
  );
}
