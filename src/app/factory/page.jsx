"use client";
import { useState, useEffect } from "react";
import { CATEGORIES, UNITS, AVAILABILITY } from "../data";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const EMPTY_PRODUCT = { name:"", price:"", unit:"piece", minQty:"", availability:"in_stock", description:"", images:["","",""] };

export default function FactoryDashboard() {
  const [me, setMe] = useState(null);
  const [factory, setFactory] = useState(null);
  const [products, setProducts] = useState([]);
  const [tab, setTab] = useState("products");
  const [loading, setLoading] = useState(true);
  const [showProductModal, setShowProductModal] = useState(false);
  const [editProduct, setEditProduct] = useState(null);
  const [productForm, setProductForm] = useState(EMPTY_PRODUCT);
  const [profileForm, setProfileForm] = useState({});
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState("");
  const [showCreateFactory, setShowCreateFactory] = useState(false);
  const [createForm, setCreateForm] = useState({ name:"", city:"10th of Ramadan", category:"textiles", description:"", minOrder:"", phone:"", whatsapp:"", email:"" });

  useEffect(() => {
    fetch("/api/me", { credentials:"include" })
      .then(r => r.json())
      .then(d => {
        if (!d.user) { window.location.href = "/login?role=factory"; return; }
        if (d.user.role !== "factory" && d.user.role !== "admin") { window.location.href = "/"; return; }
        setMe(d.user);
        return fetch("/api/profile", { credentials:"include" });
      })
      .then(r => r?.json())
      .then(d => {
        if (!d) return;
        const f = d.factories?.[0] || null;
        setFactory(f);
        setProducts(f?.products || []);
        if (f) setProfileForm({ name:f.name, city:f.city||"", category:f.category||"textiles", description:f.description||"", minOrder:f.minOrder||"", phone:f.phone||"", whatsapp:f.whatsapp||"", email:f.email||"", paymentTerms:f.paymentTerms||"", deliveryTime:f.deliveryTime||"" });
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  function openAddProduct() {
    setEditProduct(null);
    setProductForm(EMPTY_PRODUCT);
    setShowProductModal(true);
  }

  function openEditProduct(p, idx) {
    setEditProduct(idx);
    setProductForm({ ...EMPTY_PRODUCT, ...p, images: [...(p.images||[]), "", "", ""].slice(0,3) });
    setShowProductModal(true);
  }

  async function saveProduct() {
    setSaving(true);
    const p = { ...productForm, price: Number(productForm.price), minQty: Number(productForm.minQty), images: productForm.images.filter(Boolean), id: editProduct !== null ? products[editProduct].id : `p_${Date.now()}` };
    let updated;
    if (editProduct !== null) {
      updated = products.map((x, i) => i === editProduct ? p : x);
    } else {
      updated = [...products, p];
    }
    const res = await fetch(`/api/factories/${factory.slug}`, {
      method:"PATCH", credentials:"include",
      headers:{"Content-Type":"application/json"},
      body: JSON.stringify({ products: updated })
    });
    if (res.ok) { setProducts(updated); setFactory({...factory, products:updated}); setShowProductModal(false); setMsg("Product saved!"); setTimeout(()=>setMsg(""),3000); }
    setSaving(false);
  }

  async function deleteProduct(idx) {
    if (!confirm("Delete this product?")) return;
    const updated = products.filter((_,i) => i !== idx);
    const res = await fetch(`/api/factories/${factory.slug}`, {
      method:"PATCH", credentials:"include",
      headers:{"Content-Type":"application/json"},
      body: JSON.stringify({ products: updated })
    });
    if (res.ok) { setProducts(updated); setMsg("Product deleted."); setTimeout(()=>setMsg(""),3000); }
  }

  async function saveProfile() {
    setSaving(true);
    const res = await fetch(`/api/factories/${factory.slug}`, {
      method:"PATCH", credentials:"include",
      headers:{"Content-Type":"application/json"},
      body: JSON.stringify({ ...profileForm, minOrder: Number(profileForm.minOrder)||0 })
    });
    if (res.ok) { setFactory({...factory,...profileForm}); setMsg("Profile saved!"); setTimeout(()=>setMsg(""),3000); }
    setSaving(false);
  }

  async function submitCreateFactory() {
    setSaving(true);
    const res = await fetch("/api/factories", {
      method:"POST", credentials:"include",
      headers:{"Content-Type":"application/json"},
      body: JSON.stringify({...createForm, minOrder:Number(createForm.minOrder)||0, status:"draft"})
    });
    const d = await res.json();
    if (res.ok) { window.location.reload(); }
    else { setMsg(d.error || "Error creating factory"); setSaving(false); }
  }

  function avBadge(av) {
    if (av==="in_stock") return "badge-success";
    if (av==="limited") return "badge-warning";
    return "badge-danger";
  }
  function avLabel(av) {
    return AVAILABILITY.find(a=>a.id===av)?.label || av;
  }

  if (loading) return (
    <div><Navbar /><div className="empty" style={{paddingTop:80}}><div className="empty-icon">⏳</div><p>Loading your dashboard…</p></div></div>
  );

  if (!factory && !loading) return (
    <div><Navbar />
      <div className="container-sm" style={{paddingTop:60,paddingBottom:80}}>
        <div className="card">
          <div className="card-header">
            <h2 style={{fontSize:"1.2rem",fontWeight:700}}>Set up your factory profile</h2>
          </div>
          <div className="card-body">
            <p className="text-secondary text-sm" style={{marginBottom:20}}>You don't have a factory listed yet. Create your profile to start receiving buyer orders.</p>
            <div className="form-group"><label className="form-label">Factory name <span className="form-required">*</span></label>
              <input className="form-input" placeholder="e.g. El Masry Textiles" value={createForm.name} onChange={e=>setCreateForm({...createForm,name:e.target.value})} /></div>
            <div className="form-row">
              <div className="form-group"><label className="form-label">City</label>
                <input className="form-input" value={createForm.city} onChange={e=>setCreateForm({...createForm,city:e.target.value})} /></div>
              <div className="form-group"><label className="form-label">Category</label>
                <select className="form-select" value={createForm.category} onChange={e=>setCreateForm({...createForm,category:e.target.value})}>
                  {CATEGORIES.filter(c=>c.id!=="all").map(c=><option key={c.id} value={c.id}>{c.labelEn}</option>)}
                </select></div>
            </div>
            <div className="form-group"><label className="form-label">Description</label>
              <textarea className="form-textarea" rows={3} value={createForm.description} onChange={e=>setCreateForm({...createForm,description:e.target.value})} /></div>
            <div className="form-row">
              <div className="form-group"><label className="form-label">Phone / WhatsApp</label>
                <input className="form-input" placeholder="010XXXXXXXX" value={createForm.phone} onChange={e=>setCreateForm({...createForm,phone:e.target.value,whatsapp:e.target.value})} /></div>
              <div className="form-group"><label className="form-label">Min. order (EGP)</label>
                <input className="form-input" type="number" placeholder="e.g. 1500" value={createForm.minOrder} onChange={e=>setCreateForm({...createForm,minOrder:e.target.value})} /></div>
            </div>
            {msg && <div className="alert alert-danger" style={{marginBottom:12}}>{msg}</div>}
            <button className="btn btn-primary btn-block" onClick={submitCreateFactory} disabled={saving||!createForm.name}>
              {saving?"Creating…":"Create my factory profile →"}
            </button>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );

  return (
    <div>
      <Navbar />

      {/* Page header */}
      <div className="page-header">
        <div className="container">
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:12}}>
            <div>
              <div className="breadcrumb"><a href="/">Home</a><span className="breadcrumb-sep">›</span>Factory Dashboard</div>
              <h1 style={{fontSize:"1.5rem",fontWeight:800}}>{factory.name}</h1>
              <div style={{display:"flex",gap:8,marginTop:4,flexWrap:"wrap"}}>
                <span className="badge badge-gray">📍 {factory.city}</span>
                {factory.verified && <span className="badge badge-accent">✓ Verified</span>}
                <span className={`badge ${factory.status==="published"?"badge-success":"badge-warning"}`}>{factory.status}</span>
              </div>
            </div>
            <div style={{display:"flex",gap:8}}>
              <a href={`/factory/${factory.slug}`} className="btn btn-ghost btn-sm" target="_blank">View public page ↗</a>
              {msg && <span className="badge badge-success" style={{alignSelf:"center",padding:"8px 12px"}}>{msg}</span>}
            </div>
          </div>
        </div>
      </div>

      <div className="container" style={{paddingTop:28,paddingBottom:60}}>
        {/* Stats */}
        <div className="stat-grid" style={{marginBottom:28}}>
          {[
            [String(products.length),"Total products"],
            [String(products.filter(p=>p.availability==="in_stock").length),"In stock"],
            [factory.minOrder?`EGP ${Number(factory.minOrder).toLocaleString()}`:"—","Min. order"],
            [factory.status==="published"?"Live":"Draft","Status"],
          ].map(([v,l])=>(
            <div key={l} className="stat-card">
              <div className="stat-value">{v}</div>
              <div className="stat-label">{l}</div>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div className="tabs">
          {[["products","🏷 Products"],["profile","⚙️ Profile"],["orders","📦 Orders"]].map(([id,label])=>(
            <button key={id} className={`tab-btn${tab===id?" active":""}`} onClick={()=>setTab(id)}>{label}</button>
          ))}
        </div>

        {/* PRODUCTS TAB */}
        {tab==="products" && (
          <div>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:20,flexWrap:"wrap",gap:12}}>
              <div>
                <h3 style={{fontWeight:700}}>Your products</h3>
                <p className="text-sm text-secondary">Manage your product catalog. Click a product for full details.</p>
              </div>
              <button className="btn btn-primary" onClick={openAddProduct}>+ Add product</button>
            </div>

            {products.length === 0 ? (
              <div className="empty">
                <div className="empty-icon">📦</div>
                <h3>No products yet</h3>
                <p>Add your first product so buyers can discover and order from your factory.</p>
                <button className="btn btn-primary" onClick={openAddProduct}>+ Add first product</button>
              </div>
            ) : (
              <div style={{display:"grid",gap:16,gridTemplateColumns:"repeat(auto-fill,minmax(280px,1fr))"}}>
                {products.map((p, idx) => (
                  <div key={p.id||idx} className="product-card" style={{cursor:"default"}}>
                    {/* Product image */}
                    {p.images?.[0] ? (
                      <img src={p.images[0]} alt={p.name} style={{width:"100%",height:160,objectFit:"cover",borderRadius:8,marginBottom:12}} onError={e=>e.target.style.display="none"} />
                    ) : (
                      <div style={{width:"100%",height:100,borderRadius:8,background:"var(--bg-alt)",display:"flex",alignItems:"center",justifyContent:"center",marginBottom:12,color:"var(--text-muted)",fontSize:"2rem"}}>📷</div>
                    )}
                    <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",gap:8}}>
                      <div className="product-name">{p.name}</div>
                      <span className={`badge ${avBadge(p.availability)}`} style={{flexShrink:0,fontSize:"0.68rem"}}>{avLabel(p.availability)}</span>
                    </div>
                    <div style={{marginTop:6}}>
                      <span className="product-price">EGP {Number(p.price).toLocaleString()}</span>
                      <span className="product-unit"> / {p.unit}</span>
                    </div>
                    <div className="product-moq">Min. qty: {p.minQty} {p.unit}s</div>
                    {p.description && <p className="text-xs text-secondary" style={{marginTop:6,lineHeight:1.5,display:"-webkit-box",WebkitLineClamp:2,WebkitBoxOrient:"vertical",overflow:"hidden"}}>{p.description}</p>}
                    <div style={{display:"flex",gap:8,marginTop:14}}>
                      <a href={`/factory/${factory.slug}/product/${p.id||idx}`} className="btn btn-ghost btn-sm" style={{flex:1,justifyContent:"center"}}>View</a>
                      <button className="btn btn-outline btn-sm" style={{flex:1}} onClick={()=>openEditProduct(p,idx)}>Edit</button>
                      <button className="btn btn-danger-soft btn-sm" onClick={()=>deleteProduct(idx)}>✕</button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* PROFILE TAB */}
        {tab==="profile" && (
          <div className="card" style={{maxWidth:680}}>
            <div className="card-header"><h3 style={{fontWeight:700}}>Factory profile</h3></div>
            <div className="card-body">
              <div className="form-group"><label className="form-label">Factory name</label>
                <input className="form-input" value={profileForm.name||""} onChange={e=>setProfileForm({...profileForm,name:e.target.value})} /></div>
              <div className="form-row">
                <div className="form-group"><label className="form-label">City</label>
                  <input className="form-input" value={profileForm.city||""} onChange={e=>setProfileForm({...profileForm,city:e.target.value})} /></div>
                <div className="form-group"><label className="form-label">Category</label>
                  <select className="form-select" value={profileForm.category||"textiles"} onChange={e=>setProfileForm({...profileForm,category:e.target.value})}>
                    {CATEGORIES.filter(c=>c.id!=="all").map(c=><option key={c.id} value={c.id}>{c.labelEn}</option>)}
                  </select></div>
              </div>
              <div className="form-group"><label className="form-label">Description</label>
                <textarea className="form-textarea" rows={4} value={profileForm.description||""} onChange={e=>setProfileForm({...profileForm,description:e.target.value})} /></div>
              <div className="form-row">
                <div className="form-group"><label className="form-label">Phone</label>
                  <input className="form-input" value={profileForm.phone||""} onChange={e=>setProfileForm({...profileForm,phone:e.target.value})} /></div>
                <div className="form-group"><label className="form-label">WhatsApp</label>
                  <input className="form-input" value={profileForm.whatsapp||""} onChange={e=>setProfileForm({...profileForm,whatsapp:e.target.value})} /></div>
              </div>
              <div className="form-row">
                <div className="form-group"><label className="form-label">Min. order (EGP)</label>
                  <input className="form-input" type="number" value={profileForm.minOrder||""} onChange={e=>setProfileForm({...profileForm,minOrder:e.target.value})} /></div>
                <div className="form-group"><label className="form-label">Delivery time</label>
                  <input className="form-input" placeholder="e.g. 3-7 days" value={profileForm.deliveryTime||""} onChange={e=>setProfileForm({...profileForm,deliveryTime:e.target.value})} /></div>
              </div>
              <div className="form-group"><label className="form-label">Payment terms</label>
                <input className="form-input" placeholder="e.g. Cash on delivery / bank transfer" value={profileForm.paymentTerms||""} onChange={e=>setProfileForm({...profileForm,paymentTerms:e.target.value})} /></div>
            </div>
            <div className="card-footer" style={{display:"flex",justifyContent:"flex-end",gap:12}}>
              {msg && <span className="badge badge-success" style={{alignSelf:"center",padding:"8px 14px"}}>{msg}</span>}
              <button className="btn btn-primary" onClick={saveProfile} disabled={saving}>{saving?"Saving…":"Save profile"}</button>
            </div>
          </div>
        )}

        {/* ORDERS TAB */}
        {tab==="orders" && (
          <div className="empty">
            <div className="empty-icon">📬</div>
            <h3>Order requests</h3>
            <p>When buyers send order requests, they'll appear here. Share your factory page to start receiving orders.</p>
            <a href={`/factory/${factory.slug}`} className="btn btn-primary" target="_blank">View my factory page ↗</a>
          </div>
        )}
      </div>

      {/* Product modal */}
      {showProductModal && (
        <div style={{position:"fixed",inset:0,background:"rgba(0,0,0,0.5)",zIndex:1000,display:"flex",alignItems:"center",justifyContent:"center",padding:16}} onClick={e=>{if(e.target===e.currentTarget)setShowProductModal(false)}}>
          <div style={{background:"#fff",borderRadius:20,width:"100%",maxWidth:560,maxHeight:"90vh",overflowY:"auto"}}>
            <div style={{padding:"20px 24px",borderBottom:"1px solid var(--border)",display:"flex",justifyContent:"space-between",alignItems:"center"}}>
              <h3 style={{fontWeight:700}}>{editProduct!==null?"Edit product":"Add new product"}</h3>
              <button onClick={()=>setShowProductModal(false)} style={{background:"none",border:"none",fontSize:"1.4rem",cursor:"pointer",color:"var(--text-muted)"}}>×</button>
            </div>
            <div style={{padding:24}}>
              <div className="form-group">
                <label className="form-label">Product name <span className="form-required">*</span></label>
                <input className="form-input" placeholder="e.g. Premium Cotton T-Shirt" value={productForm.name} onChange={e=>setProductForm({...productForm,name:e.target.value})} />
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">Price (EGP) <span className="form-required">*</span></label>
                  <input className="form-input" type="number" placeholder="0" value={productForm.price} onChange={e=>setProductForm({...productForm,price:e.target.value})} />
                </div>
                <div className="form-group">
                  <label className="form-label">Unit</label>
                  <select className="form-select" value={productForm.unit} onChange={e=>setProductForm({...productForm,unit:e.target.value})}>
                    {UNITS.map(u=><option key={u} value={u}>{u}</option>)}
                  </select>
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">Min. quantity</label>
                  <input className="form-input" type="number" placeholder="e.g. 50" value={productForm.minQty} onChange={e=>setProductForm({...productForm,minQty:e.target.value})} />
                </div>
                <div className="form-group">
                  <label className="form-label">Availability</label>
                  <select className="form-select" value={productForm.availability} onChange={e=>setProductForm({...productForm,availability:e.target.value})}>
                    {AVAILABILITY.map(a=><option key={a.id} value={a.id}>{a.label}</option>)}
                  </select>
                </div>
              </div>
              <div className="form-group">
                <label className="form-label">Description</label>
                <textarea className="form-textarea" rows={3} placeholder="Describe the product, materials, specs, available colors/sizes…" value={productForm.description} onChange={e=>setProductForm({...productForm,description:e.target.value})} />
              </div>
              <div className="form-group">
                <label className="form-label">Product images (paste image URLs)</label>
                {[0,1,2].map(i => (
                  <input key={i} className="form-input" style={{marginBottom:8}} type="url" placeholder={`Image URL ${i+1}${i===0?" (main)":""}`}
                    value={productForm.images[i]||""} onChange={e=>{ const imgs=[...productForm.images]; imgs[i]=e.target.value; setProductForm({...productForm,images:imgs}); }} />
                ))}
                {productForm.images[0] && (
                  <img src={productForm.images[0]} alt="preview" style={{width:"100%",height:140,objectFit:"cover",borderRadius:8,marginTop:4}} onError={e=>e.target.style.display="none"} />
                )}
                <div className="form-hint">Paste a direct link to your product image (e.g. from Google Drive, Dropbox, or any CDN).</div>
              </div>
              <div style={{display:"flex",gap:10,marginTop:4}}>
                <button className="btn btn-ghost" style={{flex:1}} onClick={()=>setShowProductModal(false)}>Cancel</button>
                <button className="btn btn-primary" style={{flex:1}} onClick={saveProduct} disabled={saving||!productForm.name||!productForm.price}>
                  {saving?"Saving…":editProduct!==null?"Save changes":"Add product"}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}
