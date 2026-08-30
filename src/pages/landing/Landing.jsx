import { Link } from "react-router-dom";
import logo from "../../assets/Logo.png";
// import marl from "../../assets/Logo1.png";
import "./Landing.css";

function Landing() {
  return (
    <div className="landing">

      {/* ================= NAVBAR ================= */}

      <nav className="landing-navbar">

        <Link to="/" className="landing-logo">
          <img src={logo} alt="MediFind Logo" />
          <span>
            Medi<span>Find</span>
          </span>
        </Link>


        <div className="landing-nav-links">

          <a href="#how-it-works">
            How It Works
          </a>

          <a href="#features">
            Features
          </a>

          <Link
            to="/login"
            className="landing-login"
          >
            Login
          </Link>

          <Link
            to="/signup"
            className="landing-signup"
          >
            Sign Up
          </Link>

        </div>

      </nav>


      {/* ================= HERO ================= */}

      <main className="landing-hero">

        <div className="hero-content">

          <div className="hero-pill">
            <span>✦</span>
            Smarter way to find your medicine
          </div>


          <h1>
            Find your medicine.
            <br />

            <span>Without the hassle.</span>
          </h1>


          <p className="hero-description">
            Search for your medicine, discover available
            pharmacies, compare prices, and reserve what
            you need — all in one simple place.
          </p>


          <div className="hero-actions">

            <Link
              to="/signup"
              className="hero-primary-btn"
            >
              Get Started
              <span>→</span>
            </Link>


            <a
              href="#how-it-works"
              className="hero-secondary-btn"
            >
              See how it works
              <span>↓</span>
            </a>

          </div>


          {/* TRUST */}

          <div className="hero-trust">

            <div className="trust-users">

              <span>✓</span>

              <div>
                <strong>Simple & convenient</strong>
                <small>Made for everyday medicine needs</small>
              </div>

            </div>

          </div>

        </div>


        {/* ================= HERO VISUAL ================= */}

        <div className="hero-visual">

          <div className="hero-circle circle-one"></div>
          <div className="hero-circle circle-two"></div>


          {/* MAIN LOGO CARD */}

          <div className="hero-logo-card">

            <div className="hero-logo-glow"></div>

            <img
              src={logo}
              alt="MediFind"
              className="hero-logo"
            />

            <div className="logo-card-text">

              <strong>
                MediFind
              </strong>

              <span>
                Find • Compare • Reserve
              </span>

            </div>

          </div>


          {/* SEARCH CARD */}

          <div className="floating-card search-card">

            <div className="floating-icon search-icon">
              ⌕
            </div>

            <div>
              <small>SEARCH</small>

              <strong>
                Panadol Extra
              </strong>

              <span>
                Medicine found
              </span>
            </div>

            <span className="floating-check">
              ✓
            </span>

          </div>


          {/* PHARMACY CARD */}

          <div className="floating-card pharmacy-card">

            <div className="floating-icon pharmacy-icon">
              ♡
            </div>

            <div>
              <small>AVAILABLE NEARBY</small>

              <strong>
                3 Pharmacies
              </strong>

              <span>
                Compare & choose
              </span>
            </div>

          </div>


          {/* PRICE CARD */}

          <div className="floating-price-card">

            <span>
              BEST PRICE
            </span>

            <strong>
              75 <small>EGP</small>
            </strong>

            <p>
              Available now
            </p>

          </div>

        </div>

      </main>


      {/* ================= HOW IT WORKS ================= */}

      <section
        className="how-section"
        id="how-it-works"
      >

        <div className="section-heading">

          <span>
            HOW IT WORKS
          </span>

          <h2>
            Finding medicine made simple.
          </h2>

          <p>
            From searching to reserving, MediFind keeps
            everything in a few easy steps.
          </p>

        </div>


        <div className="steps-container">

          <div className="step-card">

            <div className="step-top">
              <span className="step-number">
                01
              </span>

              <span className="step-icon">
                ⌕
              </span>
            </div>

            <h3>
              Search
            </h3>

            <p>
              Enter the name of the medicine you need
              and instantly see available options.
            </p>

          </div>


          <div className="step-line"></div>


          <div className="step-card">

            <div className="step-top">
              <span className="step-number">
                02
              </span>

              <span className="step-icon">
                ◉
              </span>
            </div>

            <h3>
              Compare
            </h3>

            <p>
              Explore pharmacies, check availability
              and compare medicine prices.
            </p>

          </div>


          <div className="step-line"></div>


          <div className="step-card">

            <div className="step-top">
              <span className="step-number">
                03
              </span>

              <span className="step-icon">
                ✓
              </span>
            </div>

            <h3>
              Reserve
            </h3>

            <p>
              Choose the pharmacy that works for you
              and reserve your medicine easily.
            </p>

          </div>

        </div>

      </section>


      {/* ================= FEATURES ================= */}

      <section
        className="features-section"
        id="features"
      >

        <div className="features-wrapper">

          <div className="features-heading">

            <span>
              WHY MEDIFIND
            </span>

            <h2>
              Everything you need,
              <br />
              <em>in one place.</em>
            </h2>

            <p>
              No more checking pharmacy after pharmacy.
              MediFind helps you make a faster and easier
              decision.
            </p>

          </div>


          <div className="features-grid">

            <div className="feature-card large">

              <div className="feature-icon">
                ⌕
              </div>

              <h3>
                Smart Medicine Search
              </h3>

              <p>
                Quickly search for medicines and find
                pharmacies where they're available.
              </p>

              <div className="feature-mini-search">
                <span>⌕</span>
                <span>Search medicine...</span>
              </div>

            </div>


            <div className="feature-card">

              <div className="feature-icon">
                ◎
              </div>

              <h3>
                Nearby Pharmacies
              </h3>

              <p>
                Discover pharmacies and check their
                locations and availability.
              </p>

            </div>


            <div className="feature-card">

              <div className="feature-icon">
                ♡
              </div>

              <h3>
                Save Favorites
              </h3>

              <p>
                Keep the medicines you use most
                somewhere easy to find.
              </p>

            </div>


            <div className="feature-card wide">

              <div>

                <div className="feature-icon">
                  ✓
                </div>

                <h3>
                  Easy Reservations
                </h3>

                <p>
                  Reserve your medicine, choose how
                  you'll receive it, and keep track of
                  your reservations.
                </p>

              </div>

              <div className="reservation-preview">

                <span>
                  Reservation
                </span>

                <strong>
                  Panadol Extra
                </strong>

                <small>
                  Confirmed · Ready for pickup
                </small>

              </div>

            </div>

          </div>

        </div>

      </section>


      {/* ================= CTA ================= */}

      <section className="landing-cta">

        <div className="cta-glow"></div>

        <div className="cta-content">

          <span>
            YOUR MEDICINE IS CLOSER THAN YOU THINK
          </span>

          <h2>
            Ready to find
            <br />
            what you need?
          </h2>

          <p>
            Start your search with MediFind today.
          </p>


          <div className="cta-buttons">

            <Link
              to="/signup"
              className="cta-primary"
            >
              Create an Account
              <span>→</span>
            </Link>

            <Link
              to="/login"
              className="cta-login"
            >
              Already have an account? Login
            </Link>

          </div>

        </div>

      </section>


      {/* ================= FOOTER ================= */}

      <footer className="landing-footer">

        <div className="footer-main">

          <Link
            to="/"
            className="footer-brand"
          >

            <img
              src={logo}
              alt="MediFind"
            />

            <span>
              Medi<span>Find</span>
            </span>

          </Link>


          <p>
            Making medicine discovery
            easier for everyone.
          </p>


          <div className="footer-links">

            <a href="#how-it-works">
              How It Works
            </a>

            <a href="#features">
              Features
            </a>

            <Link to="/login">
              Login
            </Link>

            <Link to="/signup">
              Sign Up
            </Link>

          </div>

        </div>


        <div className="footer-bottom">

          <span>
            © 2026 MediFind. All rights reserved.
          </span>

          <span>
            Find · Compare · Reserve
          </span>

        </div>

      </footer>

    </div>
  );
}

export default Landing;