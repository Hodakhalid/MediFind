import {
  useEffect,
  useState,
} from "react";

import { Link } from "react-router-dom";

import PatientNavbar from "../../components/PatientNavbar";
import PatientBottomNav from "../../components/PatientBottomNav";

import "./Reservations.css";


function Reservations() {

  const [
    activeFilter,
    setActiveFilter,
  ] = useState("All");


  const [
    savedReservations,
    setSavedReservations,
  ] = useState([]);


  // =====================================================
  // GET CURRENT PATIENT
  // =====================================================

  const getCurrentPatient = () => {

    try {

      return JSON.parse(
        localStorage.getItem(
          "currentPatient"
        )
      );

    } catch (error) {

      console.error(
        "Error reading current patient:",
        error
      );

      return null;

    }

  };


  // =====================================================
  // LOAD PATIENT RESERVATIONS
  // =====================================================

  const loadReservations = () => {

    const currentPatient =
      getCurrentPatient();


    if (!currentPatient?.email) {

      setSavedReservations([]);

      return;

    }


    const reservationsKey =
      `medifindReservations_${currentPatient.email}`;


    try {

      const reservations =
        JSON.parse(
          localStorage.getItem(
            reservationsKey
          )
        ) || [];


      setSavedReservations(
        reservations
      );

    } catch (error) {

      console.error(
        "Error loading patient reservations:",
        error
      );

      setSavedReservations([]);

    }

  };


  // =====================================================
  // INITIAL LOAD
  // =====================================================

  useEffect(() => {

    loadReservations();

  }, []);


  // =====================================================
  // LISTEN FOR RESERVATION UPDATES
  // =====================================================

  useEffect(() => {

    const handleReservationUpdate = () => {

      loadReservations();

    };


    // -----------------------------------------------
    // Storage event
    // -----------------------------------------------

    window.addEventListener(
      "storage",
      handleReservationUpdate
    );


    // -----------------------------------------------
    // Custom event
    // -----------------------------------------------

    window.addEventListener(
      "medifindReservationUpdated",
      handleReservationUpdate
    );


    return () => {

      window.removeEventListener(
        "storage",
        handleReservationUpdate
      );


      window.removeEventListener(
        "medifindReservationUpdated",
        handleReservationUpdate
      );

    };

  }, []);


  // =====================================================
  // REFRESH WHEN PAGE BECOMES VISIBLE
  // =====================================================

  useEffect(() => {

    const handleVisibility =
      () => {

        if (
          document.visibilityState ===
          "visible"
        ) {

          loadReservations();

        }

      };


    document.addEventListener(
      "visibilitychange",
      handleVisibility
    );


    return () => {

      document.removeEventListener(
        "visibilitychange",
        handleVisibility
      );

    };

  }, []);


  // =====================================================
  // FILTER
  // =====================================================

  const filteredReservations =
    activeFilter === "All"

      ? savedReservations

      : savedReservations.filter(
          (reservation) =>
            reservation.status ===
            activeFilter
        );


  // =====================================================
  // PAGE
  // =====================================================

  return (

    <div className="reservations-page">


      {/* =========================================
          NAVBAR
      ========================================= */}

      <PatientNavbar />


      {/* =========================================
          MAIN
      ========================================= */}

      <main className="reservations-main">


        {/* =========================================
            HEADER
        ========================================= */}

        <section className="reservations-header">

          <h1>
            My Reservations
          </h1>

          <p>
            Keep track of your medicine reservations
          </p>

        </section>


        {/* =========================================
            FILTERS
        ========================================= */}

        <div className="reservation-filters">

          {[
            "All",
            "Confirmed",
            "Pending",
            "Ready for Pickup",
            "Completed",
            "Rejected",
          ].map(
            (filter) => (

              <button

                key={filter}

                className={
                  `filter-btn ${
                    activeFilter === filter
                      ? "active"
                      : ""
                  }`
                }

                onClick={() =>
                  setActiveFilter(
                    filter
                  )
                }

              >

                {filter}

              </button>

            )
          )}

        </div>


        {/* =========================================
            RESERVATIONS
        ========================================= */}

        <section className="reservations-list">

          {filteredReservations.length > 0 ? (

            filteredReservations.map(
              (reservation) => (

                <Link

                  key={reservation.id}

                  to={
                    `/patient/reservations/${reservation.id}`
                  }

                  className="reservation-card"

                >

                  {/* =================================
                      MEDICINE ICON
                  ================================= */}

                  <div className="reservation-medicine-icon">

                    💊

                  </div>


                  {/* =================================
                      DETAILS
                  ================================= */}

                  <div className="reservation-details">


                    <div className="reservation-title-row">

                      <h2>

                        {reservation.medicine ||
                          reservation.medicineName}

                      </h2>


                      <span

                        className={
                          `reservation-status ${
                            reservation.status
                              ?.toLowerCase()
                              .replace(
                                /\s+/g,
                                "-"
                              )
                          }`
                        }

                      >

                        {reservation.status}

                      </span>

                    </div>


                    {/* =================================
                        PHARMACY
                    ================================= */}

                    <p className="pharmacy-name">

                      <i className="fa-solid fa-location-dot"></i>

                      {reservation.pharmacy}

                    </p>


                    {/* =================================
                        INFO
                    ================================= */}

                    <div className="reservation-info-row">

                      <span>

                        <i className="fa-solid fa-box"></i>

                        Quantity:
                        {" "}
                        {reservation.quantity}

                      </span>


                      <span>

                        <i className="fa-regular fa-clock"></i>

                        {reservation.info}

                      </span>

                    </div>


                  </div>


                  {/* =================================
                      ARROW
                  ================================= */}

                  <span className="reservation-card-arrow">

                    ›

                  </span>


                </Link>

              )

            )

          ) : (

            /* =====================================
               EMPTY
            ===================================== */

            <div className="no-reservations">

              <div className="no-reservations-icon">

                📋

              </div>


              <h2>

                No{" "}
                {activeFilter.toLowerCase()}
                {" "}
                reservations

              </h2>


              <p>

                You don't have any reservations
                with this status yet.

              </p>

            </div>

          )}

        </section>


        {/* =========================================
            TIP
        ========================================= */}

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


      {/* =========================================
          BOTTOM NAV
      ========================================= */}

      <PatientBottomNav />


    </div>

  );

}


export default Reservations;
