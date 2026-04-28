"use client";
import { useEffect, useState } from "react";

export default function AdminPage() {
  const [me, setMe] = useState(null);
  const [form, setForm] = useState({
    name: "", email: "", password: "", city: "10th of Ramadan", category: "general", phone: ""
  });
  const [msg, setMsg] = useState("");

  useEffect(() => {
    fetch("/api/me", { credentials: "include" }).then(r => r.json()).then(d => setMe(d.user || null));
  }, []);

  async function createFactoryUser(e) {
    e.preventDefault();
    setMsg("");
    const res = await fetch("/api/admin/create-factory-user", {
      method: "POST",
      credentials: "include",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form)
    });
    const data = await res.json();
    setMsg(res.ok ? "Created successfully" : (data.error || "Failed"));
  }

  if (!me) return <div className="container"><h1>Admin</h1><p>Please log in first.</p></div>;
  if (me.role !== "admin") return <div className="container"><h1>Admin</h1><p>Forbidden</p></div>;

  return (
    <div className="container">
      <h1>Admin</h1>
      <div className="card" style={{padding:18,maxWidth:560}}>
        <h3>Create factory customer</h3>
        <form onSubmit={createFactoryUser}>
          <label className="label">Factory name</label>
          <input value={form.name} onChange={(e)=>setForm({...form,name:e.target.value})} />
          <div style={{height:10}} />
          <label className="label">Email</label>
          <input value={form.email} onChange={(e)=>setForm({...form,email:e.target.value})} />
          <div style={{height:10}} />
          <label className="label">Password</label>
          <input value={form.password} onChange={(e)=>setForm({...form,password:e.target.value})} />
          <div style={{height:10}} />
          <label className="label">City</label>
          <input value={form.city} onChange={(e)=>setForm({...form,city:e.target.value})} />
          <div style={{height:10}} />
          <label className="label">Category</label>
          <input value={form.category} onChange={(e)=>setForm({...form,category:e.target.value})} />
          <div style={{height:10}} />
          <label className="label">Phone</label>
          <input value={form.phone} onChange={(e)=>setForm({...form,phone:e.target.value})} />
          <div style={{height:12}} />
          <button className="btn primary" type="submit">Create</button>
        </form>
        {msg ? <p>{msg}</p> : null}
      </div>
    </div>
  );
}
