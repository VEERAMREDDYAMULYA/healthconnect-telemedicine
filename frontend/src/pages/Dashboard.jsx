
import {
  Activity,
  ArrowUpRight,
  CalendarCheck,
  ClipboardList,
  FileText,
  HeartPulse,
  ShieldCheck,
  Stethoscope,
  Users
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import DashboardShell from "../components/DashboardShell";

const patientCards = [
  [CalendarCheck, "Appointments", "View and manage your upcoming appointments", "appointments"],
  [FileText, "Health records", "Keep important health information organised", "records"],
  [ClipboardList, "Prescriptions", "Review your prescription information", "prescriptions"],
  [HeartPulse, "Care & wellness", "Explore your care and wellness space", "care"],
  [Activity, "Laboratory", "View laboratory tests and orders", "laboratory"],
  [ShieldCheck, "Insurance", "Manage insurance information and claims", "insurance"]
];

const practitionerCards = [
  [CalendarCheck, "Appointments", "Review your appointment schedule", "appointments"],
  [Users, "My patients", "Access your patient workflow", "patients"],
  [FileText, "Clinical records", "Manage clinical record workflows", "records"],
  [Stethoscope, "My profile", "View your practitioner profile", "profile"],
  [Activity, "Laboratory", "Manage laboratory tests and orders", "laboratory"],
  [ShieldCheck, "Insurance", "Manage insurance information and claims", "insurance"]
];

const adminCards = [
  [Users, "User management", "Platform users and role administration", "users"],
  [CalendarCheck, "Appointments", "Appointment service overview", "appointments"],
  [ShieldCheck, "Administration", "Platform administration workspace", "admin"],
  [Activity, "Service overview", "Connected healthcare modules", "services"],
  [ClipboardList, "Laboratory", "Manage laboratory service", "laboratory"],
  [FileText, "Insurance", "Manage insurance service", "insurance"]
];

export default function Dashboard() {
  const navigate = useNavigate();

  const rawRole = localStorage.getItem("role") || "user";
  const role = rawRole.toLowerCase();

  const isAdmin = role === "admin";
  const isPractitioner = ["practitioner", "doctor"].includes(role);

  const audience = isAdmin
    ? "Administrator"
    : isPractitioner
    ? "Practitioner"
    : "Patient";

  const cards = isAdmin
    ? adminCards
    : isPractitioner
    ? practitionerCards
    : patientCards;

  const username = localStorage.getItem("username") || "there";

  return (
    <DashboardShell role={audience}>
      <div className="dashboard-welcome">
        <div>
          <span className="eyebrow">YOUR PERSONAL OVERVIEW</span>
          <h2>Here's your care at a glance.</h2>
          <p>
            Welcome to your MediConnect {audience.toLowerCase()} workspace,
            {` ${username}.`}
          </p>
        </div>
        <div className="welcome-mark">
          <HeartPulse size={30} />
        </div>
      </div>

      <div className="dashboard-stat-grid">
        <div className="stat-card">
          <span className="stat-icon">
            <CalendarCheck size={20} />
          </span>
          <span className="stat-label">Appointments</span>
          <strong>—</strong>
          <small>Connect your service to view data</small>
        </div>

        <div className="stat-card">
          <span className="stat-icon lavender">
            <FileText size={20} />
          </span>
          <span className="stat-label">Records</span>
          <strong>—</strong>
          <small>Live data not connected yet</small>
        </div>

        <div className="stat-card">
          <span className="stat-icon peach">
            <Activity size={20} />
          </span>
          <span className="stat-label">Care activity</span>
          <strong>—</strong>
          <small>Live data not connected yet</small>
        </div>
      </div>

      <div className="dashboard-section-title">
        <div>
          <span className="eyebrow">YOUR WORKSPACE</span>
          <h3>Quick access</h3>
        </div>
        <span className="section-note">
          Choose a module to continue
        </span>
      </div>

      <div className="dashboard-module-grid">
        {cards.map(([Icon, title, desc, path]) => (
          <article
            className="module-card"
            key={title}
            onClick={() => navigate(`/dashboard/${path}`)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                navigate(`/dashboard/${path}`);
              }
            }}
          >
            <div className="module-icon">
              <Icon size={22} />
            </div>

            <h4>{title}</h4>
            <p>{desc}</p>

            <span className="module-arrow">
              <ArrowUpRight size={18} />
            </span>
          </article>
        ))}
      </div>

      <div className="dashboard-footnote">
        <ShieldCheck size={17} />
        <span>
          Your workspace is protected by your signed-in session.
          Service data will appear here after the corresponding
          backend APIs are connected.
        </span>
      </div>
    </DashboardShell>
  );
}
