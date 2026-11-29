import { Link, NavLink, useNavigate } from "react-router-dom";
import { Activity, Menu } from "lucide-react";

export default function PublicNavbar() {
  const navigate = useNavigate();
  return (
    <header className="site-header">
      <nav className="navbar navbar-expand-lg container">
        <Link className="navbar-brand brand-mark" to="/">
          <span className="brand-icon"><Activity size={22} /></span>
          Medi<span>Connect</span>
        </Link>
        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#mainNav" aria-label="Toggle navigation">
          <Menu size={23} />
        </button>
        <div className="collapse navbar-collapse" id="mainNav">
          <div className="navbar-nav ms-auto align-items-lg-center gap-lg-3">
            <a className="nav-link" href="/#services">Services</a>
            <a className="nav-link" href="/#about">About</a>
            <a className="nav-link" href="/#contact">Contact</a>
            <NavLink className="nav-link" to="/login">Login</NavLink>
            <button className="btn btn-primary-soft ms-lg-2" onClick={() => navigate("/register")}>Get started <span>↗</span></button>
          </div>
        </div>
      </nav>
    </header>
  );
}
