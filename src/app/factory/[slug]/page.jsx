"use client";
import { useState, useEffect } from "react";
import { AVAILABILITY, CATEGORIES } from "../../data";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

export default function FactoryPublicPage({ params }) {
  const { slug } = params;
  const [factory, setFactory] = useState(null);
  const [me, setMe] = useState(null);
  const [tab, setTab] = useState("products");
  const [loading, setLoading] = useState(true);
  const [orderModal, setOrderModal] = useState(null);
  const [orderForm, setOrderForm] = useState({ name:"", phone:"", city:"", qty:"", notes:"" });
  const [orderSent, setOrderSent] = useState(false);
  const [sending, setSending] = useState(false);

  useEffect(() => {
    Promise.all([
      fetch(`/api/factories/${slug}`).then(r => r.json()),
      fetch("/api/me", { credentials:"include" }).then(r => r.json())
    ]).then(([fd, md]) => {
      setFactory(fd.factory || null);
      setMe(md.user || null);
      setLoading(false);
    }).catch(() => setLoading(false));
  }, [slug]);

  function avBadge(av) {
    if (av==="in_stock") return "badge-success";
    if (av==="limited") return "badge-warning";
    return "badge-danger";
  }
  function avLabel(av) { return AVAILABILITY.find(a=>a.id===av)?.label || av; }
  function getCatLabel(id) { return CATEGORIES.find(c=>c.id===id)?.labelEn || id; }
  function getInitials(name) { return (name||"?").split(" ").map(w=>w[0]).join("").slice(0,2).toUpperCase(); }

  async function sendOrder() {
    if (!orderForm.name || !orderForm.phone || !orderForm.qty) return;
    setSending(true);
    await new Promise(r => setTimeout(r, 800)); // simulate
    setOrderSent(true);
    setSending(false);
  }

  if (loading) return <div><Navbar /><div className="empty" style={{paddingTop:80}}><div className="empty-icon">⏳</div><p>Loading factory…</p></div></div>;
  if (!factory) return <div><Navbar /><div className="empty" style={{paddingTop:80}}><div className="empty-icon">🏭</div><h3>Factory not found</h3><a href="/" className="btn btn-outline" style={{marginTop:16}}>← Browse factories</a></div></div>;

  const products = factory.products || [];
  const isOwner = me && (me.role === "admin" || (factory.ownerId && String(factory.ownerId) === me._id));

  return (
    <div>
      <Navbar showSearch />

      {/* Breadcrumb + back */}
      <div className="page-header">
        <div className="container">
          <div className="breadcrumb">
            <a href="/">Home</a><span className="breadcrumb-sep">›</span>
            <a href="/">Factories</a><span className="breadcrumb-sep">›</span>
            <span>{factory.name}</span>
          </div>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",flexWrap:"wrap",gap:12}}>
            <div>
              <button className="back-btn" onClick={()=>history.back()}>← Back</button>
            </div>
            {isOwner && <a href="/factory" className="btn btn-outline btn-sm">Edit my factory ⚙️</a>}
          </div>
        </div>
      </div>

      {/* Factory hero banner */}
      <div style={{background:"linear-gradient(135deg,#1C3829 0%,#2D5A3D 60%,#3A7A52 100%)",padding:"36px 0 0"}}>
        <div className="container">
          <div style={{display:"flex",gap:20,alignItems:"flex-end",flexWrap:"wrap"}}>
            <div style={{width:80,height:80,borderRadius:16,background:"#fff",display:"flex",alignItems:"center",justifyContent:"center",fontSize:"2rem",fontWeight:800,color:"var(--primary)",boxShadow:"0 4px 16px rgba(0,0,0,0.15)",flexShrink:0}}>
              {getInitials(factory.name)}
            </div>
            <div style={{flex:1,paddingBottom:24}}>
              <div style={{display:"flex",gap:10,flexWrap:"wrap",marginBottom:6}}>
                {factory.verified && <span className="badge badge-accent">✓ Verified factory</span>}
                <span className="badge" style={{background:"rgba(255,255,255,0.12)",color:"rgba(255,255,255,0.8)"}}>📍 {factory.city}</span>
                <span className="badge" style={{background:"rgba(255,255,255,0.12)",color:"rgba(255,255,255,0.8)"}}>{getCatLabel(factory.category)}</span>
              </div>
              <h1 style={{color:"#fff",fontFamily:"'DM Serif Display',serif",fontWeight:400,fontSize:"2rem",marginBottom:4}}>{factory.name}</h1>
              <p style={{color:"rgba(255,255,255,0.65)",fontSize:"0.95rem",maxWidth:560,lineHeight:1.6}}>{factory.description}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Info strip */}
      <div style={{background:"var(--card)",borderBottom:"1px solid var(--border)"}}>
        <div className="container">
          <div style={{display:"flex",gap:32,padding:"14px 0",flexWrap:"wrap"}}>
            {[
              ["Min. order", factory.minOrder ? `EGP ${Number(factory.minOrder).toLocaleString()}` : "Ask"],
              ["Delivery", factory.deliveryTime || "Ask factory"],
              ["Payment", factory.paymentTerms || "Ask factory"],
              ["Products", `${products.length} listed`],
            ].map(([l,v])=>(
              <div key={l}>
                <div style={{fontSize:"0.72rem",color:"var(--text-muted)",fontWeight:600,textTransform:"uppercase",letterSpacing:"0.06em"}}>{l}</div>
                <div style={{fontWeight:700,color:"var(--text)",marginTop:2}}>{v}</div>
              </div>
            ))}
            {factory.phone && (
              <div style={{marginLeft:"auto",display:"flex",gap:8,alignItems:"center"}}>
                <a href={`https://wa.me/2${factory.whatsapp||factory.phone}`} className="btn btn-accent btn-sm" target="_blank">WhatsApp factory</a>
                <a href={`tel:${factory.phone}`} className="btn btn-ghost btn-sm">📞 Call</a>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Body */}
      <div className="container" style={{paddingTop:32,paddingBottom:60}}>
        <div className="tabs">
          {[["products",`Products (${products.length})`],["about","About"],["services","Services & Specialties"]].map(([id,l])=>(
            <button key={id} className={`tab-btn${tab===id?" active":""}`} onClick={()=>setTab(id)}>{l}</button>
          ))}
        </div>

        {/* Products tab */}
        {tab==="products" && (
          <div>
            {products.length === 0 ? (
              <div className="empty"><div className="empty-icon">📦</div><h3>No products listed yet</h3><p>This factory hasn't added products to their catalog.</p></div>
            ) : (
              <div style={{display:"grid",gap:16,gridTemplateColumns:"repeat(auto-fill,minmax(270px,1fr))"}}>
                {products.map((p, idx) => (
                  <div key={p.id||idx} className="product-card">
                    {p.images?.[0] ? (
                      <a href={`/factory/${slug}/product/${p.id||idx}`}>
                        <img src={p.images[0]} alt={p.name} style={{width:"100%",height:160,objectFit:"cover",borderRadius:8,marginBottom:12,cursor:"pointer"}} onError={e=>e.target.style.display="none"} />
                      </a>
                    ) : (
                      <div style={{width:"100%",height:80,borderRadius:8,background:"var(--bg-alt)",display:"flex",alignItems:"center",justifyContent:"center",marginBottom:12,color:"var(--text-muted)",fontSize:"1.8rem"}}>📷</div>
                    )}
                    <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",gap:8}}>
                      <a href={`/factory/${slug}/product/${p.id||idx}`} style={{fontWeight:600,fontSize:"0.95rem",color:"var(--text)"}}>{p.name}</a>
                      <span className={`badge ${avBadge(p.availability)}`} style={{flexShrink:0,fontSize:"0.68rem"}}>{avLabel(p.availability)}</span>
                    </div>
                    <div style={{marginTop:6}}>
                      <span style={{fontSize:"1.3rem",fontWeight:800,color:"var(--primary)"}}>EGP {Number(p.price).toLocaleString()}</span>
                      <span style={{fontSize:"0.78rem",color:"var(--text-muted)"}}> / {p.unit}</span>
                    </div>
                    <div style={{fontSize:"0.8rem",color:"var(--text-secondary)",marginTop:4}}>Min. qty: {p.minQty} {p.unit}s</div>
                    {p.description && <p style={{fontSize:"0.8rem",color:"var(--text-secondary)",marginTop:6,lineHeight:1.5,display:"-webkit-box",WebkitLineClamp:2,WebkitBoxOrient:"vertical",overflow:"hidden"}}>{p.description}</p>}
                    <div style={{display:"flex",gap:8,marginTop:14}}>
                      <a href={`/factory/${slug}/product/${p.id||idx}`} className="btn btn-ghost btn-sm" style={{flex:1,justifyContent:"center"}}>View details</a>
                      {p.availability !== "out_of_stock" && (
                        <button className="btn btn-primary btn-sm" style={{flex:1}} onClick={()=>{ setOrderModal(p); setOrderForm({name:"",phone:"",city:"",qty:String(p.minQty||1),notes:""}); setOrderSent(false); }}>Order</button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* About tab */}
        {tab==="about" && (
          <div className="card" style={{maxWidth:680}}>
            <div className="card-body">
              <h3 style={{fontWeight:700,marginBottom:12}}>About {factory.name}</h3>
              <p style={{color:"var(--text-secondary)",lineHeight:1.7,marginBottom:20}}>{factory.description || "No description provided."}</p>
              {[["📍 Location",factory.city],["📞 Phone",factory.phone],["💬 WhatsApp",factory.whatsapp],["📧 Email",factory.email],["💳 Payment",factory.paymentTerms],["🚚 Delivery",factory.deliveryTime]].filter(([,v])=>v).map(([l,v])=>(
                <div key={l} style={{display:"flex",gap:16,padding:"10px 0",borderBottom:"1px solid var(--border)"}}>
                  <span style={{fontSize:"0.85rem",color:"var(--text-muted)",width:140,flexShrink:0}}>{l}</span>
                  <span style={{fontSize:"0.85rem",fontWeight:500}}>{v}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Services tab */}
        {tab==="services" && (
          <div>
            {(factory.services||[]).length > 0 && (
              <div style={{marginBottom:28}}>
                <h3 style={{fontWeight:700,marginBottom:12}}>Services</h3>
                <div style={{display:"flex",flexWrap:"wrap",gap:8}}>
                  {factory.services.map(s=><span key={s} className="badge badge-primary" style={{padding:"6px 14px",fontSize:"0.85rem"}}>{s}</span>)}
                </div>
              </div>
            )}
            {(factory.categories||[]).length > 0 && (
              <div>
                <h3 style={{fontWeight:700,marginBottom:12}}>Specialties</h3>
                <div style={{display:"flex",flexWrap:"wrap",gap:8}}>
                  {factory.categories.map(c=><span key={c} className="tag" style={{padding:"6px 14px",fontSize:"0.85rem"}}>{c}</span>)}
                </div>
              </div>
            )}
            {!(factory.services||[]).length && !(factory.categories||[]).length && (
              <div className="empty"><div className="empty-icon">📋</div><p>No services listed.</p></div>
            )}
          </div>
        )}
      </div>

      {/* Order modal */}
      {orderModal && (
        <div style={{position:"fixed",inset:0,background:"rgba(0,0,0,0.5)",zIndex:1000,display:"flex",alignItems:"center",justifyContent:"center",padding:16}} onClick={e=>{if(e.target===e.currentTarget){setOrderModal(null);setOrderSent(false);}}}>
          <div style={{background:"#fff",borderRadius:20,width:"100%",maxWidth:480,overflow:"hidden"}}>
            <div style={{padding:"18px 24px",borderBottom:"1px solid var(--border)",display:"flex",justifyContent:"space-between",alignItems:"center"}}>
              <div><div style={{fontWeight:700}}>Order request</div><div style={{fontSize:"0.85rem",color:"var(--text-secondary)"}}>{factory.name}</div></div>
              <button onClick={()=>{setOrderModal(null);setOrderSent(false);}} style={{background:"none",border:"none",fontSize:"1.4rem",cursor:"pointer",color:"var(--text-muted)"}}>×</button>
            </div>
            <div style={{padding:24}}>
              {orderSent ? (
                <div style={{textAlign:"center",padding:"20px 0"}}>
                  <div style={{fontSize:"3rem",marginBottom:12}}>✅</div>
                  <h3 style={{fontWeight:700,marginBottom:8}}>Order request sent!</h3>
                  <p style={{color:"var(--text-secondary)",lineHeight:1.6,marginBottom:16}}>
                    <strong>{factory.name}</strong> will contact you via WhatsApp within 24 hours to confirm your order.
                  </p>
                  <div style={{background:"var(--bg-alt)",borderRadius:10,padding:14,textAlign:"left",fontSize:"0.85rem",marginBottom:20}}>
                    <div><strong>Product:</strong> {orderModal.name}</div>
                    <div><strong>Qty:</strong> {orderForm.qty} {orderModal.unit}s</div>
                    <div><strong>Est. total:</strong> EGP {(Number(orderForm.qty)*Number(orderModal.price)).toLocaleString()}</div>
                  </div>
                  <button className="btn btn-outline btn-block" onClick={()=>{setOrderModal(null);setOrderSent(false);}}>Close</button>
                </div>
              ) : (
                <>
                  <div style={{background:"var(--bg-alt)",borderRadius:10,padding:14,marginBottom:18}}>
                    <div style={{fontWeight:600}}>{orderModal.name}</div>
                    <div style={{fontSize:"1.1rem",fontWeight:800,color:"var(--primary)",marginTop:3}}>EGP {Number(orderModal.price).toLocaleString()} / {orderModal.unit}</div>
                  </div>
                  <div className="form-group"><label className="form-label">Your name <span className="form-required">*</span></label>
                    <input className="form-input" placeholder="Ahmed Hassan" value={orderForm.name} onChange={e=>setOrderForm({...orderForm,name:e.target.value})} /></div>
                  <div className="form-row">
                    <div className="form-group"><label className="form-label">WhatsApp <span className="form-required">*</span></label>
                      <input className="form-input" placeholder="010XXXXXXXX" value={orderForm.phone} onChange={e=>setOrderForm({...orderForm,phone:e.target.value})} /></div>
                    <div className="form-group"><label className="form-label">City</label>
                      <input className="form-input" placeholder="Cairo" value={orderForm.city} onChange={e=>setOrderForm({...orderForm,city:e.target.value})} /></div>
                  </div>
                  <div className="form-group"><label className="form-label">Quantity ({orderModal.unit}s) <span className="form-required">*</span></label>
                    <input className="form-input" type="number" min={orderModal.minQty} placeholder={String(orderModal.minQty)} value={orderForm.qty} onChange={e=>setOrderForm({...orderForm,qty:e.target.value})} /></div>
                  {orderForm.qty && <div style={{background:"var(--primary-light)",borderRadius:8,padding:"8px 12px",fontSize:"0.875rem",marginBottom:12,color:"var(--primary)",fontWeight:600}}>
                    Estimated total: EGP {(Number(orderForm.qty)*Number(orderModal.price)).toLocaleString()}
                  </div>}
                  <div className="form-group"><label className="form-label">Notes (optional)</label>
                    <textarea className="form-textarea" rows={2} placeholder="Colors, sizes, special requirements…" value={orderForm.notes} onChange={e=>setOrderForm({...orderForm,notes:e.target.value})} /></div>
                  <button className="btn btn-accent btn-block btn-lg" onClick={sendOrder} disabled={sending||!orderForm.name||!orderForm.phone||!orderForm.qty}>
                    {sending?"Sending…":"Send via WhatsApp 💬"}
                  </button>
                  <p style={{fontSize:"0.78rem",color:"var(--text-muted)",textAlign:"center",marginTop:8}}>Factory contacts you within 24h · No payment needed now</p>
                </>
              )}
            </div>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}
