"use client";
import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { CATEGORIES } from "../data";

export default function AdminPage() {
  const [me, setMe] = useState(null);
  const [factories, setFactories] = useState([]);
  const [users, setUsers] = useState([]);
  const [tab, setTab] = useState("overview");
  const [loading, setLoading] = useState(true);
  const [msg, setMsg] = useState("");

  useEffect(() => {
    fetch("/api/me", { credentials:"include" })
      .then(r => r.json())
      .then(d => {
        if (!d.user || d.user.role !== "admin") { window.location.href = "/login?role=admin"; return; }
        setMe(d.user);
        return Promise.all([
          fetch("/api/factories?all=1").then(r=>r.json()),
          fetch("/api/admin/users").then(r=>r.json()),
        ]);
      })
      .then(([fd, ud]) => {
        if (fd) setFactories(fd.factories||[]);
        if (ud) setUsers(ud.users||[]);
        setLoading(false);
      }).catch(()=>setLoading(false));
  }, []);

  async function toggleFactoryStatus(f) {
    const newStatus = f.status === "published" ? "draft" : "published";
    const res = await fetch(`/api/factories/${f.slug}`, {
      method:"PATCH", credentials:"include",
      headers:{"Content-Type":"application/json"},
      body: JSON.stringify({ status: newStatus })
    });
    if (res.ok) {
      setFactories(facs => facs.map(x => x.slug===f.slug ? {...x, status:newStatus} : x));
      setMsg(`${f.name} → ${newStatus}`); setTimeout(()=>setMsg(""),3000);
    }
  }

  async function toggleVerified(f) {
    const res = await fetch(`/api/factories/${f.slug}`, {
      method:"PATCH", credentials:"include",
      headers:{"Content-Type":"application/json"},
      body: JSON.stringify({ verified: !f.verified })
    });
    if (res.ok) {
      setFactories(facs => facs.map(x => x.slug===f.slug ? {...x, verified:!f.verified} : x));
      setMsg(`${f.name} verification updated`); setTimeout(()=>setMsg(""),3000);
    }
  }

  function getCatLabel(id) { return CATEGORIES.find(c=>c.id===id)?.labelEn||id; }

  if (loading) return <div><Navbar /><div className="empty" style={{paddingTop:80}}><div className="empty-icon">⏳</div><p>Loading admin panel…</p></div></div>;

  const published = factories.filter(f=>f.status==="published").length;
  const verified = factories.filter(f=>f.verified).length;
  const buyers = users.filter(u=>u.role==="buyer").length;
  const factoryUsers = users.filter(u=>u.role==="factory").length;

  return (
    <div>
      <Navbar />

      <div className="page-header">
        <div className="container">
          <div className="breadcrumb">Admin</div>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:12}}>
            <h1 style={{fontSize:"1.5rem",fontWeight:800}}>Admin Panel</h1>
            <div style={{display:"flex",gap:8,alignItems:"center"}}>
              {msg && <span className="badge badge-success" style={{padding:"8px 14px"}}>{msg}</span>}
              <span className="badge badge-primary">Logged as {me?.name}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="container" style={{paddingTop:28,paddingBottom:60}}>
        {/* Stats */}
        <div className="stat-grid" style={{marginBottom:28}}>
          {[
            [String(factories.length),"Total factories"],
            [String(published),"Published"],
            [String(verified),"Verified"],
            [String(users.length),"Total users"],
            [String(buyers),"Buyers"],
            [String(factoryUsers),"Factory accounts"],
          ].map(([v,l])=>(
            <div key={l} className="stat-card">
              <div className="stat-value">{v}</div>
              <div className="stat-label">{l}</div>
            </div>
          ))}
        </div>

        <div className="tabs">
          {[["overview","Overview"],["factories","Factories"],["users","Users"]].map(([id,l])=>(
            <button key={id} className={`tab-btn${tab===id?" active":""}`} onClick={()=>setTab(id)}>{l}</button>
          ))}
        </div>

        {/* Overview */}
        {tab==="overview" && (
          <div style={{display:"grid",gap:20,gridTemplateColumns:"1fr 1fr"}}>
            <div className="card">
              <div className="card-header"><h3 style={{fontWeight:700,fontSize:"1rem"}}>Recent factories</h3></div>
              <div>
                {factories.slice(0,5).map(f=>(
                  <div key={f._id} style={{display:"flex",alignItems:"center",gap:12,padding:"12px 20px",borderBottom:"1px solid var(--border)"}}>
                    <div style={{flex:1}}>
                      <div style={{fontWeight:600,fontSize:"0.9rem"}}>{f.name}</div>
                      <div style={{fontSize:"0.78rem",color:"var(--text-muted)"}}>{f.city} · {getCatLabel(f.category)}</div>
                    </div>
                    <span className={`badge ${f.status==="published"?"badge-success":"badge-warning"}`}>{f.status}</span>
                    {f.verified && <span className="badge badge-accent">✓</span>}
                  </div>
                ))}
              </div>
              <div className="card-footer"><button className="btn btn-ghost btn-sm" onClick={()=>setTab("factories")}>View all factories →</button></div>
            </div>
            <div className="card">
              <div className="card-header"><h3 style={{fontWeight:700,fontSize:"1rem"}}>Recent users</h3></div>
              <div>
                {users.slice(0,5).map(u=>(
                  <div key={u._id} style={{display:"flex",alignItems:"center",gap:12,padding:"12px 20px",borderBottom:"1px solid var(--border)"}}>
                    <div style={{flex:1}}>
                      <div style={{fontWeight:600,fontSize:"0.9rem"}}>{u.name}</div>
                      <div style={{fontSize:"0.78rem",color:"var(--text-muted)"}}>{u.email}</div>
                    </div>
                    <span className={`badge ${u.role==="admin"?"badge-danger":u.role==="factory"?"badge-primary":"badge-gray"}`}>{u.role}</span>
                  </div>
                ))}
              </div>
              <div className="card-footer"><button className="btn btn-ghost btn-sm" onClick={()=>setTab("users")}>View all users →</button></div>
            </div>
          </div>
        )}

        {/* Factories */}
        {tab==="factories" && (
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Factory</th><th>City</th><th>Category</th><th>Products</th><th>Status</th><th>Verified</th><th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {factories.length===0 && <tr><td colSpan={7} style={{textAlign:"center",color:"var(--text-muted)",padding:32}}>No factories</td></tr>}
                {factories.map(f=>(
                  <tr key={f._id}>
                    <td><div style={{fontWeight:600}}>{f.name}</div><div style={{fontSize:"0.78rem",color:"var(--text-muted)"}}>{f.ownerEmail}</div></td>
                    <td style={{color:"var(--text-secondary)"}}>{f.city}</td>
                    <td><span className="tag">{getCatLabel(f.category)}</span></td>
                    <td>{(f.products||[]).length}</td>
                    <td><span className={`badge ${f.status==="published"?"badge-success":"badge-warning"}`}>{f.status}</span></td>
                    <td><span className={`badge ${f.verified?"badge-accent":"badge-gray"}`}>{f.verified?"Yes":"No"}</span></td>
                    <td>
                      <div style={{display:"flex",gap:6}}>
                        <a href={`/factory/${f.slug}`} className="btn btn-ghost btn-sm" target="_blank">View</a>
                        <button className="btn btn-ghost btn-sm" onClick={()=>toggleFactoryStatus(f)}>{f.status==="published"?"Unpublish":"Publish"}</button>
                        <button className="btn btn-ghost btn-sm" onClick={()=>toggleVerified(f)}>{f.verified?"Unverify":"Verify"}</button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Users */}
        {tab==="users" && (
          <div className="table-wrap">
            <table>
              <thead><tr><th>Name</th><th>Email</th><th>Role</th><th>Joined</th></tr></thead>
              <tbody>
                {users.length===0 && <tr><td colSpan={4} style={{textAlign:"center",color:"var(--text-muted)",padding:32}}>No users</td></tr>}
                {users.map(u=>(
                  <tr key={u._id}>
                    <td style={{fontWeight:600}}>{u.name}</td>
                    <td style={{color:"var(--text-secondary)"}}>{u.email}</td>
                    <td><span className={`badge ${u.role==="admin"?"badge-danger":u.role==="factory"?"badge-primary":"badge-gray"}`}>{u.role}</span></td>
                    <td style={{color:"var(--text-muted)",fontSize:"0.85rem"}}>{u.createdAt ? new Date(u.createdAt).toLocaleDateString() : "—"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
      <Footer />
    </div>
  );
}
