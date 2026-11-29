import { ArrowRight, CalendarCheck, ClipboardPlus, HeartPulse, Microscope, ShieldCheck, Stethoscope, Video, Users, Clock3 } from "lucide-react";
import { Link } from "react-router-dom";

const services = [
  [CalendarCheck, "Appointment booking", "Find a convenient time and keep your care journey organised."],
  [Stethoscope, "Practitioner access", "Connect with healthcare professionals for your care needs."],
  [ClipboardPlus, "Prescriptions", "Keep prescription information organised in one place."],
  [Microscope, "Laboratory services", "Manage lab tests and follow the status of your orders."],
  [ShieldCheck, "Insurance support", "Keep policy and claim information within reach."],
  [Video, "Consultations", "Support connected care and consultation workflows."]
];

export default function LandingPage() {
  return (
    <main>
      <section className="hero-section">
        <div className="container hero-grid">
          <div className="hero-copy">
            <div className="eyebrow"><span className="eyebrow-dot"></span> YOUR HEALTH, OUR PRIORITY</div>
            <h1>Healthcare made <em>simple</em> & accessible.</h1>
            <p className="hero-lead">A more connected way to manage healthcare. Find services, stay organised and take the next step in your care journey.</p>
            <div className="hero-actions"><Link className="btn btn-primary-main" to="/register">Get started <ArrowRight size={17}/></Link><a className="btn btn-outline-main" href="#services">Explore services</a></div>
            <div className="hero-trust"><div className="trust-avatars"><span>+</span><span>♡</span><span>✚</span></div><div><strong>Care that connects</strong><small>Patients · Practitioners · Services</small></div></div>
          </div>
          <div className="hero-visual">
            <img className="hero-photo" src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=1100&q=85" alt="Doctor in a healthcare setting" />
            <div className="photo-overlay"></div>
            <div className="floating-card appointment-float"><span className="float-icon"><CalendarCheck size={19}/></span><div><strong>Care, organised</strong><small>All in one connected space</small></div></div>
            <div className="floating-card wellbeing-float"><span className="float-icon mint"><HeartPulse size={20}/></span><div><strong>Your health matters</strong><small>Simple tools for your journey</small></div></div>
            <div className="hero-stamp"><span>MC</span><small>CARE<br/>CONNECTED</small></div>
          </div>
        </div>
        <div className="hero-wave"></div>
      </section>

      <section className="trust-strip"><div className="container trust-strip-inner"><span><ShieldCheck size={18}/> Connected healthcare workflows</span><span><Users size={18}/> Patient-focused experience</span><span><Clock3 size={18}/> Access when you need it</span></div></section>

      <section className="section-block" id="services">
        <div className="container">
          <div className="section-heading"><div className="eyebrow">WHAT WE OFFER</div><h2>Healthcare services, <em>connected.</em></h2><p>Tools designed to make common healthcare tasks easier to manage.</p></div>
          <div className="services-grid">{services.map(([Icon,title,desc]) => <article className="service-card" key={title}><div className="service-icon"><Icon size={23}/></div><h3>{title}</h3><p>{desc}</p><span className="service-arrow"><ArrowRight size={17}/></span></article>)}</div>
        </div>
      </section>

      <section className="about-section" id="about"><div className="container about-grid">
        <div className="about-image-wrap"><img src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1000&q=85" alt="Healthcare professional talking with a patient"/><div className="about-note"><HeartPulse size={20}/><span><strong>Care comes first</strong><small>Every step of the journey</small></span></div></div>
        <div className="about-copy"><div className="eyebrow">ABOUT MEDICONNECT</div><h2>A clearer path to <em>better care.</em></h2><p>MediConnect brings key healthcare experiences into one easy-to-use platform. Patients and practitioners can access the tools relevant to their role, while administrators can oversee the platform.</p><ul><li><span>✓</span> A simple, welcoming experience</li><li><span>✓</span> Role-based access to the workspace</li><li><span>✓</span> Connected healthcare service modules</li></ul><Link to="/login" className="text-link">Explore your workspace <ArrowRight size={16}/></Link></div>
      </div></section>

      <section className="cta-section"><div className="container cta-inner"><div><div className="eyebrow light">TAKE THE NEXT STEP</div><h2>Your healthcare journey,<br/>all in one place.</h2><p>Sign in to continue to your MediConnect workspace.</p></div><Link className="btn btn-light-cta" to="/login">Sign in to MediConnect <ArrowRight size={17}/></Link></div></section>
    </main>
  );
}
