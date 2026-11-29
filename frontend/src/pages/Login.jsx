import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Activity, Eye, EyeOff, LockKeyhole, UserRound } from "lucide-react";
import api from "../api";

export default function Login() {
  const [username,setUsername] = useState("");
  const [password,setPassword] = useState("");
  const [showPassword,setShowPassword] = useState(false);
  const [error,setError] = useState("");
  const [loading,setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setLoading(true);
    try {
      const response = await api.post("/auth/login", { username, password });
      const data = response.data;
      if (!data?.token) throw new Error("The server did not return a login token.");
      localStorage.setItem("token", data.token);
      localStorage.setItem("username", data.username || username);
      localStorage.setItem("role", data.role || "user");
      navigate("/dashboard", { replace: true });
    } catch (err) {
      setError(err.response?.data?.message || (typeof err.response?.data === "string" ? err.response.data : "") || err.message || "Unable to sign in. Please try again.");
    } finally { setLoading(false); }
  };

  return <main className="auth-page"><div className="auth-card">
    <div className="auth-art"><div className="auth-art-brand"><span className="brand-icon"><Activity size={22}/></span> MediConnect</div><div className="auth-art-content"><span className="eyebrow light">WELCOME BACK</span><h2>Good health starts with a connected journey.</h2><p>Your healthcare workspace is just a sign in away.</p></div><div className="auth-art-bottom">CARE THAT CONNECTS <span>✦</span></div></div>
    <div className="auth-form-wrap"><div className="auth-form-heading"><div className="eyebrow">YOUR ACCOUNT</div><h1>Sign in</h1><p>Enter your account details to continue.</p></div>
      <form onSubmit={handleSubmit}>
        <label htmlFor="username">Username</label><div className="input-with-icon"><UserRound size={18}/><input id="username" value={username} onChange={e=>setUsername(e.target.value)} placeholder="Enter your username" autoComplete="username" required/></div>
        <label htmlFor="password">Password</label><div className="input-with-icon"><LockKeyhole size={18}/><input id="password" type={showPassword ? "text":"password"} value={password} onChange={e=>setPassword(e.target.value)} placeholder="Enter your password" autoComplete="current-password" required/><button type="button" className="password-toggle" onClick={()=>setShowPassword(!showPassword)} aria-label="Toggle password visibility">{showPassword?<EyeOff size={18}/>:<Eye size={18}/>}</button></div>
        {error && <div className="form-error" role="alert">{error}</div>}
        <button className="btn btn-primary-main auth-submit" type="submit" disabled={loading}>{loading?"Signing in...":"Sign in"} <span>→</span></button>
      </form>
      <p className="auth-switch">New to MediConnect? <Link to="/register">Create an account</Link></p>
      <p className="auth-hint">Use the username and password configured in your Auth Service.</p>
    </div>
  </div></main>;
}
