"use client";
import { useState, useEffect } from "react";

export default function Navbar({ showSearch = false, onSearch }) {
  const [me, setMe] = useState(null);
  const [q, setQ] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    fetch("/api/me", { credentials: "include" })
      .then(r => r.json())
      .then(d => setMe(d.user || null))
      .catch(() => {});
  }, []);

  async function logout() {
    await fetch("/api/auth/logout", { method: "POST", credentials: "include" });
    window.location.href = "/";
  }

  function handleSearch(e) {
    e.preventDefault();
    if (onSearch) onSearch(q);
    else window.location.href = `/?q=${encodeURIComponent(q)}`;
  }

  const dashLink = me?.role === "admin"
    ? { href: "/admin", label: "Admin Panel" }
    : me?.role === "factory"
    ? { href: "/factory", label: "My Factory" }
    : me?.role === "buyer"
    ? { href: "/profile", label: "My Account" }
    : null;

  return (
    <nav className="nav">
      <div className="nav-inner">
        {/* Brand */}
        <a href="/" className="nav-brand">
          Wasla<span className="dot">.</span><span className="sub">eg</span>
        </a>

        {/* Search */}
        {showSearch && (
          <form className="nav-search" onSubmit={handleSearch} style={{flex:1,maxWidth:440}}>
            <span className="nav-search-icon">⌕</span>
            <input
              value={q}
              onChange={e => setQ(e.target.value)}
              placeholder="Search factories, products, categories..."
            />
          </form>
        )}

        {/* Links */}
        <div className="nav-links">
          <a href="/" className="nav-link">Browse</a>
          {me ? (
            <>
              {dashLink && <a href={dashLink.href} className="nav-link">{dashLink.label}</a>}
              <div className="nav-divider" />
              <span className="nav-link" style={{color:"rgba(255,255,255,0.55)",cursor:"default"}}>
                {me.name?.split(" ")[0]}
              </span>
              <button className="nav-link" onClick={logout} style={{cursor:"pointer"}}>Logout</button>
            </>
          ) : (
            <>
              <a href="/login" className="nav-link">Login</a>
              <div className="nav-divider" />
              <a href="/signup" className="btn btn-nav">Join free</a>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
