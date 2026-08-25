import { Link } from "react-router-dom";
import "./PatientNavbar.css";
import logo from "../assets/Logo.png";

function PatientNavbar() {
  return (
    <header className="dashboard-header">

      <Link to="/patient" className="dashboard-logo">

        <span className="logo-icon">
          <img src={logo} alt="MediFind Logo" />
        </span>

        <p>
          Medi<span>Find</span>
        </p>

      </Link>

      <div className="header-actions">

        <button className="notification-btn">
          <i className="fa-regular fa-bell"></i>
          <span className="notification-dot"></span>
        </button>

        <Link
          to="/patient/profile"
          className="profile-image"
        >
          <i className="fa-solid fa-circle-user u-photo"></i>
        </Link>

      </div>

    </header>
  );
}

export default PatientNavbar;