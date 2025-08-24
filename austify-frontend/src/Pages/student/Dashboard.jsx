export default function StudentDashboard(){
  return (
    <section className="section">
      <div className="container">
        <h2>Student Dashboard</h2>
        <p className="meta" style={{marginTop:4}}>Overview of your events, progress and certificates.</p>

        <div className="kpis" style={{marginTop:16}}>
          <div className="kpi-card"><div className="meta">Registered Events</div><h1>12</h1></div>
          <div className="kpi-card"><div className="meta">Upcoming</div><h1>3</h1></div>
          <div className="kpi-card"><div className="meta">Certificates</div><h1>5</h1></div>
        </div>

        <div className="card" style={{marginTop:18}}>
          <h3 style={{marginBottom:10}}>My Registered Events</h3>
          <table className="table">
            <thead><tr><th>Poster</th><th>Event Title</th><th>Date/Time</th><th>Status</th><th>Action</th></tr></thead>
            <tbody>
              <tr><td>—</td><td>Tech Summit 2024</td><td>July 15, 2024 · 9:00 AM</td><td><span className="badge">Upcoming</span></td><td><button className="btn">Unregister</button></td></tr>
              <tr><td>—</td><td>Design Thinking Workshop</td><td>June 20, 2024 · 1:00 PM</td><td><span className="badge">Completed</span></td><td><button className="btn">View</button></td></tr>
              <tr><td>—</td><td>Marketing Masterclass</td><td>Aug 5, 2024 · 10:00 AM</td><td><span className="badge">Upcoming</span></td><td><button className="btn">Unregister</button></td></tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
