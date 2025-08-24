import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

export default function Login(){
  const { login } = useAuth();
  const nav = useNavigate();
  const [email,setEmail] = useState("");
  const [password,setPassword] = useState("");
  const [role,setRole] = useState("student");

  const onSubmit = (e) => {
    e.preventDefault();
    login({ email, role });
    nav(role === 'admin' ? '/admin/dashboard' : '/student/dashboard', { replace:true });
  };

  return (
    <section className="section" style={{background:"var(--bg-alt)"}}>
      <div className="container" style={{maxWidth:520}}>
        <div className="card">
          <h2 style={{marginBottom:16}}>AUSTify</h2>
          <p style={{color:'var(--color-muted)', marginBottom:12}}>Sign in to manage and discover university events.</p>
          <form onSubmit={onSubmit} style={{display:'grid', gap:12}}>
            <input className="input" placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} required />
            <input className="input" placeholder="Password" type="password" value={password} onChange={e=>setPassword(e.target.value)} required />
            <div style={{display:'flex', gap:16}}>
              <label><input type="radio" name="role" value="student" checked={role==='student'} onChange={e=>setRole(e.target.value)} /> Student</label>
              <label><input type="radio" name="role" value="admin" checked={role==='admin'} onChange={e=>setRole(e.target.value)} /> Admin</label>
            </div>
            <button className="btn btn-primary" type="submit">Log in</button>
          </form>
          <div style={{marginTop:12}}>
            Forgot password? <Link to="/forgot-password">Reset</Link>
          </div>
          <div style={{marginTop:6}}>
            No account? <Link to="/signup">Create an account</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
