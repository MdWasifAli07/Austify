export default function Settings(){
  return (
    <section className="section">
      <div className="container" style={{maxWidth:800}}>
        <h2>Settings</h2>
        <div className="card" style={{marginTop:12}}>
          <h3 style={{marginBottom:10}}>Notifications</h3>
          <div className="grid" style={{gridTemplateColumns:'1fr 1fr', gap:12}}>
            <label><input type="checkbox" defaultChecked/> Email notifications</label>
            <label><input type="checkbox" defaultChecked/> Event reminders</label>
            <label><input type="checkbox" /> Marketing updates</label>
            <label><input type="checkbox" defaultChecked/> Certificate issuance</label>
          </div>
        </div>
        <div className="card" style={{marginTop:12}}>
          <h3 style={{marginBottom:10}}>Privacy</h3>
          <div className="grid" style={{gridTemplateColumns:'1fr', gap:12}}>
            <label><input type="checkbox" defaultChecked/> Make my profile discoverable</label>
            <label><input type="checkbox" /> Share my attendance with clubs I follow</label>
          </div>
        </div>
      </div>
    </section>
  );
}
