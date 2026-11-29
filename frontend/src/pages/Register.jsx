import { Link } from "react-router-dom";
import { Activity, UserPlus } from "lucide-react";

export default function Register() {
  return <main className="auth-page"><div className="auth-card register-card">
    <div className="auth-art"><div className="auth-art-brand"><span className="brand-icon"><Activity size={22}/></span> MediConnect</div><div className="auth-art-content"><span className="eyebrow light">JOIN MEDICONNECT</span><h2>Make your healthcare experience simpler.</h2><p>One connected space for your healthcare journey.</p></div><div className="auth-art-bottom">CARE THAT CONNECTS <span>✦</span></div></div>
    <div className="auth-form-wrap register-info"><div className="register-icon"><UserPlus size={25}/></div><div className="eyebrow">ACCOUNT REGISTRATION</div><h1>Get started</h1><p>Registration is not connected yet because your backend registration endpoint and required fields have not been provided.</p><div className="notice-panel"><strong>What happens next?</strong><span>Once the Auth Service registration API is ready, this page can be connected to create patient and practitioner accounts.</span></div><Link className="btn btn-primary-main auth-submit" to="/login">Go to sign in <span>→</span></Link><p className="auth-switch">Already have an account? <Link to="/login">Sign in</Link></p></div>
  </div></main>;
}
