export default function Certificates(){
  const data = [
    { id: 'c1', title: 'Design Thinking Workshop', date: 'Jun 20, 2024' },
    { id: 'c2', title: 'Tech Summit 2024', date: 'Jul 15, 2024' },
    { id: 'c3', title: 'Marketing Masterclass', date: 'Aug 5, 2024' }
  ];

  return (
    <section className="section">
      <div className="container">
        <div className="page-header">
          <div className="page-title">Certificates</div>
          <div className="page-actions"><button className="btn">Export PDF</button></div>
        </div>

        <div className="grid grid-3">
          {data.map(c => (
            <div key={c.id} className="card">
              <h3 style={{marginBottom:6}}>{c.title}</h3>
              <p className="meta">Issued: {c.date}</p>
              <div style={{marginTop:12, display:'flex', gap:8}}>
                <button className="btn btn-primary">Download</button>
                <button className="btn">Share</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
