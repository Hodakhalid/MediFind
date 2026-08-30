import { Link, useLocation } from "react-router-dom";
import "./PatientBottomNav.css";

function PatientBottomNav() {

  const location = useLocation();

  return (
    <nav className="bottom-navigation">

      {/* HOME */}
      <Link
        to="/patient"
        className={`bottom-nav-item ${
          location.pathname === "/patient" ? "active" : ""
        }`}
      >
        <span>
          <i className="fa-solid fa-house"></i>
        </span>

        <small>Home</small>
      </Link>


      {/* SEARCH */}
      <Link
        to="/patient/find-medicine"
        className={`bottom-nav-item ${
          location.pathname.includes("find-medicine")
            ? "active"
            : ""
        }`}
      >
        <span>
          <i className="fa-solid fa-magnifying-glass"></i>
        </span>

        <small>Search</small>
      </Link>


      {/* RESERVATIONS */}
      <Link
        to="/patient/reservations"
        className={`bottom-nav-item ${
          location.pathname.includes("reservations")
            ? "active"
            : ""
        }`}
      >
        <span>
          <i className="fa-regular fa-calendar-days"></i>
        </span>

        <small>Reservations</small>
      </Link>


      {/* FAVORITES */}
      <Link
        to="/patient/favorites"
        className={`bottom-nav-item ${
          location.pathname.includes("favorites")
            ? "active"
            : ""
        }`}
      >
        <span>
          <i className="fa-regular fa-heart"></i>
        </span>

        <small>Favorites</small>
      </Link>


      {/* PROFILE */}
      <Link
        to="/patient/profile"
        className={`bottom-nav-item ${
          location.pathname.includes("profile")
            ? "active"
            : ""
        }`}
      >
        <span>
          <i className="fa-regular fa-circle-user"></i>
        </span>

        <small>Profile</small>
      </Link>

    </nav>
  );
}

export default PatientBottomNav;