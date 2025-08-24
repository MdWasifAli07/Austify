export default function AdminAttendees(){
  const rows = [
    { name:'Ayesha Khan', event:'Tech Summit 2025', status:'Checked‑in' },
    { name:'Mehedi Hasan', event:'Design Workshop', status:'Registered' },
    { name:'Nusrat Jahan', event:'Career Fair', status:'Waitlist' },
  ];

  return (
    <section className="section">
      <div className="container">
        <div className="page-header">
          <div className="page-title">Attendees</div>
          <div className="page-actions">
            <button className="btn">Export CSV</button>
          </div>
        </div>
        <div className="card">
          <table className="table">
            <thead><tr><th>Name</th><th>Event</th><th>Status</th><th>Action</th></tr></thead>
            <tbody>
              {rows.map((r,i)=>(
                <tr key={i}>
                  <td>{r.name}</td><td>{r.event}</td><td><span className="badge">{r.status}</span></td>
                  <td><button className="btn">Mark Check‑in</button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
