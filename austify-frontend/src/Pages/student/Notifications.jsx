export default function Notifications(){
  const items = [
    { id:1, title:'You are registered for Tech Summit 2024', time:'2h ago' },
    { id:2, title:'Art Exhibition starts tomorrow at 12:00 PM', time:'1d ago' },
    { id:3, title:'Certificate issued: Design Thinking Workshop', time:'3d ago' }
  ];
  return (
    <section className="section">
      <div className="container" style={{maxWidth:800}}>
        <div className="page-header">
          <div className="page-title">Notifications</div>
          <div className="page-actions"><button className="btn">Mark all as read</button></div>
        </div>
        <div className="grid" style={{gap:12}}>
          {items.map(n => (
            <div key={n.id} className="card">
              <div style={{display:'flex', justifyContent:'space-between', alignItems:'center'}}>
                <h3>{n.title}</h3>
                <span className="badge">{n.time}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
