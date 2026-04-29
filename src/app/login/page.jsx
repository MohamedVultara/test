"use client";
import { useState, useEffect } from "react";

export default function LoginPage() {
  const [role, setRole] = useState("buyer"); // buyer | factory | admin
  const [form, setForm] = useState({ email: "", password: "" });
  const [err, setErr] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const p = new URLSearchParams(window.location.search);
    if (p.get("role") === "factory") setRole("factory");
  }, []);

  async function submit(e) {
    e.preventDefault();
    setErr(""); setLoading(true);
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST", credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form)
      });
      const data = await res.json();
      if (!res.ok) { setErr(data.error || "Login failed"); return; }
      const r = data.user?.role;
      window.location.href = r === "admin" ? "/admin" : r === "factory" ? "/factory" : "/profile";
    } catch { setErr("Could not connect. Please try again."); }
    finally { setLoading(false); }
  }

  return (
    <div className="auth-wrap">
      {/* Left brand panel */}
      <div className="auth-left">
        <div className="auth-logo">Wasla<span>.</span>eg</div>
        <h1 style={{fontFamily:"'DM Serif Display',serif",fontSize:"2.2rem",fontWeight:400,color:"#fff",lineHeight:1.15,marginBottom:16}}>
          Welcome back to Egypt's factory marketplace
        </h1>
        <p style={{color:"rgba(255,255,255,0.6)",fontSize:"1rem",lineHeight:1.65,maxWidth:380}}>
          Connect directly with 1,000+ verified manufacturers in 10th of Ramadan. No middlemen, factory prices.
        </p>
        <div style={{marginTop:40,display:"flex",flexDirection:"column",gap:14}}>
          {[["🏭","For Factories","Manage products, receive buyer requests, grow your business."],
            ["🛍️","For Buyers","Browse, compare, and order from verified factories."],
            ["⚙️","For Admins","Manage the entire platform from one dashboard."],
          ].map(([ic,t,d]) => (
            <div key={t} style={{display:"flex",gap:12,alignItems:"flex-start"}}>
              <span style={{fontSize:"1.2rem",marginTop:2}}>{ic}</span>
              <div>
                <div style={{color:"#fff",fontWeight:600,fontSize:"0.9rem"}}>{t}</div>
                <div style={{color:"rgba(255,255,255,0.5)",fontSize:"0.82rem",lineHeight:1.5}}>{d}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Right form panel */}
      <div className="auth-right">
        <div className="auth-form-wrap">
          <a href="/" className="btn btn-ghost btn-sm" style={{marginBottom:24,display:"inline-flex"}}>← Back to home</a>

          <div className="auth-title">Sign in to Wasla</div>
          <div className="auth-sub">Access your dashboard below</div>

          {/* Role selector */}
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:8,marginBottom:24}}>
            {[["buyer","🛍️","Buyer"],["factory","🏭","Factory"],["admin","⚙️","Admin"]].map(([r,ic,l]) => (
              <button key={r} type="button"
                onClick={() => { setRole(r); setForm({email:"",password:""}); }}
                style={{
                  padding:"10px 8px",border:`2px solid ${role===r?"var(--primary)":"var(--border)"}`,
                  borderRadius:8,background:role===r?"var(--primary-light)":"transparent",
                  cursor:"pointer",display:"flex",flexDirection:"column",alignItems:"center",gap:4,
                  color:role===r?"var(--primary)":"var(--text-secondary)",fontWeight:role===r?600:400,fontSize:"0.82rem"
                }}>
                <span style={{fontSize:"1.2rem"}}>{ic}</span>{l}
              </button>
            ))}
          </div>

          <form onSubmit={submit}>
            <div className="form-group">
              <label className="form-label">Email address</label>
              <input className="form-input" type="email" placeholder="you@example.com"
                value={form.email} onChange={e => setForm({...form,email:e.target.value})} required />
            </div>
            <div className="form-group">
              <label className="form-label">Password</label>
              <input className="form-input" type="password" placeholder="••••••••"
                value={form.password} onChange={e => setForm({...form,password:e.target.value})} required />
            </div>

            {/* Demo credentials hint */}
            <div className="alert alert-info" style={{marginBottom:16,fontSize:"0.8rem"}}>
              {role==="admin" && <span>Demo: admin@wasla.local / Admin@12345</span>}
              {role==="factory" && <span>Demo: startex@demo.local / Password123!</span>}
              {role==="buyer" && <span>Create a buyer account to get started.</span>}
            </div>

            {err && <div className="alert alert-danger" style={{marginBottom:16}}>{err}</div>}

            <button className="btn btn-primary btn-block btn-lg" type="submit" disabled={loading}>
              {loading ? "Signing in…" : `Sign in as ${role}`}
            </button>
          </form>

          <div className="auth-link">
            Don't have an account? <a href="/signup">Create one free</a>
          </div>
        </div>
      </div>
    </div>
  );
}
