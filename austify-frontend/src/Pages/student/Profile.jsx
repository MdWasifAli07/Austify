export default function Profile(){
  return (
    <section className="section">
      <div className="container" style={{maxWidth:840}}>
        <h2>Profile</h2>
        <div className="grid grid-2" style={{marginTop:16}}>
          <div className="card">
            <h3 style={{marginBottom:10}}>Personal Information</h3>
            <div className="grid" style={{gridTemplateColumns:'1fr 1fr', gap:12}}>
              <input className="input" placeholder="Full Name" defaultValue="Sarah Ahmed" />
              <input className="input" placeholder="Student ID" defaultValue="AUST-20-1234" />
              <input className="input" placeholder="Email" defaultValue="sarah@example.com" />
              <input className="input" placeholder="Phone" defaultValue="+8801XXXXXXXXX" />
              <input className="input" placeholder="Department" defaultValue="CSE" />
              <input className="input" placeholder="Batch" defaultValue="2020" />
            </div>
            <div style={{marginTop:12}}>
              <button className="btn btn-primary">Save Changes</button>
            </div>
          </div>
          <div className="card">
            <h3 style={{marginBottom:10}}>Change Password</h3>
            <div className="grid" style={{gridTemplateColumns:'1fr', gap:12}}>
              <input className="input" placeholder="Current Password" type="password" />
              <input className="input" placeholder="New Password" type="password" />
              <input className="input" placeholder="Confirm New Password" type="password" />
            </div>
            <div style={{marginTop:12}}>
              <button className="btn">Update Password</button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
