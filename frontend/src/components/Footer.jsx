import { Activity, Mail, MapPin, Phone } from "lucide-react";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="site-footer" id="contact">
      <div className="container footer-grid">
        <div>
          <Link className="navbar-brand brand-mark footer-brand" to="/">
            <span className="brand-icon"><Activity size={21} /></span>
            Medi<span>Connect</span>
          </Link>
          <p className="footer-copy">Making quality healthcare easier to reach, understand and manage.</p>
        </div>
        <div><h6>Explore</h6><a href="/#services">Our services</a><a href="/#about">About us</a><Link to="/login">Sign in</Link></div>
        <div><h6>Contact</h6><p><Mail size={15} /> hello@mediconnect.example</p><p><Phone size={15} /> +91 00000 00000</p><p><MapPin size={15} /> India</p></div>
      </div>
      <div className="container footer-bottom">© {new Date().getFullYear()} MediConnect. All rights reserved.</div>
    </footer>
  );
}
