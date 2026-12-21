import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { Link2, LogOut } from "lucide-react";
import { useAuth } from "../context/AuthContext";

export default function AppLayout({ children }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  function handleLogout() { logout(); navigate("/login"); }
  return <div className="app-shell">
    <header className="topbar"><Link to="/" className="brand"><span className="brand-icon"><Link2 size={20}/></span> LinkLite</Link>
      <div className="top-actions"><span className="user-email">{user?.email}</span><button className="button ghost small" onClick={handleLogout}><LogOut size={16}/> Logout</button></div>
    </header>
    <main className="main-content">{children}</main>
    <footer>Make every link shorter. <span>© {new Date().getFullYear()} LinkLite</span></footer>
  </div>;
}