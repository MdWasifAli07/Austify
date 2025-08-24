export default function AdminDashboard(){
  return (
    <section className="section">
      <div className="container">
        <h2>Admin Dashboard</h2>
        <p className="meta" style={{marginTop:4}}>Overview of events, attendees and platform stats.</p>

        <div className="kpis" style={{marginTop:16}}>
          <div className="kpi-card"><div className="meta">Total Events</div><h1>28</h1></div>
          <div className="kpi-card"><div className="meta">Active Now</div><h1>4</h1></div>
          <div className="kpi-card"><div className="meta">Total Attendees</div><h1>1,245</h1></div>
        </div>

        <div className="card" style={{marginTop:18}}>
          <h3 style={{marginBottom:10}}>Recent Registrations</h3>
          <table className="table">
            <thead><tr><th>Name</th><th>Event</th><th>Date</th><th>Status</th></tr></thead>
            <tbody>
              <tr><td>Faria Rahman</td><td>Tech Summit 2025</td><td>Aug 24, 2025</td><td><span className="badge">New</span></td></tr>
              <tr><td>Rafiul Islam</td><td>Design Workshop</td><td>Aug 23, 2025</td><td><span className="badge">Confirmed</span></td></tr>
              <tr><td>Tanvir Hasan</td><td>Career Fair</td><td>Aug 21, 2025</td><td><span className="badge">Waitlist</span></td></tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
