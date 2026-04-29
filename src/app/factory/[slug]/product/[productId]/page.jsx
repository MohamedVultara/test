"use client";
import { useEffect, useState } from "react";
import { AVAILABILITY } from "../../../../data";
import Navbar from "../../../../components/Navbar";
import Footer from "../../../../components/Footer";

export default function ProductDetailPage({ params }) {
  const { slug, productId } = params;
  const [factory, setFactory] = useState(null);
  const [product, setProduct] = useState(null);
  const [imgIdx, setImgIdx] = useState(0);
  const [loading, setLoading] = useState(true);
  const [orderForm, setOrderForm] = useState({ name:"", phone:"", city:"", qty:"", notes:"" });
  const [sent, setSent] = useState(false);

  useEffect(() => {
    fetch(`/api/factories/${slug}`)
      .then(r => r.json())
      .then(d => {
        const f = d.factory;
        setFactory(f);
        const prods = f?.products || [];
        const p = prods.find(x => x.id === productId) || prods[Number(productId)];
        setProduct(p || null);
        if (p) setOrderForm(f => ({...f, qty: String(p.minQty||1)}));
        setLoading(false);
      }).catch(() => setLoading(false));
  }, [slug, productId]);

  function avBadge(av) { if(av==="in_stock")return"badge-success"; if(av==="limited")return"badge-warning"; return"badge-danger"; }
  function avLabel(av) { return AVAILABILITY.find(a=>a.id===av)?.label||av; }

  const images = (product?.images||[]).filter(Boolean);

  if (loading) return <div><Navbar /><div className="empty" style={{paddingTop:80}}><div className="empty-icon">⏳</div></div></div>;
  if (!product) return <div><Navbar /><div className="empty" style={{paddingTop:80}}><div className="empty-icon">📦</div><h3>Product not found</h3><a href={`/factory/${slug}`} className="btn btn-outline" style={{marginTop:16}}>← Back to factory</a></div></div>;

  return (
    <div>
      <Navbar />

      <div className="page-header">
        <div className="container">
          <div className="breadcrumb">
            <a href="/">Home</a><span className="breadcrumb-sep">›</span>
            <a href={`/factory/${slug}`}>{factory?.name}</a><span className="breadcrumb-sep">›</span>
            <span>{product.name}</span>
          </div>
          <button className="back-btn" onClick={()=>history.back()}>← Back to factory</button>
        </div>
      </div>

      <div className="container" style={{paddingTop:32,paddingBottom:80}}>
        <div style={{display:"grid",gridTemplateColumns:"1fr 400px",gap:36,alignItems:"start"}}>

          {/* Left: images */}
          <div>
            <div style={{borderRadius:16,overflow:"hidden",border:"1px solid var(--border)",marginBottom:12,background:"var(--bg-alt)",minHeight:300,display:"flex",alignItems:"center",justifyContent:"center"}}>
              {images.length > 0 ? (
                <img src={images[imgIdx]||images[0]} alt={product.name} style={{width:"100%",maxHeight:420,objectFit:"contain"}} onError={e=>{e.target.style.display="none";}} />
              ) : (
                <div style={{padding:60,fontSize:"4rem",color:"var(--text-muted)"}}>📷</div>
              )}
            </div>
            {images.length > 1 && (
              <div style={{display:"flex",gap:8}}>
                {images.map((img,i)=>(
                  <div key={i} onClick={()=>setImgIdx(i)} style={{width:72,height:72,borderRadius:8,border:`2px solid ${imgIdx===i?"var(--primary)":"var(--border)"}`,overflow:"hidden",cursor:"pointer",background:"var(--bg-alt)"}}>
                    <img src={img} alt="" style={{width:"100%",height:"100%",objectFit:"cover"}} onError={e=>e.target.style.display="none"} />
                  </div>
                ))}
              </div>
            )}

            {/* Description */}
            {product.description && (
              <div className="card" style={{marginTop:24}}>
                <div className="card-header"><h3 style={{fontWeight:700,fontSize:"1rem"}}>Product details</h3></div>
                <div className="card-body">
                  <p style={{color:"var(--text-secondary)",lineHeight:1.7}}>{product.description}</p>
                </div>
              </div>
            )}
          </div>

          {/* Right: info + order */}
          <div style={{position:"sticky",top:80}}>
            <div className="card">
              <div className="card-body">
                <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",gap:8,marginBottom:8}}>
                  <h1 style={{fontSize:"1.35rem",fontWeight:800,lineHeight:1.2}}>{product.name}</h1>
                  <span className={`badge ${avBadge(product.availability)}`}>{avLabel(product.availability)}</span>
                </div>
                <a href={`/factory/${slug}`} style={{fontSize:"0.85rem",color:"var(--text-muted)",display:"block",marginBottom:16}}>by {factory?.name}</a>

                <div style={{marginBottom:16}}>
                  <span style={{fontSize:"2rem",fontWeight:900,color:"var(--primary)"}}>EGP {Number(product.price).toLocaleString()}</span>
                  <span style={{fontSize:"0.9rem",color:"var(--text-muted)"}}> / {product.unit}</span>
                </div>

                <div style={{background:"var(--bg-alt)",borderRadius:10,padding:"12px 14px",marginBottom:20}}>
                  <div style={{display:"flex",justifyContent:"space-between",fontSize:"0.875rem"}}>
                    <span style={{color:"var(--text-muted)"}}>Min. quantity</span>
                    <strong>{product.minQty} {product.unit}s</strong>
                  </div>
                  {orderForm.qty && Number(orderForm.qty) > 0 && (
                    <div style={{display:"flex",justifyContent:"space-between",fontSize:"0.875rem",marginTop:6,color:"var(--primary)",fontWeight:700}}>
                      <span>Total estimate</span>
                      <span>EGP {(Number(orderForm.qty)*Number(product.price)).toLocaleString()}</span>
                    </div>
                  )}
                </div>

                {!sent ? (
                  <>
                    <div className="form-group"><label className="form-label">Your name <span className="form-required">*</span></label>
                      <input className="form-input" placeholder="Ahmed Hassan" value={orderForm.name} onChange={e=>setOrderForm({...orderForm,name:e.target.value})} /></div>
                    <div className="form-group"><label className="form-label">WhatsApp <span className="form-required">*</span></label>
                      <input className="form-input" placeholder="010XXXXXXXX" value={orderForm.phone} onChange={e=>setOrderForm({...orderForm,phone:e.target.value})} /></div>
                    <div className="form-group"><label className="form-label">Quantity ({product.unit}s) <span className="form-required">*</span></label>
                      <input className="form-input" type="number" min={product.minQty} value={orderForm.qty} onChange={e=>setOrderForm({...orderForm,qty:e.target.value})} /></div>
                    <div className="form-group"><label className="form-label">Notes</label>
                      <textarea className="form-textarea" rows={2} placeholder="Colors, sizes, specs…" value={orderForm.notes} onChange={e=>setOrderForm({...orderForm,notes:e.target.value})} /></div>
                    <button className="btn btn-accent btn-block btn-lg"
                      disabled={product.availability==="out_of_stock"||!orderForm.name||!orderForm.phone||!orderForm.qty}
                      onClick={()=>setSent(true)}>
                      {product.availability==="out_of_stock"?"Out of stock":"Send order request 💬"}
                    </button>
                  </>
                ) : (
                  <div style={{textAlign:"center",padding:"16px 0"}}>
                    <div style={{fontSize:"2.5rem",marginBottom:10}}>✅</div>
                    <div style={{fontWeight:700,marginBottom:6}}>Request sent!</div>
                    <p style={{fontSize:"0.85rem",color:"var(--text-secondary)"}}>Factory will WhatsApp you within 24h.</p>
                  </div>
                )}
              </div>
              <div className="card-footer" style={{display:"flex",gap:8,justifyContent:"center"}}>
                {factory?.whatsapp && <a href={`https://wa.me/2${factory.whatsapp}`} className="btn btn-ghost btn-sm" target="_blank">💬 WhatsApp factory</a>}
                {factory?.phone && <a href={`tel:${factory.phone}`} className="btn btn-ghost btn-sm">📞 Call</a>}
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
