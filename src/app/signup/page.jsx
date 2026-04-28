"use client";
import { useState } from "react";

export default function SignupPage() {
  const [form, setForm] = useState({ name: "", email: "", password: "", role: "buyer" });
  const [err, setErr] = useState("");
  async function submit(e) {
    e.preventDefault();
    setErr("");
    const res = await fetch("/api/auth/signup", {
      method: "POST",
      credentials: "include",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form)
    });
    const data = await res.json();
    if (!res.ok) return setErr(data.error || "Signup failed");
    window.location.href = form.role === "factory" ? "/factory" : "/";
  }

  return (
    <div className="container">
      <h1>Sign up</h1>
      <form className="card" style={{padding:18,maxWidth:460}} onSubmit={submit}>
        <label className="label">Name</label>
        <input value={form.name} onChange={(e)=>setForm({...form,name:e.target.value})} />
        <div style={{height:12}} />
        <label className="label">Email</label>
        <input value={form.email} onChange={(e)=>setForm({...form,email:e.target.value})} />
        <div style={{height:12}} />
        <label className="label">Password</label>
        <input type="password" value={form.password} onChange={(e)=>setForm({...form,password:e.target.value})} />
        <div style={{height:12}} />
        <label className="label">Role</label>
        <select value={form.role} onChange={(e)=>setForm({...form,role:e.target.value})}>
          <option value="buyer">Buyer</option>
          <option value="factory">Factory</option>
        </select>
        {err ? <p style={{color:"crimson"}}>{err}</p> : null}
        <div style={{height:12}} />
        <button className="btn primary" type="submit">Create account</button>
      </form>
    </div>
  );
}
