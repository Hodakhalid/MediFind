import { Link, useNavigate, useParams } from "react-router-dom";
import { useState } from "react";

import PatientNavbar from "../../components/PatientNavbar";
import PatientBottomNav from "../../components/PatientBottomNav";

import "./ReservationView.css";


function ReservationView() {

  const { id } = useParams();
  const navigate = useNavigate();

  const [cancelled, setCancelled] = useState(false);


  // ==========================================
  // GET CURRENT PATIENT
  // ==========================================

  const currentPatient =
    JSON.parse(
      localStorage.getItem("currentPatient")
    );


  // ==========================================
  // GET CURRENT PATIENT RESERVATIONS
  // ==========================================

  const savedReservations =
    currentPatient
      ? JSON.parse(
          localStorage.getItem(
            `medifindReservations_${currentPatient.email}`
          )
        ) || []
      : [];


  // ==========================================
  // FIND SELECTED RESERVATION
  // ==========================================

  const reservation =
    savedReservations.find(
      (item) =>
        String(item.id) === String(id)
    );


  // ==========================================
  // RESERVATION NOT FOUND
  // ==========================================

  if (!reservation) {

    return (

      <div className="reservation-view-page">

        {/* ================= NAVBAR ================= */}

        <PatientNavbar />


        {/* ================= MAIN ================= */}

        <main className="reservation-view-main">

          <div className="reservation-view-not-found">

            <div className="not-found-icon">
              📋
            </div>


            <h2>
              Reservation Not Found
            </h2>


            <p>
              We couldn't find this reservation.
            </p>


            <Link
              to="/patient/reservations"
              className="back-reservations-button"
            >
              Back to Reservations
            </Link>

          </div>

        </main>


        {/* ================= BOTTOM NAV ================= */}

        <PatientBottomNav />

      </div>

    );

  }


  // ==========================================
  // CANCEL RESERVATION
  // ==========================================

  const handleCancelReservation = () => {

    // ========================================
    // UPDATE PATIENT RESERVATIONS
    // ========================================

    const updatedPatientReservations =
      savedReservations.filter(
        (item) =>
          String(item.id) !== String(id)
      );


    if (currentPatient) {

      localStorage.setItem(
        `medifindReservations_${currentPatient.email}`,
        JSON.stringify(updatedPatientReservations)
      );

    }


    // ========================================
    // REMOVE RESERVATION FROM PHARMACY
    // ========================================

    if (reservation.pharmacyId) {

      const pharmacyKey =
        `medifindReservations_${reservation.pharmacyId}`;


      try {

        const pharmacyReservations =
          JSON.parse(
            localStorage.getItem(pharmacyKey)
          ) || [];


        const updatedPharmacyReservations =
          pharmacyReservations.filter(
            (item) =>
              String(item.id) !== String(id)
          );


        localStorage.setItem(
          pharmacyKey,
          JSON.stringify(updatedPharmacyReservations)
        );


      } catch (error) {

        console.error(
          "Error removing reservation from pharmacy:",
          error
        );

      }

    }


    // ========================================
    // SHOW CANCELLED MESSAGE
    // ========================================

    setCancelled(true);

  };


  // ==========================================
  // CANCELLED MESSAGE
  // ==========================================

  if (cancelled) {

    return (

      <div className="reservation-view-page">

        {/* ================= NAVBAR ================= */}

        <PatientNavbar />


        {/* ================= MAIN ================= */}

        <main className="reservation-view-main">

          <div className="cancelled-card">

            <div className="cancelled-icon">
              ✓
            </div>


            <h2>
              Reservation Cancelled
            </h2>


            <p>
              Your reservation has been cancelled successfully.
            </p>


            <button
              onClick={() =>
                navigate("/patient/reservations")
              }
              className="back-reservations-button"
            >
              Back to Reservations
            </button>

          </div>

        </main>


        {/* ================= BOTTOM NAV ================= */}

        <PatientBottomNav />

      </div>

    );

  }


  // ==========================================
  // MAIN PAGE
  // ==========================================

  return (

    <div className="reservation-view-page">


      {/* ================= NAVBAR ================= */}

      <PatientNavbar />


      {/* ================= MAIN ================= */}

      <main className="reservation-view-main">


        {/* ==================================
            BACK
        ================================== */}

        <Link
          to="/patient/reservations"
          className="reservation-view-back"
        >
          ← Back to Reservations
        </Link>


        {/* ==================================
            HEADER
        ================================== */}

        <section className="reservation-view-header">

          <p>
            RESERVATION DETAILS
          </p>


          <h1>
            Your Reservation
          </h1>


          <span>
            Reservation #{reservation.id}
          </span>

        </section>


        {/* ==================================
            STATUS
        ================================== */}

        <section className="reservation-status-card">

          <div className="status-icon">

            {reservation.status === "Completed"
              ? "✓"
              : reservation.status === "Pending"
              ? "⏳"
              : "✓"}

          </div>


          <div>

            <span className="status-label">
              STATUS
            </span>


            <h2>
              {reservation.status}
            </h2>


            <p>
              {reservation.info}
            </p>

          </div>

        </section>


        {/* ==================================
            MEDICINE DETAILS
        ================================== */}

        <section className="reservation-view-card">

          <div className="view-card-title">

            <h2>
              Medicine Details
            </h2>

          </div>


          <div className="medicine-view-row">

            <div className="medicine-view-icon">
              💊
            </div>


            <div className="medicine-view-info">

              <h3>
                {reservation.medicine}
              </h3>


              <p>
                {reservation.quantity} unit(s)
              </p>

            </div>

          </div>

        </section>


        {/* ==================================
            PHARMACY
        ================================== */}

        <section className="reservation-view-card">

          <h2 className="view-card-heading">
            Pharmacy
          </h2>


          <div className="pharmacy-view-content">

            <div className="pharmacy-view-icon">
              🏥
            </div>


            <div>

              <h3>
                {reservation.pharmacy}
              </h3>


              <p>
                📍 {reservation.location}
              </p>


              {reservation.address && (

                <small>
                  {reservation.address}
                </small>

              )}

            </div>

          </div>

        </section>


        {/* ==================================
            ORDER SUMMARY
        ================================== */}

        <section className="reservation-view-card">

          <h2 className="view-card-heading">
            Order Summary
          </h2>


          <div className="summary-row">

            <span>
              Unit Price
            </span>


            <strong>
              {reservation.unitPrice} EGP
            </strong>

          </div>


          <div className="summary-row">

            <span>
              Quantity
            </span>


            <strong>
              × {reservation.quantity}
            </strong>

          </div>


          <div className="summary-divider"></div>


          <div className="summary-total">

            <span>
              Total
            </span>


            <strong>
              {reservation.totalPrice} EGP
            </strong>

          </div>

        </section>


        {/* ==================================
            RESERVATION METHODS
        ================================== */}

        <section className="reservation-view-card">

          <h2 className="view-card-heading">
            Reservation Method
          </h2>


          {/* ================= RECEIVING METHOD ================= */}

          <div className="method-row">

            <div className="method-icon">

              {reservation.deliveryMethod === "Pickup"
                ? "🏪"
                : "🚚"}

            </div>


            <div>

              <span>
                Receiving Method
              </span>


              <strong>
                {reservation.deliveryMethod}
              </strong>

            </div>

          </div>


          {/* ================= PAYMENT METHOD ================= */}

          <div className="method-row">

            <div className="method-icon">

              {reservation.paymentMethod === "Cash"
                ? "💵"
                : "💳"}

            </div>


            <div>

              <span>
                Payment Method
              </span>


              <strong>
                {reservation.paymentMethod}
              </strong>

            </div>

          </div>

        </section>


        {/* ==================================
            CANCEL RESERVATION
        ================================== */}

        {reservation.status !== "Completed" &&
         reservation.status !== "Rejected" && (

          <button
            className="cancel-reservation-button"
            onClick={handleCancelReservation}
          >
            Cancel Reservation
          </button>

        )}


        {/* ==================================
            NOTE
        ================================== */}

        <p className="reservation-view-note">
          Keep this reservation handy when visiting the pharmacy.
        </p>


      </main>


      {/* ================= BOTTOM NAV ================= */}

      <PatientBottomNav />

    </div>

  );

}


export default ReservationView;
