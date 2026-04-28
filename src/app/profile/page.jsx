"use client";
import { useEffect, useMemo, useState } from "react";

export default function ProfilePage() {
  const [profile, setProfile] = useState(null);
  const [factories, setFactories] = useState([]);
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [msg, setMsg] = useState("");
  const [err, setErr] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    console.log("[PROFILE PAGE] loading profile");
    setLoading(true);
    fetch("/api/profile", { credentials: "include" })
      .then((r) => r.json())
      .then((d) => {
        console.log("[PROFILE PAGE] profile response", d);
        if (d.user) {
          setProfile(d.user);
          setForm({ name: d.user.name || "", email: d.user.email || "", password: "" });
          setFactories(d.factories || []);
        } else {
          setProfile(null);
          setFactories([]);
        }
      })
      .catch((error) => {
        console.error("[PROFILE PAGE] profile fetch failed", error);
        setProfile(null);
        setFactories([]);
      })
      .finally(() => setLoading(false));
  }, []);

  async function save(e) {
    e.preventDefault();
    setMsg("");
    setErr("");

    const body = {
      name: form.name.trim(),
      email: form.email.trim().toLowerCase(),
      password: form.password.trim()
    };

    console.log("[PROFILE PAGE] save profile", body);
    const res = await fetch("/api/me", {
      method: "POST",
      credentials: "include",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body)
    });

    const data = await res.json();
    console.log("[PROFILE PAGE] save response", res.status, data);
    if (!res.ok) {
      setErr(data.error || "Could not update profile");
      return;
    }

    setProfile(data.user);
    setForm({ ...form, password: "" });
    setMsg("Profile updated successfully.");
  }

  async function logout() {
    await fetch("/api/auth/logout", { method: "POST", credentials: "include" });
    window.location.href = "/";
  }

  const categories = useMemo(
    () => Array.from(new Set(factories.flatMap((f) => f.categories || []))).filter(Boolean),
    [factories]
  );
  const services = useMemo(
    () => Array.from(new Set(factories.flatMap((f) => f.services || []))).filter(Boolean),
    [factories]
  );

  if (loading) {
    return (
      <div className="container">
        <h1>Profile</h1>
        <p>Loading your profile...</p>
      </div>
    );
  }

  if (profile === null) {
    return (
      <div className="container">
        <h1>Profile</h1>
        <p>Please log in first to view your profile.</p>
      </div>
    );
  }

  return (
    <div className="container">
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
        <div>
          <h1>Profile</h1>
          <p>Manage your account and review your owned factory categories and services.</p>
        </div>
        <button className="btn ghost" type="button" onClick={logout}>
          Logout
        </button>
      </div>

      <div className="card" style={{ padding: 18, maxWidth: 640, marginBottom: 24 }}>
        <h3>Personal data</h3>
        <form onSubmit={save}>
          <label className="label">Name</label>
          <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
          <div style={{ height: 12 }} />
          <label className="label">Email</label>
          <input value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
          <div style={{ height: 12 }} />
          <label className="label">New password</label>
          <input type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
          <div style={{ height: 16 }} />
          {err ? <p style={{ color: "crimson" }}>{err}</p> : null}
          {msg ? <p style={{ color: "green" }}>{msg}</p> : null}
          <button className="btn primary" type="submit">Save changes</button>
        </form>
      </div>

      <div className="card" style={{ padding: 18, maxWidth: 640 }}>
        <h3>Your factories</h3>
        {factories.length === 0 ? (
          <p>You have not created any factory entries yet.</p>
        ) : (
          <div style={{ display: "grid", gap: 12 }}>
            {factories.map((factory) => (
              <div key={factory._id} className="card" style={{ padding: 12 }}>
                <div style={{ display: "flex", justifyContent: "space-between", gap: 12 }}>
                  <div>
                    <div style={{ fontWeight: 700 }}>{factory.name}</div>
                    <div className="small">{factory.city} · {factory.category}</div>
                  </div>
                  <span className="pill">{factory.status || "draft"}</span>
                </div>
                <div style={{ marginTop: 10 }}>
                  <div className="small"><strong>Categories:</strong> {factory.categories?.join(", ") || "—"}</div>
                  <div className="small"><strong>Services:</strong> {factory.services?.join(", ") || "—"}</div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="card" style={{ padding: 18, maxWidth: 640, marginTop: 24 }}>
        <h3>Owned categories</h3>
        {categories.length === 0 ? <p>No categories yet.</p> : <p>{categories.join(", ")}</p>}
        <h3 style={{ marginTop: 16 }}>Provided services</h3>
        {services.length === 0 ? <p>No services yet.</p> : <p>{services.join(", ")}</p>}
      </div>
    </div>
  );
}
