import { useParams } from "react-router-dom";

export default function AdminEditEvent(){
  const { id } = useParams();
  return (
    <section className="section">
      <div className="container" style={{maxWidth:880}}>
        <h2>Edit Event</h2>
        <p className="meta" style={{marginBottom:12}}>Event ID: {id}</p>
        {/* বাস্তবে এখানে CreateEvent-এর মতো ফর্ম থাকবে, শুরুতে existing data prefill করবেন */}
        <div className="card">
          <p>Coming soon: prefilled form with data for <b>{id}</b>.</p>
        </div>
      </div>
    </section>
  );
}
