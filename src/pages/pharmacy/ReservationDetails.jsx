
import { useState } from "react";

import { useParams, useNavigate } from "react-router-dom";

import { Printer, ArrowLeft } from "lucide-react";

import { usePharmacy } from "../../context/usePharmacy";

export default function ReservationDetails() {
  // ==========================================
  // GET RESERVATION ID FROM URL
  // ==========================================

  const { id } = useParams();

  const navigate = useNavigate();


  // ==========================================
  // PHARMACY CONTEXT
  // ==========================================

  const {
    reservations,
    updateReservationStatus,
  } = usePharmacy();


  // ==========================================
  // FIND RESERVATION
  // ==========================================
  //
  // IMPORTANT:
  // Reservation IDs are saved using Date.now()
  // as a NUMBER.
  //
  // The URL parameter is a STRING.
  //
  // So we compare them using String().
  //
  // DO NOT add "#".
  //

  const reservation = reservations.find(
    (item) =>
      String(item.id) === String(id)
  );


  // ==========================================
  // CURRENT STATUS
  // ==========================================

  const [currentStatus, setCurrentStatus] =
    useState(
      reservation?.status || "Pending"
    );


  // ==========================================
  // RESERVATION NOT FOUND
  // ==========================================

  if (!reservation) {
    return (
      <div className="details-container">

        <div
          className="card"
          style={{ padding: "30px" }}
        >

          <h2>
            Reservation not found
          </h2>


          <p style={{ marginTop: "10px" }}>
            We couldn't find this reservation.
          </p>


          <button
            className="primary-btn"
            style={{ marginTop: "15px" }}
            onClick={() =>
              navigate("/pharmacy/reservations")
            }
          >
            Back to Reservations
          </button>

        </div>

      </div>
    );
  }


  // ==========================================
  // NEXT STATUS
  // ==========================================

  const handleNextStep = () => {

    let nextStatus = currentStatus;


    // ========================================
    // CONFIRMED → READY FOR PICKUP
    // ========================================

    if (currentStatus === "Confirmed") {

      nextStatus = "Ready for Pickup";

    }


    // ========================================
    // READY FOR PICKUP → COMPLETED
    // ========================================

    else if (
      currentStatus === "Ready for Pickup"
    ) {

      nextStatus = "Completed";

    }


    // ========================================
    // UPDATE LOCAL STATE
    // ========================================

    setCurrentStatus(nextStatus);


    // ========================================
    // UPDATE STORAGE
    //
    // Pharmacy + Patient
    // ========================================

    updateReservationStatus(
      reservation.id,
      nextStatus
    );

  };


  // ==========================================
  // HANDLE REJECTED
  // ==========================================

  const isRejected =
    currentStatus === "Rejected";


  // ==========================================
  // RENDER
  // ==========================================

  return (
    <div className="details-container">


      {/* ======================================
          TOP BAR
      ====================================== */}

      <div className="details-top">

        <button
          className="back-btn"
          onClick={() =>
            navigate(-1)
          }
        >

          <ArrowLeft size={16} />

          Back to Reservations

        </button>


        <button
          className="secondary-btn"
          onClick={() => window.print()}
        >

          <Printer size={15} />

          Print Receipt

        </button>

      </div>


      {/* ======================================
          DETAILS CARD
      ====================================== */}

      <div className="details-card">


        {/* ====================================
            HEADER
        ==================================== */}

        <div className="details-header">

          <div>

            <span className="details-status">
              {currentStatus}
            </span>


            <h2 className="details-id">
              Reservation #{reservation.id}
            </h2>


            <p className="details-date">
              {reservation.createdAt
                ? new Date(
                    reservation.createdAt
                  ).toLocaleString()
                : reservation.time || "N/A"}
            </p>

          </div>


          <div className="total-payment">

            <span>
              Total Payment
            </span>


            <strong>
              {reservation.totalPrice || 0} EGP
            </strong>

          </div>

        </div>


        {/* ====================================
            PATIENT INFORMATION
        ==================================== */}

        <div className="info-box">

          <span className="info-title">
            Patient Information
          </span>


          <p className="info-main">
            {reservation.patientName ||
              "Patient"}
          </p>


          <p className="info-secondary">
            {reservation.phone ||
              reservation.patientEmail ||
              "Contact information not available"}
          </p>

        </div>


        {/* ====================================
            ORDER DETAILS
        ==================================== */}

        <div className="order-section">

          <span className="section-label">
            Order Details
          </span>


          <div className="order-item">

            <strong>
              {reservation.medicine ||
                reservation.medicineName ||
                "Medicine"}
            </strong>


            <span>
              Qty: {reservation.quantity}
            </span>


            <strong>
              {reservation.totalPrice || 0} EGP
            </strong>

          </div>

        </div>


        {/* ====================================
            RECEIVING / PAYMENT
        ==================================== */}

        <div className="order-section">

          <span className="section-label">
            Reservation Information
          </span>


          <div className="order-item">

            <span>
              Receiving:
            </span>


            <strong>
              {reservation.deliveryMethod ||
                "Pickup"}
            </strong>

          </div>


          <div
            className="order-item"
            style={{ marginTop: "10px" }}
          >

            <span>
              Payment:
            </span>


            <strong>
              {reservation.paymentMethod ||
                "Cash"}
            </strong>

          </div>

        </div>


        {/* ====================================
            STATUS TIMELINE
        ==================================== */}

        <div className="order-section">

          <span className="section-label">
            Reservation Status Timeline
          </span>


          <div className="status-timeline">

            {[
              "Pending",
              "Confirmed",
              "Ready for Pickup",
              "Completed",
            ].map(
              (step) => (

                <div
                  key={step}
                  className={`status-step ${
                    step === currentStatus
                      ? "active"
                      : ""
                  }`}
                >
                  {step}
                </div>

              )
            )}


            {/* REJECTED */}

            {isRejected && (

              <div
                className="status-step active"
              >
                Rejected
              </div>

            )}

          </div>

        </div>


        {/* ====================================
            ACTION BUTTON
        ==================================== */}

        {currentStatus === "Confirmed" && (

          <button
            className="primary-btn full-btn"
            onClick={handleNextStep}
          >
            Mark as Ready for Pickup
          </button>

        )}


        {currentStatus ===
          "Ready for Pickup" && (

          <button
            className="primary-btn full-btn"
            onClick={handleNextStep}
          >
            Mark as Completed
          </button>

        )}


        {/* ====================================
            REJECTED MESSAGE
        ==================================== */}

        {isRejected && (

          <div
            className="info-box"
            style={{ marginTop: "20px" }}
          >

            <span className="info-title">
              Reservation Rejected
            </span>


            <p className="info-secondary">
              This reservation was rejected
              by the pharmacy.
            </p>

          </div>

        )}


        {/* ====================================
            PENDING MESSAGE
        ==================================== */}

        {currentStatus === "Pending" && (

          <div
            className="info-box"
            style={{ marginTop: "20px" }}
          >

            <span className="info-title">
              Waiting for Action
            </span>


            <p className="info-secondary">
              Please confirm or reject this
              reservation from the reservations
              page.
            </p>

          </div>

        )}

      </div>

    </div>
  );
}
