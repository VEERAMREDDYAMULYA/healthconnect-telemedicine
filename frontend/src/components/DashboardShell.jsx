import { Activity, Bell, CalendarDays, ClipboardList, FileText, HeartPulse, LayoutDashboard, LogOut, Menu, Settings, ShieldCheck, Stethoscope, UserRound, Users } from "lucide-react";
import { useNavigate } from "react-router-dom";

const icons = { dashboard: LayoutDashboard, appointments: CalendarDays, records: FileText, prescriptions: ClipboardList, care: HeartPulse, patients: Users, profile: UserRound, settings: Settings, admin: ShieldCheck, doctor: Stethoscope };

export default function DashboardShell({ role, children }) {
  const navigate = useNavigate();
  const name = localStorage.getItem("username") || "there";
  const normalizedRole = role.toLowerCase();
  const isAdmin = normalizedRole === "admin";
  const isPractitioner = ["practitioner", "doctor"].includes(normalizedRole);
  const menu = isAdmin
    ? [["dashboard","Overview"],["patients","Users & patients"],["appointments","Appointments"],["admin","Administration"]]
    : isPractitioner
      ? [["dashboard","Overview"],["appointments","Appointments"],["patients","My patients"],["records","Clinical records"],["profile","My profile"]]
      : [["dashboard","Overview"],["appointments","Appointments"],["records","Health records"],["prescriptions","Prescriptions"],["care","Care & wellness"],["profile","My profile"]];
  const logout = () => {
    ["token", "username", "role"].forEach((key) => localStorage.removeItem(key));
    navigate("/");
  };
  return (
    <div className="dashboard-layout">
      <aside className="dashboard-sidebar">
        <a className="navbar-brand brand-mark sidebar-brand" href="/dashboard"><span className="brand-icon"><Activity size={21}/></span>Medi<span>Connect</span></a>
        <div className="sidebar-caption">WORKSPACE</div>
        <div className="sidebar-menu">{menu.map(([key,label]) => { const Icon = icons[key] || LayoutDashboard; return <a href={key === "dashboard" ? "/dashboard" : "#workspace"} className={key === "dashboard" ? "side-link active" : "side-link"} key={key}><Icon size={18}/>{label}</a>; })}</div>
        <div className="sidebar-bottom"><button className="side-link logout-link" onClick={logout}><LogOut size={18}/> Sign out</button></div>
      </aside>
      <main className="dashboard-main">
        <div className="dashboard-topbar">
          <div><span className="eyebrow">YOUR HEALTHCARE SPACE</span><h1>Welcome back, {name}</h1></div>
          <div className="topbar-right"><span className="role-pill">{role}</span><span className="avatar">{name.slice(0,1).toUpperCase()}</span></div>
        </div>
        <div className="dashboard-content" id="workspace">{children}</div>
      </main>
    </div>
  );
}
