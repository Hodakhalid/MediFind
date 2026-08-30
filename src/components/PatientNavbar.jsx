import { Link } from "react-router-dom";
import "./PatientNavbar.css";
import logo from "../assets/Logo.png";

function PatientNavbar() {
  return (
    <header className="patient-navbar">

      {/* =========================
          LOGO
      ========================= */}
      <Link to="/patient" className="patient-navbar-logo">

        <span className="patient-logo-icon">
          <img src={logo} alt="MediFind Logo" />
        </span>

        <p>
          Medi<span>Find</span>
        </p>

      </Link>


      {/* =========================
          HEADER ACTIONS
      ========================= */}
      <div className="patient-navbar-actions">

        {/* Notification */}
        <button
          type="button"
          className="patient-notification-btn"
          aria-label="Notifications"
        >
          <i className="fa-regular fa-bell"></i>

          <span className="patient-notification-dot"></span>
        </button>


        {/* Profile */}
        <Link
          to="/patient/profile"
          className="patient-profile-image"
          aria-label="Profile"
        >
          <i className="fa-solid fa-circle-user"></i>
        </Link>

      </div>

    </header>
  );
}

export default PatientNavbar;
