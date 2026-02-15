import { Outlet } from "react-router-dom";
import NavBar from "./NavBar";
import "../styles/globals.css";

export default function Layout() {
  return (
    <div className="app">
      <NavBar />
      <main className="app-main">
        <Outlet />
      </main>
      <footer className="app-footer">
        <div className="container footer-inner">
          <div>
            <strong>LibraryBooks</strong> — Manage your book collection easily.
          </div>
          
        </div>
      </footer>
    </div>
  );
}
