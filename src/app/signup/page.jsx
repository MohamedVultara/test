"use client";
import { useState, useEffect } from "react";

export default function SignupPage() {
  const [role, setRole] = useState("buyer");
  const [form, setForm] = useState({ name:"", email:"", password:"", confirmPassword:"" });
  const [err, setErr] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const p = new URLSearchParams(window.location.search);
    if (p.get("role") === "factory") setRole("factory");
  }, []);

  async function submit(e) {
    e.preventDefault(); setErr("");
    if (form.password !== form.confirmPassword) { setErr("Passwords do not match"); return; }
    if (form.password.length < 8) { setErr("Password must be at least 8 characters"); return; }
    setLoading(true);
    try {
      const res = await fetch("/api/auth/signup", {
        method:"POST", credentials:"include",
        headers:{"Content-Type":"application/json"},
        body: JSON.stringify({ name:form.name, email:form.email, password:form.password, role })
      });
      const data = await res.json();
      if (!res.ok) { setErr(data.error || "Signup failed"); return; }
      window.location.href = role === "factory" ? "/factory" : "/profile";
    } catch { setErr("Could not connect. Please try again."); }
    finally { setLoading(false); }
  }

  return (
    <div className="auth-wrap">
      <div className="auth-left">
        <div className="auth-logo">Wasla<span>.</span>eg</div>
        <h1 style={{fontFamily:"'DM Serif Display',serif",fontSize:"2rem",fontWeight:400,color:"#fff",lineHeight:1.15,marginBottom:16}}>
          {role === "factory" ? "List your factory for free" : "Start buying from Egyptian factories"}
        </h1>
        <p style={{color:"rgba(255,255,255,0.6)",lineHeight:1.65,maxWidth:360}}>
          {role === "factory"
            ? "Reach retailers across all of Egypt. Add your products, set prices, receive order requests — completely free to start."
            : "Access 1,000+ verified factories, compare prices, and place orders directly. No middlemen, no markups."}
        </p>
        <div style={{marginTop:36,display:"flex",flexDirection:"column",gap:10}}>
          {(role === "factory"
            ? ["Free factory listing","Product catalog with photos","WhatsApp order notifications","Reach all of Egypt"]
            : ["Browse 1,000+ factories","Direct factory prices","WhatsApp order requests","No middleman fee"]
          ).map(item => (
            <div key={item} style={{display:"flex",gap:10,alignItems:"center"}}>
              <span style={{color:"#C8831A",fontWeight:700}}>✓</span>
              <span style={{color:"rgba(255,255,255,0.75)",fontSize:"0.9rem"}}>{item}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="auth-right">
        <div className="auth-form-wrap">
          <a href="/" className="btn btn-ghost btn-sm" style={{marginBottom:24,display:"inline-flex"}}>← Back to home</a>

          <div className="auth-title">Create your account</div>
          <div className="auth-sub">Join Wasla.eg for free</div>

          {/* Role picker */}
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10,marginBottom:24}}>
            {[["buyer","🛍️","I'm a Buyer","Retailer, distributor, or shop owner"],
              ["factory","🏭","I'm a Factory","Manufacturer or industrial producer"]
            ].map(([r,ic,t,d]) => (
              <button key={r} type="button" onClick={() => setRole(r)}
                style={{padding:"12px",border:`2px solid ${role===r?"var(--primary)":"var(--border)"}`,
                  borderRadius:10,background:role===r?"var(--primary-light)":"transparent",
                  cursor:"pointer",textAlign:"left",color:role===r?"var(--primary)":"var(--text-secondary)"}}>
                <div style={{fontSize:"1.4rem",marginBottom:4}}>{ic}</div>
                <div style={{fontWeight:700,fontSize:"0.875rem",marginBottom:2}}>{t}</div>
                <div style={{fontSize:"0.75rem",opacity:0.75,lineHeight:1.3}}>{d}</div>
              </button>
            ))}
          </div>

          <form onSubmit={submit}>
            <div className="form-group">
              <label className="form-label">{role==="factory" ? "Factory / Company name" : "Your full name"}</label>
              <input className="form-input" placeholder={role==="factory"?"e.g. El Masry Textiles":"Ahmed Hassan"}
                value={form.name} onChange={e => setForm({...form,name:e.target.value})} required />
            </div>
            <div className="form-group">
              <label className="form-label">Email address</label>
              <input className="form-input" type="email" placeholder="you@example.com"
                value={form.email} onChange={e => setForm({...form,email:e.target.value})} required />
            </div>
            <div className="form-row">
              <div className="form-group">
                <label className="form-label">Password</label>
                <input className="form-input" type="password" placeholder="Min. 8 characters"
                  value={form.password} onChange={e => setForm({...form,password:e.target.value})} required />
              </div>
              <div className="form-group">
                <label className="form-label">Confirm password</label>
                <input className="form-input" type="password" placeholder="Repeat password"
                  value={form.confirmPassword} onChange={e => setForm({...form,confirmPassword:e.target.value})} required />
              </div>
            </div>

            {err && <div className="alert alert-danger" style={{marginBottom:16}}>{err}</div>}

            <button className="btn btn-primary btn-block btn-lg" type="submit" disabled={loading}>
              {loading ? "Creating account…" : `Create ${role} account — free`}
            </button>
          </form>

          <div className="auth-link">
            Already have an account? <a href="/login">Sign in</a>
          </div>
        </div>
      </div>
    </div>
  );
}
