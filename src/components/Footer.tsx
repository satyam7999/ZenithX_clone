export default function Footer() {
  return (
    <footer className="premium-footer">
      <div className="footer-container">
        {/* Column 1: Brand & Newsletter */}
        <div className="footer-brand-col">
          <h2 className="footer-logo">ZENITH <span>X</span></h2>
          <p className="footer-tagline">Experience pure sound. Precision engineered for the audiophile.</p>
          <div className="newsletter-box">
            <input type="email" placeholder="Enter your email for updates" className="newsletter-input" />
            <button className="newsletter-btn">&rarr;</button>
          </div>
        </div>

        {/* Column 2: Products */}
        <div className="footer-links-col">
          <h3>Products</h3>
          <a href="#">Zenith X</a>
          <a href="#">Zenith Pro</a>
          <a href="#">Accessories</a>
          <a href="#">Gift Cards</a>
        </div>

        {/* Column 3: Support */}
        <div className="footer-links-col">
          <h3>Support</h3>
          <a href="#">Help Center</a>
          <a href="#">Warranty</a>
          <a href="#">Order Status</a>
          <a href="#">Returns</a>
        </div>

        {/* Column 4: Company */}
        <div className="footer-links-col">
          <h3>Company</h3>
          <a href="#">Our Story</a>
          <a href="#">Careers</a>
          <a href="#">Press</a>
          <a href="#">Contact</a>
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} Zenith Audio Inc. All rights reserved.</p>
        <div className="legal-links">
          <a href="#">Privacy Policy</a>
          <a href="#">Terms of Use</a>
        </div>
      </div>
    </footer>
  );
}
