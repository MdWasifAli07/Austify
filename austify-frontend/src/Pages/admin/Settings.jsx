export default function AdminSettings(){
  return (
    <section className="section">
      <div className="container" style={{maxWidth:840}}>
        <h2>Admin Settings</h2>
        <div className="card" style={{marginTop:12}}>
          <h3 style={{marginBottom:8}}>Organization</h3>
          <div className="grid" style={{gridTemplateColumns:"1fr 1fr", gap:12}}>
            <input className="input" placeholder="Organization Name" defaultValue="AUST Events Office" />
            <input className="input" placeholder="Support Email" defaultValue="support@austify.com" />
            <input className="input" placeholder="Default Location" />
            <select className="input" defaultValue="Asia/Dhaka">
              <option>Asia/Dhaka</option><option>Asia/Kolkata</option><option>UTC</option>
            </select>
          </div>
          <div style={{marginTop:12}}>
            <button className="btn btn-primary">Save</button>
          </div>
        </div>
      </div>
    </section>
  );
}
