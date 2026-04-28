async function getFactory(slug) {
  const res = await fetch(`${process.env.APP_URL || "http://localhost:3000"}/api/factories/${slug}`, { cache: "no-store" });
  return res.json();
}

export default async function FactorySlugPage({ params }) {
  const data = await getFactory(params.slug);
  const f = data.factory;
  if (!f) return <div style={{padding:24}}>Not found</div>;

  return (
    <div className="container">
      <a href="/" className="small">← Back</a>
      <h1>{f.name}</h1>
      <p className="small">{f.city} · {f.category}</p>
      <div className="card" style={{padding:18}}>
        <p>{f.description}</p>
        <p><b>Minimum order:</b> EGP {f.minOrder}</p>
        <p><b>Phone:</b> {f.phone}</p>
        <p><b>WhatsApp:</b> {f.whatsapp}</p>
      </div>
    </div>
  );
}
