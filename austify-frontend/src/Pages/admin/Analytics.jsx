export default function AdminAnalytics(){
  return (
    <section className="section">
      <div className="container">
        <h2>Analytics</h2>
        <p className="meta" style={{marginTop:4}}>Insights across events, categories and attendance.</p>

        <div className="kpis" style={{marginTop:16}}>
          <div className="kpi-card"><div className="meta">Avg. Registrations/Event</div><h1>96</h1></div>
          <div className="kpi-card"><div className="meta">Check‑in Rate</div><h1>78%</h1></div>
          <div className="kpi-card"><div className="meta">Top Category</div><h1>Tech</h1></div>
        </div>

        <div className="card" style={{marginTop:18}}>
          <h3 style={{marginBottom:8}}>Trends</h3>
          <p className="meta">Charts coming soon (UI only).</p>
        </div>
      </div>
    </section>
  );
}
