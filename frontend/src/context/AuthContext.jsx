import React, { createContext, useContext, useState } from "react";
import api from "../api/client";

// Clear old authentication sessions once after this update
const SESSION_VERSION = "2";

if (localStorage.getItem("linklite_session_version") !== SESSION_VERSION) {
    localStorage.removeItem("linklite_token");
    localStorage.removeItem("linklite_user");

    localStorage.setItem("linklite_session_version", SESSION_VERSION);
}

const AuthContext = createContext(null);
export function AuthProvider({ children }) {
  const [token, setToken] = useState(() => localStorage.getItem("linklite_token"));
  const [user, setUser] = useState(() => {
    try { return JSON.parse(localStorage.getItem("linklite_user") || "null"); } catch { return null; }
  });

  async function login(email, password) {
    const { data } = await api.post("/auth/login", { email, password });
    const newToken = data.token;
    if (!newToken) throw new Error("Login response did not contain a token.");
    localStorage.setItem("linklite_token", newToken);
    setToken(newToken);
    const nextUser = { email };
    localStorage.setItem("linklite_user", JSON.stringify(nextUser));
    setUser(nextUser);
  }

  async function register(name, email, password) {
    await api.post("/auth/register", { name, email, password });
    await login(email, password);
  }

  function logout() {
    localStorage.removeItem("linklite_token");
    localStorage.removeItem("linklite_user");
    setToken(null); setUser(null);
  }
  return <AuthContext.Provider value={{ token, user, login, register, logout }}>{children}</AuthContext.Provider>;
}
export const useAuth = () => useContext(AuthContext);