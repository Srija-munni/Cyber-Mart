
import { Link } from "react-router-dom";

function About() {
  return (
    <main className="about-page">

      <section className="about-hero">
        <span className="about-label">✦ ABOUT CYBERMART</span>

        <h1>
          Making the Digital World
          <br />
          <span>Safer & Smarter.</span>
        </h1>

        <p>
          CyberMart is a cybersecurity-focused platform where
          technology meets learning. Discover security products,
          explore courses, and take a step towards a safer digital future.
        </p>

        <Link to="/products" className="about-button">
          Explore Our Store →
        </Link>
      </section>

      <section className="about-mission">
        <div className="mission-visual">
          <div className="mission-circle">
            <span>🛡️</span>
          </div>
          <div className="mission-orbit"></div>
        </div>

        <div className="mission-content">
          <span className="about-label">OUR PURPOSE</span>
          <h2>Security Should Be <span>Accessible to Everyone.</span></h2>
          <p>
            In today's connected world, digital security is important
            for everyone. CyberMart brings useful cybersecurity
            products and learning resources together in one place.
          </p>
          <p>
            Our goal is to make it easier for people to discover
            security tools and develop the knowledge needed to
            protect themselves online.
          </p>
        </div>
      </section>

      <section className="about-features">
        <div className="about-section-heading">
          <span className="about-label">WHAT WE OFFER</span>
          <h2>Everything in One <span>Cyber Hub.</span></h2>
        </div>

        <div className="about-feature-grid">
          <article className="about-feature-card">
            <span>🔐</span>
            <h3>Security Products</h3>
            <p>
              Explore cybersecurity tools and products designed
              to support digital protection.
            </p>
            <Link to="/products">Explore Products →</Link>
          </article>

          <article className="about-feature-card">
            <span>🎓</span>
            <h3>Learning Academy</h3>
            <p>
              Discover cybersecurity courses and build knowledge
              from beginner to advanced levels.
            </p>
            <Link to="/courses">Explore Courses →</Link>
          </article>

          <article className="about-feature-card">
            <span>🌐</span>
            <h3>Digital Awareness</h3>
            <p>
              Understand the importance of online safety,
              privacy, and responsible technology use.
            </p>
            <Link to="/">Visit Home →</Link>
          </article>
        </div>
      </section>

      <section className="about-bottom">
        <span>✦ YOUR DIGITAL FUTURE STARTS HERE</span>
        <h2>Learn. Protect. Grow.</h2>
        <p>Explore the world of cybersecurity with CyberMart.</p>
        <Link to="/courses" className="about-button">
          Start Learning →
        </Link>
      </section>

    </main>
  );
}

export default About;
