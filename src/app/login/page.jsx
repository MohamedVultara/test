"use client";
import { useState } from "react";

export default function LoginPage() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [err, setErr] = useState("");
  const [loading, setLoading] = useState(false);

  async function submit(e) {
    e.preventDefault();
    setErr("");
    setLoading(true);
    console.log("login submit", form);

    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form)
      });
      const data = await res.json();
      console.log("login response", res.status, data);
      if (!res.ok) {
        setErr(data.error || "Login failed");
        return;
      }

      const redirectPath = data.user?.role === "admin"
        ? "/admin"
        : data.user?.role === "factory"
        ? "/factory"
        : "/";
      window.location.href = redirectPath;
    } catch (error) {
      console.error("login failed", error);
      setErr("Could not reach login server. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="container">
      <h1>Login</h1>
      <form className="card" style={{padding:18,maxWidth:420}} onSubmit={submit}>
        <label className="label">Email</label>
        <input value={form.email} onChange={(e)=>setForm({...form,email:e.target.value})} />
        <div style={{height:12}} />
        <label className="label">Password</label>
        <input type="password" value={form.password} onChange={(e)=>setForm({...form,password:e.target.value})} />
        {err ? <p style={{color:"crimson"}}>{err}</p> : null}
        <div style={{height:12}} />
        <button className="btn primary" type="submit" disabled={loading}>
          {loading ? "Logging in..." : "Login"}
        </button>
      </form>
    </div>
  );
}
