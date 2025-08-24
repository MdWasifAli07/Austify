export default function About(){
  return (
    <>
      {/* Page header */}
      <section className="section">
        <div className="container">
          <h1 style={{marginBottom:10}}>About AUSTify</h1>
          <p className="meta" style={{color:'#c3cfdb'}}>
            Learn more about our mission, our team, and what we stand for.
          </p>
        </div>
      </section>

      {/* Mission + Story */}
      <section className="section">
        <div className="container grid grid-2">
          <div className="card">
            <h2 style={{marginBottom:10}}>Our Mission</h2>
            <p>
              AUSTify is dedicated to enhancing the university experience by providing a seamless platform for
              students and clubs to connect and manage events. We help every student easily discover,
              participate in, and organize events that enrich academic and social life.
            </p>
          </div>
          <div className="card">
            <h2 style={{marginBottom:10}}>Our Story</h2>
            <p>
              We began with a simple goal—make campus events effortless. From a small idea, AUSTify has grown
              into a comprehensive platform, driven by a commitment to campus engagement and community building.
            </p>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="section" style={{paddingTop:0}}>
        <div className="container">
          <h2 style={{marginBottom:16}}>Our Team</h2>
          <div className="grid grid-3">
            <div className="card about-team">
              <div className="avatar" aria-hidden="true">EC</div>
              <h3>Ethan Carter</h3>
              <p className="meta">Co‑founder & CEO</p>
            </div>
            <div className="card about-team">
              <div className="avatar" aria-hidden="true">SB</div>
              <h3>Sophia Bennett</h3>
              <p className="meta">Head of Marketing</p>
            </div>
            <div className="card about-team">
              <div className="avatar" aria-hidden="true">LH</div>
              <h3>Liam Harper</h3>
              <p className="meta">Lead Developer</p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section" style={{paddingTop:0}}>
        <div className="container">
          <h2 style={{marginBottom:16}}>Our Values</h2>
          <div className="grid grid-3">
            <div className="card">
              <h3>Community</h3>
              <p className="meta">We build an inclusive campus community where everyone feels valued and connected.</p>
            </div>
            <div className="card">
              <h3>Transparency</h3>
              <p className="meta">We operate with openness and clarity to earn trust in everything we do.</p>
            </div>
            <div className="card">
              <h3>Innovation</h3>
              <p className="meta">We keep improving with creative ideas that enhance the university experience.</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
