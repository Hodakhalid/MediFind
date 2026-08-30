import {
  useState,
} from "react";

import {
  useParams,
  useNavigate,
} from "react-router-dom";

import {
  Printer,
  ArrowLeft,
} from "lucide-react";

import { usePharmacy } from "../../context/usePharmacy";

export default function ReservationDetails() {
  const { id } = useParams();

  const navigate = useNavigate();

  const {
    reservations,
    updateReservationStatus,
  } = usePharmacy();

  const reservation = reservations.find(
    (item) => item.id === `#${id}`
  );

  const [currentStatus, setCurrentStatus] =
    useState(
      reservation?.status || "Pending"
    );

  if (!reservation) {
    return (
      <div className="details-container">
        <div className="card" style={{ padding: "30px" }}>
          <h2>Reservation not found</h2>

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

  const handleNextStep = () => {
    let nextStatus = currentStatus;

    if (currentStatus === "Confirmed") {
      nextStatus = "Ready for Pickup";
    } else if (
      currentStatus === "Ready for Pickup"
    ) {
      nextStatus = "Completed";
    }

    setCurrentStatus(nextStatus);

    updateReservationStatus(
      reservation.id,
      nextStatus
    );
  };

  return (
    <div className="details-container">

      <div className="details-top">

        <button
          className="back-btn"
          onClick={() => navigate(-1)}
        >
          <ArrowLeft size={16} />
          Back to Reservations
        </button>

        <button className="secondary-btn">
          <Printer size={15} />
          Print Receipt
        </button>

      </div>

      <div className="details-card">

        <div className="details-header">

          <div>
            <span className="details-status">
              {currentStatus}
            </span>

            <h2 className="details-id">
              {reservation.id}
            </h2>

            <p className="details-date">
              {reservation.time}
            </p>
          </div>

          <div className="total-payment">
            <span>Total Payment</span>

            <strong>
              {reservation.totalPrice} EGP
            </strong>
          </div>

        </div>

        <div className="info-box">

          <span className="info-title">
            Patient Information
          </span>

          <p className="info-main">
            {reservation.patientName}
          </p>

          <p className="info-secondary">
            {reservation.phone}
          </p>

        </div>

        <div className="order-section">

          <span className="section-label">
            Order Details
          </span>

          <div className="order-item">

            <strong>
              {reservation.medicineName}
            </strong>

            <span>
              Qty: {reservation.quantity}
            </span>

            <strong>
              {reservation.totalPrice} EGP
            </strong>

          </div>

        </div>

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
            ].map((step) => (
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
            ))}

          </div>

        </div>

        {currentStatus !== "Completed" &&
          currentStatus !== "Pending" && (
            <button
              className="primary-btn full-btn"
              onClick={handleNextStep}
            >
              Mark as{" "}
              {currentStatus === "Confirmed"
                ? "Ready for Pickup"
                : "Completed"}
            </button>
          )}

      </div>

    </div>
  );
}