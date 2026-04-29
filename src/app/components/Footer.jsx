export default function Footer() {
  return (
    <footer className="footer" style={{marginTop:80}}>
      <div className="container">
        <div className="footer-grid">
          <div>
            <div className="footer-brand">Wasla<span style={{color:"#C8831A"}}>.</span>eg</div>
            <div className="footer-desc">
              Egypt's direct factory-to-retailer marketplace. 1,000+ factories in 10th of Ramadan City, Sharqia Governorate.
            </div>
          </div>
          <div>
            <div className="footer-heading">Marketplace</div>
            <div className="footer-links">
              <a href="/" className="footer-link">Browse Factories</a>
              <a href="/?category=textiles" className="footer-link">Textiles</a>
              <a href="/?category=furniture" className="footer-link">Furniture</a>
              <a href="/?category=ceramics" className="footer-link">Ceramics</a>
            </div>
          </div>
          <div>
            <div className="footer-heading">For Factories</div>
            <div className="footer-links">
              <a href="/signup?role=factory" className="footer-link">List your factory</a>
              <a href="/factory" className="footer-link">Factory dashboard</a>
              <a href="/login" className="footer-link">Factory login</a>
            </div>
          </div>
          <div>
            <div className="footer-heading">For Buyers</div>
            <div className="footer-links">
              <a href="/signup?role=buyer" className="footer-link">Create account</a>
              <a href="/profile" className="footer-link">My account</a>
              <a href="/login" className="footer-link">Login</a>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2025 Wasla.eg — 10th of Ramadan City, Sharqia, Egypt</span>
          <span style={{color:"rgba(255,255,255,0.35)"}}>Built for Egyptian manufacturers</span>
        </div>
      </div>
    </footer>
  );
}
