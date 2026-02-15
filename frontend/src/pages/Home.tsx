import { Link } from "react-router-dom";
import "../styles/home.css";

export default function Home() {
  return (
    <div className="home-container">
      <div className="hero">
        <h1>LibraCore</h1>
        <p>
          Organize your books, track collections, and manage your digital library
          with ease.
        </p>

        <div className="hero-buttons">
          <Link to="/books">
            <button className="btn-primary">Open Library</button>
          </Link>

          <Link to="/register">
            <button className="btn-outline">Create Account</button>
          </Link>
        </div>
      </div>

      <div className="features">
        <div className="feature-card">
          <h3>📚 Add Books</h3>
          <p>Create and store book records easily.</p>
        </div>

        <div className="feature-card">
          <h3>✏️ Edit Anytime</h3>
          <p>Update book details whenever needed.</p>
        </div>

        <div className="feature-card">
          <h3>🗑 Delete</h3>
          <p>Remove books you no longer need.</p>
        </div>
      </div>
    </div>
  );
}
