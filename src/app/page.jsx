"use client";
import { useEffect, useMemo, useState, useCallback } from "react";
import { CATEGORIES } from "./data";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

export default function HomePage() {
  const [q, setQ] = useState("");
  const [category, setCategory] = useState("all");
  const [factories, setFactories] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchFactories = useCallback(() => {
    setLoading(true);
    const params = new URLSearchParams();
    if (q) params.set("q", q);
    if (category && category !== "all") params.set("category", category);
    fetch(`/api/factories?${params}`)
      .then(r => r.json())
      .then(d => { setFactories(d.factories || []); setLoading(false); })
      .catch(() => setLoading(false));
  }, [q, category]);

  useEffect(() => {
    const t = setTimeout(fetchFactories, q ? 300 : 0);
    return () => clearTimeout(t);
  }, [fetchFactories, q]);

  // Check URL params on load
  useEffect(() => {
    const p = new URLSearchParams(window.location.search);
    const pq = p.get("q"); const pc = p.get("category");
    if (pq) setQ(pq);
    if (pc) setCategory(pc);
  }, []);

  const cats = useMemo(() => CATEGORIES, []);

  function getCatLabel(catId) {
    return cats.find(c => c.id === catId)?.labelEn || catId;
  }

  function getInitials(name) {
    return (name || "?").split(" ").map(w => w[0]).join("").slice(0, 2).toUpperCase();
  }

  const browsing = category !== "all" || q;

  return (
    <div>
      <Navbar showSearch />

      {/* Hero — only show when not searching */}
      {!browsing && (
        <section className="hero">
          <div className="container" style={{maxWidth:680}}>
            <div className="hero-eyebrow">🏭 10th of Ramadan City · 1,000+ Factories · Sharqia Governorate</div>
            <h1>Buy direct from <em>Egyptian factories</em> — zero middlemen</h1>
            <p>Wasla connects retail shops across Egypt directly to verified manufacturers. Factory prices, no markups, delivered to your store.</p>
            <div className="hero-actions">
              <a href="#browse" className="btn btn-white btn-lg">Browse factories</a>
              <a href="/signup?role=factory" className="btn btn-nav btn-lg">List my factory</a>
            </div>
            <div className="hero-stats">
              {[["1,000+","Factories"],["8+","Categories"],["0%","Middleman fee"],["Free","To browse"]].map(([v,l]) => (
                <div key={l}>
                  <div className="hero-stat-val">{v}</div>
                  <div className="hero-stat-lbl">{l}</div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Category Sub-nav */}
      <div className="subnav" id="browse">
        <div className="subnav-inner">
          {cats.map(c => (
            <button
              key={c.id}
              className={`subnav-btn${category === c.id ? " active" : ""}`}
              onClick={() => setCategory(c.id)}
            >
              {c.labelEn}
            </button>
          ))}
        </div>
      </div>

      {/* Browse section */}
      <div className="container" style={{paddingTop:36, paddingBottom:60}}>
        {/* Search bar + filter row */}
        <div style={{display:"flex",gap:12,marginBottom:24,flexWrap:"wrap",alignItems:"center"}}>
          <input
            className="form-input"
            style={{flex:1,minWidth:240}}
            placeholder="Search factories, products, categories..."
            value={q}
            onChange={e => setQ(e.target.value)}
          />
          {(q || category !== "all") && (
            <button className="btn btn-ghost btn-sm" onClick={() => { setQ(""); setCategory("all"); }}>
              Clear filters
            </button>
          )}
          <span style={{fontSize:"0.85rem",color:"var(--text-muted)",whiteSpace:"nowrap"}}>
            {loading ? "Loading…" : `${factories.length} factories`}
          </span>
        </div>

        {/* Section heading */}
        <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:20}}>
          <div>
            <h2 style={{fontSize:"1.25rem",fontWeight:700,marginBottom:2}}>
              {category !== "all" ? getCatLabel(category) : "All factories"}
            </h2>
            {q && <p style={{fontSize:"0.85rem",color:"var(--text-muted)"}}>Results for "{q}"</p>}
          </div>
          <a href="/signup?role=factory" className="btn btn-outline btn-sm">+ List your factory</a>
        </div>

        {/* Factory grid */}
        {loading ? (
          <div className="empty"><div className="empty-icon">⏳</div><p>Loading factories…</p></div>
        ) : factories.length === 0 ? (
          <div className="empty">
            <div className="empty-icon">🏭</div>
            <h3>No factories found</h3>
            <p>Try a different category or search term.</p>
            <button className="btn btn-outline" onClick={() => { setQ(""); setCategory("all"); }}>Clear search</button>
          </div>
        ) : (
          <div className="factory-grid">
            {factories.map(f => (
              <a key={f._id} href={`/factory/${f.slug}`} className="factory-card">
                <div className="factory-card-banner">
                  <div className="factory-card-logo">{getInitials(f.name)}</div>
                </div>
                <div className="factory-card-body">
                  <div style={{display:"flex",alignItems:"flex-start",justifyContent:"space-between",gap:8}}>
                    <div className="factory-card-name">{f.name}</div>
                    {f.verified && <span className="badge badge-accent" style={{flexShrink:0}}>✓ Verified</span>}
                  </div>
                  <div className="factory-card-meta">📍 {f.city} · {getCatLabel(f.category)}</div>
                  <div className="factory-card-desc">{f.description || "No description provided."}</div>
                  <div className="factory-card-tags">
                    {(f.categories || []).slice(0,3).map(c => <span key={c} className="tag">{c}</span>)}
                    {(f.products||[]).length > 0 && <span className="tag" style={{background:"var(--primary-light)",color:"var(--primary)",border:"none"}}>{(f.products||[]).length} products</span>}
                  </div>
                </div>
                <div className="factory-card-footer">
                  <div>
                    <div style={{fontSize:"0.72rem",color:"var(--text-muted)"}}>Min. order</div>
                    <div style={{fontWeight:700,color:"var(--primary)"}}>EGP {(f.minOrder||0).toLocaleString()}</div>
                  </div>
                  <span className="btn btn-primary btn-sm">View factory →</span>
                </div>
              </a>
            ))}
          </div>
        )}
      </div>

      {/* How it works */}
      <div className="section-alt">
        <div className="container">
          <div className="section-header" style={{textAlign:"center",maxWidth:540,margin:"0 auto 36px"}}>
            <h2>How Wasla works</h2>
            <p>Three steps from discovery to delivery — no office, no middlemen</p>
          </div>
          <div className="steps">
            {[
              ["01","Browse factories","Discover verified manufacturers by category, product, or minimum order."],
              ["02","Request an order","Send a WhatsApp-connected order request. No upfront payment needed."],
              ["03","Receive your goods","Factory confirms and ships directly to your store. Pay on delivery."],
            ].map(([n,t,d]) => (
              <div key={n} className="step">
                <div className="step-num">{n}</div>
                <h4>{t}</h4>
                <p>{d}</p>
              </div>
            ))}
          </div>
          <div style={{textAlign:"center",marginTop:36,display:"flex",gap:12,justifyContent:"center",flexWrap:"wrap"}}>
            <a href="/signup?role=buyer" className="btn btn-primary">Start buying</a>
            <a href="/signup?role=factory" className="btn btn-outline">List my factory</a>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
