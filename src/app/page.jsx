"use client";

import { useEffect, useMemo, useState } from "react";
import { CATEGORIES } from "./data";

const labels = {
  en: {
    title: "Wesal",
    subtitle: "Wholesale factories from 10th of Ramadan to retailers across Egypt.",
    browse: "Browse factories",
    login: "Login",
    signup: "Sign up",
    admin: "Admin",
    factory: "Factory page",
    language: "English / Arabic",
    search: "Search factories, products, or services...",
    featured: "Featured factories",
    how: "How it works",
    demo: "Demo-start now"
  },
  ar: {
    title: "وصال",
    subtitle: "أسواق جملة تربط مصانع العاشر من رمضان بالتجار في مصر.",
    browse: "تصفح المصانع",
    login: "تسجيل الدخول",
    signup: "إنشاء حساب",
    admin: "لوحة الإدارة",
    factory: "صفحة المصنع",
    language: "English / Arabic",
    search: "ابحث عن المصانع أو المنتجات أو الخدمات...",
    featured: "مصانع مميزة",
    how: "كيف يعمل",
    demo: "ابدأ التجربة الآن"
  }
};

function useLang() {
  const [lang, setLang] = useState("en");
  useEffect(() => {
    const saved = localStorage.getItem("wesal_lang");
    if (saved === "ar" || saved === "en") setLang(saved);
  }, []);
  useEffect(() => localStorage.setItem("wesal_lang", lang), [lang]);
  return [lang, setLang];
}

export default function HomePage() {
  const [lang, setLang] = useLang();
  const t = labels[lang];
  const [q, setQ] = useState("");
  const [category, setCategory] = useState("all");
  const [factories, setFactories] = useState([]);
  const [me, setMe] = useState(null);

  useEffect(() => {
    fetch("/api/me", { credentials: "include" })
      .then(r => r.json())
      .then(d => {
        console.log("/api/me response", d);
        setMe(d.user || null);
      })
      .catch((err) => {
        console.error("/api/me failed", err);
      });
  }, []);

  useEffect(() => {
    const params = new URLSearchParams();
    if (q) params.set("q", q);
    if (category) params.set("category", category);
    fetch(`/api/factories?${params.toString()}`)
      .then(r => r.json())
      .then(d => setFactories(d.factories || []));
  }, [q, category]);

  const categories = useMemo(() => CATEGORIES, []);

  async function logout() {
    await fetch("/api/auth/logout", { method: "POST", credentials: "include" });
    setMe(null);
    window.location.href = "/";
  }

  return (
    <div>
      <div className="nav">
        <div className="nav-inner">
          <div className="brand">{t.title}<span>3</span></div>
          <div className="nav-actions">
            <button className="btn ghost" onClick={() => setLang(lang === "en" ? "ar" : "en")}>{t.language}</button>
            {me ? (
              <>
                <span className="btn ghost">Hi, {me.name}</span>
                <button className="btn ghost" type="button" onClick={logout}>Logout</button>
                <a className="btn ghost" href="/profile">Profile</a>
              </>
            ) : (
              <>
                <a className="btn ghost" href="/login">{t.login}</a>
                <a className="btn ghost" href="/signup">{t.signup}</a>
              </>
            )}
            {me?.role === "admin" ? <a className="btn ghost" href="/admin">{t.admin}</a> : null}
            {me && (me.role === "admin" || me.role === "factory") ? (
              <a className="btn primary" href="/factory">{t.factory}</a>
            ) : null}
          </div>
        </div>
      </div>

      <section className="hero">
        <div className="container">
          <div className="pill">10TH OF RAMADAN · B2B MARKETPLACE</div>
          <h1>{t.title}</h1>
          <p>{t.subtitle}</p>
          <div style={{display:"flex",gap:12,flexWrap:"wrap",marginTop:24}}>
            <a className="btn primary" href="#browse">{t.browse}</a>
            <a className="btn ghost" href="/signup">{t.signup}</a>
          </div>
        </div>
      </section>

      <div className="container" id="browse">
        <div className="grid three">
          <div className="kpi"><b>1</b><div className="small">Create factory profile</div></div>
          <div className="kpi"><b>2</b><div className="small">Publish products and services</div></div>
          <div className="kpi"><b>3</b><div className="small">Receive buyer requests</div></div>
        </div>

        <div style={{height:24}} />
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder={t.search} />
        <div style={{height:12}} />
        <div className="tabbar">
          {categories.map(c => (
            <button
              key={c.id}
              className={`tab ${category===c.id?"active":""}`}
              onClick={() => setCategory(c.id)}
            >
              {lang === "en" ? c.labelEn : c.labelAr}
            </button>
          ))}
        </div>

        <div style={{height:24}} />
        <h2>{t.featured}</h2>
        <div className="grid two">
          {factories.map(f => (
            <a key={f._id} className="card" href={`/factory/${f.slug}`}>
              <div style={{padding:18}}>
                <div style={{display:"flex",justifyContent:"space-between",gap:12}}>
                  <div>
                    <div style={{fontWeight:900,fontSize:18}}>{f.name}</div>
                    <div className="small">{f.city} · {f.category}</div>
                  </div>
                  {f.verified ? <span className="pill">Verified</span> : null}
                </div>
                <p className="small" style={{marginTop:12,lineHeight:1.6}}>{f.description}</p>
                <div className="small">Min order: EGP {f.minOrder?.toLocaleString?.() || 0}</div>
              </div>
            </a>
          ))}
        </div>
      </div>

      <div className="footer">Wesal — browser-first, mobile-friendly, installable from the home screen.</div>
    </div>
  );
}
