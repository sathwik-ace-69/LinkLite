import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Link2, ArrowRight, LoaderCircle } from "lucide-react";
import { useAuth } from "../context/AuthContext";

export default function AuthPage({ mode }) {
  const isRegister = mode === "register";
  const { login, register } = useAuth();
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function submit(e) {
    e.preventDefault(); setError(""); setLoading(true);
    try {
      if (isRegister) await register(name.trim(), email.trim(), password);
      else await login(email.trim(), password);
      navigate("/");
    } catch (err) {
      setError(err.response?.data?.message || err.response?.data?.error || err.message || "Something went wrong.");
    } finally { setLoading(false); }
  }

  return <div className="auth-page"><div className="auth-decoration decor-one"/><div className="auth-decoration decor-two"/>
    <Link to="/login" className="auth-brand"><span className="brand-icon"><Link2 size={21}/></span> LinkLite</Link>
    <section className="auth-card">
      <div className="eyebrow">YOUR LINKS, SIMPLIFIED</div>
      <h1>{isRegister ? "Create your account" : "Welcome back"}</h1>
      <p className="muted">{isRegister ? "Start shortening and tracking your links." : "Sign in to manage your short links."}</p>
      <form onSubmit={submit} className="form">
        {isRegister && <label>Full name<input value={name} onChange={e=>setName(e.target.value)} placeholder="Your name" required minLength="2"/></label>}
        <label>Email address<input type="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="you@example.com" required/></label>
        <label>Password<input type="password" value={password} onChange={e=>setPassword(e.target.value)} placeholder="At least 6 characters" required minLength="6"/></label>
        {error && <div className="error-box">{error}</div>}
        <button className="button primary full" disabled={loading}>{loading ? <LoaderCircle className="spin" size={18}/> : <>{isRegister ? "Create account" : "Sign in"} <ArrowRight size={17}/></>}</button>
      </form>
      <p className="auth-switch">{isRegister ? "Already have an account?" : "New to LinkLite?"} <Link to={isRegister ? "/login" : "/register"}>{isRegister ? "Sign in" : "Create an account"}</Link></p>
    </section>
    <p className="auth-foot">Short links. Clear insights.</p>
  </div>;
}