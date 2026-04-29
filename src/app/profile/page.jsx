"use client";
import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function ProfilePage() {
  const [me, setMe] = useState(null);
  const [factories, setFactories] = useState([]);
  const [form, setForm] = useState({ name:"", email:"", password:"" });
  const [msg, setMsg] = useState(""); const [err, setErr] = useState(""); const [saving, setSaving] = useState(false);

  useEffect(() => {
    fetch("/api/profile", { credentials:"include" }).then(r=>r.json()).then(d => {
      if (!d.user) { window.location.href = "/login"; return; }
      setMe(d.user); setFactories(d.factories||[]);
      setForm({ name: d.user.name||"", email: d.user.email||"", password:"" });
    });
  }, []);

  async function save(e) {
    e.preventDefault(); setMsg(""); setErr(""); setSaving(true);
    const res = await fetch("/api/me", { method:"POST", credentials:"include", headers:{"Content-Type":"application/json"}, body: JSON.stringify(form) });
    const d = await res.json();
    if (res.ok) { setMe(d.user); setMsg("Saved!"); setForm(f=>({...f,password:""})); }
    else setErr(d.error||"Error saving");
    setSaving(false); setTimeout(()=>{setMsg("");setErr("");},3000);
  }

  if (!me) return <div><Navbar /><div className="empty" style={{paddingTop:80}}><div className="empty-icon">⏳</div></div></div>;

  return (
    <div>
      <Navbar />
      <div className="page-header">
        <div className="container">
          <div className="breadcrumb"><a href="/">Home</a><span className="breadcrumb-sep">›</span>My Account</div>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:12}}>
            <h1 style={{fontSize:"1.5rem",fontWeight:800}}>My Account</h1>
            <span className={`badge ${me.role==="admin"?"badge-danger":me.role==="factory"?"badge-primary":"badge-gray"}`}>{me.role}</span>
          </div>
        </div>
      </div>

      <div className="container" style={{paddingTop:32,paddingBottom:80}}>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:24,maxWidth:860}}>
          {/* Profile form */}
          <div className="card">
            <div className="card-header"><h3 style={{fontWeight:700}}>Account details</h3></div>
            <form onSubmit={save}>
              <div className="card-body">
                <div className="form-group"><label className="form-label">Full name</label>
                  <input className="form-input" value={form.name} onChange={e=>setForm({...form,name:e.target.value})} required /></div>
                <div className="form-group"><label className="form-label">Email</label>
                  <input className="form-input" type="email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} required /></div>
                <div className="form-group"><label className="form-label">New password <span style={{color:"var(--text-muted)",fontWeight:400}}>(leave blank to keep)</span></label>
                  <input className="form-input" type="password" placeholder="••••••••" value={form.password} onChange={e=>setForm({...form,password:e.target.value})} /></div>
                {msg && <div className="alert alert-success">{msg}</div>}
                {err && <div className="alert alert-danger">{err}</div>}
              </div>
              <div className="card-footer" style={{display:"flex",justifyContent:"flex-end"}}>
                <button className="btn btn-primary" type="submit" disabled={saving}>{saving?"Saving…":"Save changes"}</button>
              </div>
            </form>
          </div>

          {/* Info + factories */}
          <div style={{display:"flex",flexDirection:"column",gap:20}}>
            <div className="card">
              <div className="card-body">
                <div style={{fontSize:"0.75rem",color:"var(--text-muted)",fontWeight:700,textTransform:"uppercase",letterSpacing:"0.07em",marginBottom:12}}>Quick actions</div>
                {me.role === "factory" && <a href="/factory" className="btn btn-primary btn-block" style={{marginBottom:8}}>🏭 Go to Factory Dashboard</a>}
                {me.role === "admin" && <a href="/admin" className="btn btn-primary btn-block" style={{marginBottom:8}}>⚙️ Go to Admin Panel</a>}
                <a href="/" className="btn btn-ghost btn-block">Browse factories</a>
              </div>
            </div>
            {factories.length > 0 && (
              <div className="card">
                <div className="card-header"><h3 style={{fontWeight:700,fontSize:"0.95rem"}}>My factories</h3></div>
                <div>
                  {factories.map(f=>(
                    <a key={f._id} href={`/factory/${f.slug}`} style={{display:"flex",alignItems:"center",gap:12,padding:"12px 20px",borderBottom:"1px solid var(--border)",color:"inherit"}}>
                      <div style={{flex:1}}>
                        <div style={{fontWeight:600,fontSize:"0.9rem"}}>{f.name}</div>
                        <div style={{fontSize:"0.78rem",color:"var(--text-muted)"}}>{f.city} · {(f.products||[]).length} products</div>
                      </div>
                      <span className={`badge ${f.status==="published"?"badge-success":"badge-warning"}`}>{f.status}</span>
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
