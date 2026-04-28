"use client";
import { useEffect, useState } from "react";

export default function FactoryPage() {
  const [me, setMe] = useState(null);
  const [form, setForm] = useState({
    name: "", city: "10th of Ramadan", category: "textiles", description: "", minOrder: 0,
    phone: "", whatsapp: "", email: ""
  });
  const [msg, setMsg] = useState("");

  useEffect(() => {
    fetch("/api/me", { credentials: "include" }).then(r => r.json()).then(d => setMe(d.user || null));
  }, []);

  async function save(e) {
    e.preventDefault();
    setMsg("");
    const slug = form.name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
    const res = await fetch("/api/factories", {
      method: "POST",
      credentials: "include",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...form, slug, status: "draft", verified: false })
    });
    const data = await res.json();
    setMsg(res.ok ? "Factory page created" : (data.error || "Failed"));
  }

  if (!me) return <div className="container"><h1>Factory page</h1><p>Please log in first.</p></div>;
  if (me.role !== "factory" && me.role !== "admin") return <div className="container"><h1>Factory page</h1><p>Forbidden</p></div>;

  return (
    <div className="container">
      <h1>Factory dashboard</h1>
      <div className="card" style={{padding:18,maxWidth:680}}>
        <form onSubmit={save}>
          <label className="label">Factory name</label>
          <input value={form.name} onChange={(e)=>setForm({...form,name:e.target.value})} />
          <div style={{height:10}} />
          <label className="label">City</label>
          <input value={form.city} onChange={(e)=>setForm({...form,city:e.target.value})} />
          <div style={{height:10}} />
          <label className="label">Category</label>
          <input value={form.category} onChange={(e)=>setForm({...form,category:e.target.value})} />
          <div style={{height:10}} />
          <label className="label">Description</label>
          <textarea rows="4" value={form.description} onChange={(e)=>setForm({...form,description:e.target.value})} />
          <div style={{height:10}} />
          <label className="label">Minimum order</label>
          <input type="number" value={form.minOrder} onChange={(e)=>setForm({...form,minOrder:Number(e.target.value)})} />
          <div style={{height:10}} />
          <label className="label">Phone</label>
          <input value={form.phone} onChange={(e)=>setForm({...form,phone:e.target.value})} />
          <div style={{height:10}} />
          <label className="label">WhatsApp</label>
          <input value={form.whatsapp} onChange={(e)=>setForm({...form,whatsapp:e.target.value})} />
          <div style={{height:10}} />
          <label className="label">Email</label>
          <input value={form.email} onChange={(e)=>setForm({...form,email:e.target.value})} />
          <div style={{height:12}} />
          <button className="btn primary" type="submit">Save</button>
        </form>
        {msg ? <p>{msg}</p> : null}
      </div>
    </div>
  );
}
