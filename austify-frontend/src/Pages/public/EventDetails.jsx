import { useParams, Link } from "react-router-dom";
import data from "../../data/events.json";

export default function EventDetails(){
  const { id } = useParams();
  const event = data.find(e => e.id === id);

  if (!event) {
    return (
      <section className="section">
        <div className="container">
          <h2>Event not found</h2>
          <Link to="/events" className="btn" style={{marginTop:12}}>Back to All Events</Link>
        </div>
      </section>
    );
  }

  return (
    <section className="section">
      <div className="container" style={{maxWidth: 960}}>
        <Link to="/events" className="btn" style={{marginBottom:12}}>← Back to All Events</Link>

        {event.poster ? (
          <img src={event.poster} alt={event.title} style={{borderRadius:16, width:'100%', height:300, objectFit:'cover', marginBottom:16}} />
        ) : null}

        <h1 style={{marginBottom:10}}>{event.title}</h1>
        <div className="meta">{event.date} · {event.time}</div>
        <div className="meta" style={{marginTop:6}}>Location: {event.location || "University Conference Center"}</div>
        <div className="meta" style={{marginTop:6, marginBottom:14}}>Organizer: {event.organizer}</div>

        <div style={{display:'flex', gap:12, marginBottom:20}}>
          <button className="btn btn-primary">Register</button>
          <button className="btn">Share</button>
          <button className="btn">Add to Calendar</button>
        </div>

        <div className="card" style={{marginBottom:16}}>
          <h3 style={{marginBottom:8}}>Event Description</h3>
          <p>{event.description || "Details coming soon. Stay tuned!"}</p>
        </div>

        <div className="card">
          <h3 style={{marginBottom:8}}>Agenda</h3>
          {event.agenda?.length ? (
            <ul style={{display:'grid', gap:6}}>
              {event.agenda.map((item, i) => (
                <li key={i} className="meta">{item}</li>
              ))}
            </ul>
          ) : (
            <>
              <p>Opening Keynote — 9:00 AM - 10:00 AM</p>
              <p>Workshop Sessions — 10:30 AM - 12:00 PM</p>
              <p>Networking Lunch — 12:00 PM - 1:00 PM</p>
              <p>Closing Remarks — 4:30 PM - 5:00 PM</p>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
