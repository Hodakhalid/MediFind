import { useState } from "react";
import { Link } from "react-router-dom";

import PatientNavbar from "../../components/PatientNavbar";
import PatientBottomNav from "../../components/PatientBottomNav";

import "./Reservations.css";


function Reservations() {

  const [activeFilter, setActiveFilter] = useState("All");


  // ==============================
  // GET CURRENT PATIENT
  // ==============================

  const currentPatient = JSON.parse(
    localStorage.getItem("currentPatient")
  );


  // ==============================
  // RESERVATIONS STORAGE KEY
  // ==============================

  const reservationsKey = currentPatient
    ? `medifindReservations_${currentPatient.email}`
    : null;


  // ==============================
  // GET SAVED RESERVATIONS
  // ==============================

  const savedReservations = reservationsKey
    ? JSON.parse(
        localStorage.getItem(reservationsKey)
      ) || []
    : [];


  // ==============================
  // FILTER RESERVATIONS
  // ==============================

  const filteredReservations =
    activeFilter === "All"
      ? savedReservations
      : savedReservations.filter(
          (reservation) =>
            reservation.status === activeFilter
        );


  return (

    <div className="reservations-page">


      {/* ================= NAVBAR ================= */}

      <PatientNavbar />


      {/* ================= MAIN ================= */}

      <main className="reservations-main">


        {/* ================= HEADER ================= */}

        <section className="reservations-header">

          <h1>
            My Reservations
          </h1>

          <p>
            Keep track of your medicine reservations
          </p>

        </section>


        {/* ================= FILTERS ================= */}

        <div className="reservation-filters">

          {[
            "All",
            "Confirmed",
            "Pending",
            "Completed"
          ].map((filter) => (

            <button
              key={filter}
              className={`filter-btn ${
                activeFilter === filter
                  ? "active"
                  : ""
              }`}
              onClick={() =>
                setActiveFilter(filter)
              }
            >
              {filter}
            </button>

          ))}

        </div>


        {/* ================= RESERVATIONS ================= */}

        <section className="reservations-list">

          {filteredReservations.length > 0 ? (

            filteredReservations.map(
              (reservation) => (

                <Link
                  key={reservation.id}
                  to={`/patient/reservations/${reservation.id}`}
                  className="reservation-card"
                >


                  {/* ================= MEDICINE ICON ================= */}

                  <div className="reservation-medicine-icon">
                    💊
                  </div>


                  {/* ================= DETAILS ================= */}

                  <div className="reservation-details">

                    <div className="reservation-title-row">

                      <h2>
                        {reservation.medicine}
                      </h2>

                      <span
                        className={`reservation-status ${
                          reservation.status.toLowerCase()
                        }`}
                      >
                        {reservation.status}
                      </span>

                    </div>


                    {/* PHARMACY */}

                    <p className="pharmacy-name">

                      <i className="fa-solid fa-location-dot"></i>

                      {reservation.pharmacy}

                    </p>


                    {/* INFO */}

                    <div className="reservation-info-row">

                      <span>

                        <i className="fa-solid fa-box"></i>

                        Quantity: {reservation.quantity}

                      </span>


                      <span>

                        <i className="fa-regular fa-clock"></i>

                        {reservation.info}

                      </span>

                    </div>

                  </div>


                  {/* ================= ARROW ================= */}

                  <span className="reservation-card-arrow">
                    ›
                  </span>

                </Link>

              )

            )

          ) : (

            /* ================= EMPTY ================= */

            <div className="no-reservations">

              <div className="no-reservations-icon">
                📋
              </div>

              <h2>
                No {activeFilter.toLowerCase()} reservations
              </h2>

              <p>
                You don't have any reservations
                with this status yet.
              </p>

            </div>

          )}

        </section>


        {/* ================= TIP ================= */}

        <section className="reservation-tip">

          <div className="tip-icon">
            💡
          </div>

          <div>

            <h3>
              Keep your reservations handy
            </h3>

            <p>
              You can view your reservation details
              and pickup information anytime.
            </p>

          </div>

        </section>


      </main>


      {/* ================= BOTTOM NAV ================= */}

      <PatientBottomNav />

    </div>
  );
}


export default Reservations;