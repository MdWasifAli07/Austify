import { useState } from "react";

export default function AdminCreateEvent(){
  const [form, setForm] = useState({ title:"", date:"", time:"", location:"", organizer:"", category:"Tech" });
  const update = e => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = e => {
    e.preventDefault();
    alert("Event created (UI only). Title: " + form.title);
  };

  return (
    <section className="section">
      <div className="container" style={{maxWidth:880}}>
        <h2>Create Event</h2>
        <form onSubmit={submit} className="grid" style={{gridTemplateColumns:"1fr 1fr", gap:12, marginTop:12}}>
          <input className="input" name="title" placeholder="Event Title" value={form.title} onChange={update} required />
          <input className="input" name="organizer" placeholder="Organizer" value={form.organizer} onChange={update} />
          <input className="input" name="date" type="date" value={form.date} onChange={update} required />
          <input className="input" name="time" type="time" value={form.time} onChange={update} required />
          <input className="input" name="location" placeholder="Location" value={form.location} onChange={update} />
          <select className="input" name="category" value={form.category} onChange={update}>
            <option>Tech</option><option>Sport</option><option>Cultural</option><option>Academic</option><option>Career</option><option>Music</option>
          </select>
          <textarea className="input" name="description" placeholder="Description" rows="6" style={{gridColumn:"1 / -1"}} onChange={update}/>
          <div style={{display:"flex", gap:10}}>
            <button className="btn btn-primary" type="submit">Create</button>
            <button className="btn" type="reset">Reset</button>
          </div>
        </form>
      </div>
    </section>
  );
}
