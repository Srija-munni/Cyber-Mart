
import { Link } from "react-router-dom";

function Home() {
  return (
    <main className="home-page">

      <div className="hero-content">
        <span className="hero-label">
          ✦ YOUR DIGITAL SECURITY HUB
        </span>

        <h1>
          Secure Your
          <br />
          <span>Digital World.</span>
        </h1>

        <p>
          Discover powerful cybersecurity tools and learn
          the skills to protect your digital future.
          Everything you need, all in one place.
        </p>

        <div className="hero-buttons">
          <Link to="/products" className="hero-btn primary-btn">
            Explore Products →
          </Link>

          <Link to="/courses" className="hero-btn secondary-btn">
            Explore Courses →
          </Link>
        </div>

        <div className="hero-stats">
          <div>
            <h3>Secure</h3>
            <span>Shopping</span>
          </div>
          <div>
            <h3>Learn</h3>
            <span>Cyber Skills</span>
          </div>
          <div>
            <h3>Protect</h3>
            <span>Your Future</span>
          </div>
        </div>
      </div>

      <div className="hero-visual">

        <div className="shield-aura"></div>

        {/* ORBITAL RINGS */}
        <div className="orbit orbit-outer">
          <span className="orbit-dot"></span>
        </div>

        <div className="orbit orbit-middle">
          <span className="orbit-dot"></span>
        </div>

        <div className="orbit orbit-inner">
          <span className="orbit-dot"></span>
        </div>

        {/* CENTER SHIELD */}
        <div className="shield-image">
          <img
            src="/cyber-shield.png"
            alt="3D CyberMart security shield"
          />
        </div>

        {/* PARTICLES */}
        <span className="particle particle-one">✦</span>
        <span className="particle particle-two">✧</span>
        <span className="particle particle-three">✦</span>
        <span className="particle particle-four">•</span>
        <span className="particle particle-five">✧</span>

        <div className="floating-card card-top">
          <span>🔐</span>
          <div>
            <strong>Secure Access</strong>
            <small>Protection active</small>
          </div>
        </div>

        <div className="floating-card card-bottom">
          <span>⚡</span>
          <div>
            <strong>Cyber Defense</strong>
            <small>Digital protection</small>
          </div>
        </div>

        <div className="floating-status">
          <span className="status-dot"></span>
          SYSTEM PROTECTED
        </div>

      </div>
    </main>
  );
}

export default Home;
