import { Link, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

import PatientNavbar from "../../components/PatientNavbar";
import PatientBottomNav from "../../components/PatientBottomNav";

import "./PatientHome.css";


function PatientHome() {

  const navigate = useNavigate();


  // ==============================
  // CURRENT PATIENT
  // ==============================

  const [currentPatient] = useState(() => {

    return (
      JSON.parse(
        localStorage.getItem("currentPatient")
      ) || null
    );

  });


  // ==============================
  // SEARCH
  // ==============================

  const [searchTerm, setSearchTerm] = useState("");


  // ==============================
  // RECENT SEARCHES
  // ==============================

  const [recentSearches, setRecentSearches] = useState(() => {

    return (
      JSON.parse(
        localStorage.getItem("medifindRecentSearches")
      ) || []
    );

  });


  // ==============================
  // ACTIVE RESERVATIONS
  // ==============================

  const [reservations] = useState(() => {

    if (!currentPatient) {
      return [];
    }

    return (
      JSON.parse(
        localStorage.getItem(
          `medifindReservations_${currentPatient.email}`
        )
      ) || []
    );

  });


  // ==============================
  // GET ACTIVE RESERVATIONS
  // ==============================

  const activeReservations =
    reservations.filter(
      (reservation) =>
        reservation.status !== "Completed"
    );


  // ==============================
  // GET FIRST ACTIVE RESERVATION
  // ==============================

  const activeReservation =
    activeReservations.length > 0
      ? activeReservations[0]
      : null;


  // ==============================
  // SAVE RECENT SEARCHES
  // ==============================

  useEffect(() => {

    localStorage.setItem(
      "medifindRecentSearches",
      JSON.stringify(recentSearches)
    );

  }, [recentSearches]);


  // ==============================
  // HANDLE SEARCH
  // ==============================

  const handleSearch = () => {

    const search = searchTerm.trim();


    if (!search) {

      navigate("/patient/find-medicine");

      return;
    }


    const updatedSearches = [

      search,

      ...recentSearches.filter(
        (item) =>
          item.toLowerCase() !==
          search.toLowerCase()
      )

    ].slice(0, 5);


    setRecentSearches(updatedSearches);


    navigate(
      `/patient/find-medicine?search=${encodeURIComponent(search)}`
    );

  };


  // ==============================
  // CLICK RECENT SEARCH
  // ==============================

  const handleRecentSearch = (medicine) => {

    navigate(
      `/patient/find-medicine?search=${encodeURIComponent(medicine)}`
    );

  };


  // ==============================
  // CLEAR RECENT SEARCHES
  // ==============================

  const clearRecentSearches = () => {

    setRecentSearches([]);

    localStorage.removeItem(
      "medifindRecentSearches"
    );

  };


  // ==============================
  // USER NAME
  // ==============================

  const userName =
    currentPatient?.fullName ||
    "Patient";


  return (

    <div className="patient-dashboard">


      {/* ================= NAVBAR ================= */}

      <PatientNavbar />


      {/* ================= MAIN ================= */}

      <main className="dashboard-main">


        {/* ================= GREETING ================= */}

        <section className="greeting-section">

          <h1>

            Hello, {userName}! <span>👋</span>

          </h1>


          <p>

            What medicine are you
            <br />
            looking for today?

          </p>

        </section>


        {/* ================= SEARCH ================= */}

        <section className="dashboard-search">

          <span className="search-icon">
            ⌕
          </span>


          <input
            type="text"
            placeholder="Search for a medicine..."
            value={searchTerm}
            onChange={(e) =>
              setSearchTerm(e.target.value)
            }
            onKeyDown={(e) => {

              if (e.key === "Enter") {
                handleSearch();
              }

            }}
          />


          <button
            className="search-button"
            onClick={handleSearch}
          >
            ⌕
          </button>

        </section>


        {/* ================= QUICK ACTIONS ================= */}

        <section className="quick-actions">


          {/* Find Medicine */}

          <Link
            to="/patient/find-medicine"
            className="action-card action-search"
          >

            <div className="action-icon">

              <i className="fa-solid fa-magnifying-glass"></i>

            </div>

            <span className="action-text">
              Find Medicine
            </span>

          </Link>


          {/* Reservations */}

          <Link
            to="/patient/reservations"
            className="action-card action-reservations"
          >

            <div className="action-icon">

              <i className="fa-regular fa-calendar-days"></i>

            </div>

            <span>
              My Reservations
            </span>

          </Link>


          {/* Favorites */}

          <Link
            to="/patient/favorites"
            className="action-card action-favorites"
          >

            <div className="action-icon">

              <i className="fa-regular fa-heart"></i>

            </div>

            <span>
              Favorites
            </span>

          </Link>


          {/* Nearby Pharmacies */}

          <Link
            to="/patient/pharmacies"
            className="action-card action-nearby"
          >

            <div className="action-icon">

              <i className="fa-solid fa-location-dot"></i>

            </div>

            <span>
              Nearby Pharmacies
            </span>

          </Link>

        </section>


        {/* ================= ACTIVE RESERVATION ================= */}

        <section className="reservation-section">


          <div className="section-header">

            <h2>
              Your Active Reservations
            </h2>


            <Link to="/patient/reservations">

              <p>
                View all
              </p>

            </Link>

          </div>


          {/* ================= HAS ACTIVE RESERVATION ================= */}

          {activeReservation ? (

            <Link
              to={`/patient/reservations/${activeReservation.id}`}
              className="active-reservation"
            >

              <div className="medicine-thumbnail">
                💊
              </div>


              <div className="reservation-info">

                <h3>
                  {activeReservation.medicine} × {activeReservation.quantity}
                </h3>


                <p>
                  {activeReservation.pharmacy}
                </p>


                <span className="confirmed-badge">
                  {activeReservation.status}
                </span>


                <small>
                  {activeReservation.info}
                </small>

              </div>


              <span className="reservation-arrow">
                ›
              </span>

            </Link>

          ) : (

            /* ================= NO ACTIVE RESERVATION ================= */

            <div className="no-active-reservation">

              <div className="medicine-thumbnail">
                📋
              </div>


              <div className="reservation-info">

                <h3>
                  No Active Reservations
                </h3>


                <p>
                  You don't have any active reservations yet.
                </p>


                <Link
                  to="/patient/find-medicine"
                  className="find-medicine-link"
                >
                  Find a Medicine
                </Link>

              </div>

            </div>

          )}

        </section>


        {/* ================= RECENT SEARCHES ================= */}

        <section className="recent-section">


          <div className="section-header">

            <h2>
              Recent Searches
            </h2>


            {recentSearches.length > 0 && (

              <button
                onClick={clearRecentSearches}
              >
                Clear all
              </button>

            )}

          </div>


          <div className="recent-searches">


            {recentSearches.length > 0 ? (

              recentSearches.map(
                (medicine, index) => (

                  <button
                    key={index}
                    className="recent-search"
                    onClick={() =>
                      handleRecentSearch(medicine)
                    }
                  >

                    <span className="recent-icon">
                      ◷
                    </span>

                    {medicine}

                  </button>

                )
              )

            ) : (

              <p className="no-recent-searches">
                No recent searches yet.
              </p>

            )}


          </div>

        </section>


      </main>


      {/* ================= BOTTOM NAV ================= */}

      <PatientBottomNav />

    </div>

  );

}


export default PatientHome;