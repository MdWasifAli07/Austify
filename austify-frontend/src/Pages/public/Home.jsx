import data from "../../data/events.json";
import EventCard from "../../components/EventCard";

export default function Home(){
  return (
    <>
      {/* Hero */}
      <section className="hero">
        <div className="container">
          <h1>Discover, Manage & Register for University Events with AUSTify</h1>
          <p>The easiest way for students and clubs to connect through events.</p>
          <div className="search">
            <input className="input" placeholder="Search for events" />
            <a href="/events" className="btn btn-primary">Search</a>
          </div>
        </div>
      </section>

      {/* Upcoming Events */}
      <section className="section">
        <div className="container">
          <div className="page-header">
            <div className="page-title">Upcoming Events at Your University</div>
            <div className="page-actions"><a className="btn" href="/events">View all</a></div>
          </div>

          <div className="grid grid-4">
            {data.map(e => (
              <EventCard
                key={e.id}
                id={e.id}
                title={e.title}
                date={e.date}
                time={e.time}
                organizer={e.organizer}
                poster={e.poster}
              />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
