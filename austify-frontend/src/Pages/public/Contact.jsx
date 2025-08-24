export default function Contact(){
  return (
    <>
      {/* Page header */}
      <section className="section">
        <div className="container">
          <h1 style={{marginBottom:10}}>Contact Us</h1>
          <p className="meta" style={{color:'#c3cfdb'}}>
            We’re here to help! Reach out with any questions or feedback.
          </p>
        </div>
      </section>

      {/* Form + Sidebar */}
      <section className="section" style={{paddingTop:0}}>
        <div className="container grid grid-2">
          {/* Form */}
          <div className="card">
            <h2 style={{marginBottom:12}}>Send us a Message</h2>
            <form className="contact-form" onSubmit={(e)=>e.preventDefault()}>
              <label>
                <span>Your Name</span>
                <input className="input" placeholder="Enter your name" required />
              </label>
              <label>
                <span>Your Email</span>
                <input className="input" type="email" placeholder="Enter your email" required />
              </label>
              <label>
                <span>Subject (optional)</span>
                <input className="input" placeholder="Enter subject" />
              </label>
              <label>
                <span>Message</span>
                <textarea className="input" rows="6" placeholder="Type your message..." required />
              </label>
              <div style={{display:'flex', gap:12, marginTop:6}}>
                <button className="btn btn-primary" type="submit">Send Message</button>
                <button className="btn" type="reset">Reset</button>
              </div>
            </form>
          </div>

          {/* Sidebar info */}
          <div className="card">
            <h2 style={{marginBottom:12}}>Other Ways to Connect</h2>
            <div className="contact-info">
              <div>
                <h3>Email</h3>
                <p className="meta">support@austify.com</p>
              </div>
              <div>
                <h3>Follow Us</h3>
                <div className="chips" style={{marginTop:8}}>
                  <span className="chip teal">Twitter/X</span>
                  <span className="chip emerald">LinkedIn</span>
                  <span className="chip pink">Instagram</span>
                </div>
              </div>
              <div>
                <h3>Address</h3>
                <p className="meta">University Conference Center, Dhaka</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
