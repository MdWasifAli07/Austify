export default function MyEvents(){
  return (
    <section className="section">
      <div className="container">
        <div className="page-header">
          <div className="page-title">My Events</div>
          <div className="page-actions" style={{gap:8}}>
            <button className="btn btn-primary">All</button>
            <button className="btn">Upcoming</button>
            <button className="btn">Completed</button>
          </div>
        </div>

        <div className="card">
          <table className="table">
            <thead><tr><th>Poster</th><th>Title</th><th>Date</th><th>Status</th><th>Action</th></tr></thead>
            <tbody>
              <tr><td>—</td><td>Career Fair</td><td>Oct 26, 2024</td><td><span className="badge">Upcoming</span></td><td><button className="btn">View</button></td></tr>
              <tr><td>—</td><td>AI in Education</td><td>Nov 15, 2024</td><td><span className="badge">Upcoming</span></td><td><button className="btn">Unregister</button></td></tr>
              <tr><td>—</td><td>Art Exhibition</td><td>Dec 5, 2024</td><td><span className="badge">Completed</span></td><td><button className="btn">Certificate</button></td></tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
