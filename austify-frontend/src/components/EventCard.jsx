import { Link } from "react-router-dom";

export default function EventCard({ id, title, date, time, organizer, poster }) {
  return (
    <div className="card event-card">
      {poster ? (
        <img src={poster} alt={title} style={{borderRadius:12, marginBottom:12, width:'100%', height:160, objectFit:'cover'}} />
      ) : null}

      {/* Title → clickable */}
      <h3 style={{ marginBottom: 6 }}>
        <Link to={`/events/${id}`} className="nav-link" style={{ padding: 0 }}>
          {title}
        </Link>
      </h3>

      <div className="meta">{date} · {time}</div>
      <div className="org">Organized by: {organizer}</div>

      {/* Primary CTA */}
      <div style={{ display:'flex', gap:10, marginTop:12 }}>
        <Link to={`/events/${id}`} className="btn btn-primary">View Details</Link>
        <button className="btn">Register</button> {/* UI only */}
      </div>
    </div>
  );
}
