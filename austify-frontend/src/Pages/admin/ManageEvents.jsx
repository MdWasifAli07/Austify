import data from "../../data/events.json";
import { Link } from "react-router-dom";

export default function AdminManageEvents(){
  return (
    <section className="section">
      <div className="container">
        <div className="page-header">
          <div className="page-title">Manage Events</div>
          <div className="page-actions">
            <Link to="/admin/events/new" className="btn btn-primary">+ Create Event</Link>
          </div>
        </div>

        <div className="card">
          <table className="table">
            <thead><tr><th>Title</th><th>Date</th><th>Time</th><th>Category</th><th>Actions</th></tr></thead>
            <tbody>
              {data.map(e => (
                <tr key={e.id}>
                  <td>{e.title}</td>
                  <td>{e.date}</td>
                  <td>{e.time}</td>
                  <td>{e.category || "-"}</td>
                  <td style={{display:"flex", gap:8}}>
                    <Link className="btn" to={`/events/${e.id}`}>Preview</Link>
                    <Link className="btn" to={`/admin/events/${e.id}/edit`}>Edit</Link>
                    <button className="btn">Disable</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
