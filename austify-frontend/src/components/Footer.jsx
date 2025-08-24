export default function Footer(){
  return (
    <footer className="footer">
      <div className="container" style={{display:'flex',justifyContent:'space-between',alignItems:'center',gap:12}}>
        <div>© 2024 AUSTify. All rights reserved.</div>
        <div style={{display:'flex',gap:16}}>
          <a href="#">About AUSTify</a>
          <a href="#">Help/FAQ</a>
          <a href="#">Terms & Privacy</a>
          <a href="#">Contact</a>
        </div>
      </div>
    </footer>
  );
}
