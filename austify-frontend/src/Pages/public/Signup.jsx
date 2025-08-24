export default function Signup(){
  return (
    <section className="section" style={{background:"var(--bg-alt)"}}>
      <div className="container" style={{maxWidth:560}}>
        <div className="card">
          <h2 style={{marginBottom:16}}>Create your account</h2>
          <div style={{display:'grid', gap:12}}>
            <input className="input" placeholder="Full Name" />
            <input className="input" placeholder="Email" />
            <input className="input" placeholder="Password" type="password" />
            <input className="input" placeholder="Confirm Password" type="password" />
            <select className="input" defaultValue="">
              <option value="" disabled>Role (Student / Admin)</option>
              <option>Student</option>
              <option>Admin</option>
            </select>
            <button className="btn btn-primary">Sign Up</button>
          </div>
        </div>
      </div>
    </section>
  );
}
