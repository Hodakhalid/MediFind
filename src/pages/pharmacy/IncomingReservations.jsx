import { useState } from "react";

import {
  Clock,
  Check,
  X,
  Eye,
} from "lucide-react";

import {
  Link,
  useNavigate,
} from "react-router-dom";

import { usePharmacy } from "../../context/usePharmacy";


export default function IncomingReservations() {

  const {
    reservations,
    updateReservationStatus,
  } = usePharmacy();


  const navigate = useNavigate();


  const [activeStatus, setActiveStatus] =
    useState("Pending");


  const statuses = [

    {
      key: "Pending",
      label: "Pending",
    },

    {
      key: "Confirmed",
      label: "Confirmed",
    },

    {
      key: "Ready for Pickup",
      label: "Ready for Pickup",
    },

    {
      key: "Completed",
      label: "Completed",
    },

    {
      key: "Rejected",
      label: "Rejected",
    },

  ];


  // =====================================================
  // GET COUNT
  // =====================================================

  const getCount = (status) => {

    return reservations.filter(
      (item) =>
        item.status === status
    ).length;

  };


  // =====================================================
  // FILTER
  // =====================================================

  const filteredReservations =
    reservations.filter(
      (item) =>
        item.status === activeStatus
    );


  // =====================================================
  // ACCEPT
  // =====================================================

  const handleAccept = (id) => {

    const updated =
      updateReservationStatus(
        id,
        "Confirmed"
      );


    if (!updated) {

      alert(
        "Something went wrong while confirming the reservation."
      );

      return;

    }


    navigate(
      `/pharmacy/reservations/${String(id)}`
    );

  };


  // =====================================================
  // REJECT
  // =====================================================

  const handleReject = (id) => {

    const confirmed =
      window.confirm(
        "Are you sure you want to reject this reservation?"
      );


    if (!confirmed) {
      return;
    }


    const updated =
      updateReservationStatus(
        id,
        "Rejected"
      );


    if (!updated) {

      alert(
        "Something went wrong while rejecting the reservation."
      );

      return;

    }


    // Reservation is now:
    //
    // Pharmacy:
    // Rejected
    //
    // Patient:
    // Rejected
    //
    // It will no longer appear
    // under Pending for the patient.

  };


  return (

    <div>

      {/* =========================================
          PAGE HEADER
      ========================================= */}

      <div className="page-header">

        <div>

          <h1>
            Incoming Reservations
          </h1>

          <p>
            Review and manage incoming orders from patients
          </p>

        </div>

      </div>


      {/* =========================================
          STATUS TABS
      ========================================= */}

      <div className="reservation-tabs">

        {statuses.map(
          (status) => (

            <button

              key={status.key}

              className={
                activeStatus === status.key
                  ? "reservation-tab active"
                  : "reservation-tab"
              }

              onClick={() =>
                setActiveStatus(
                  status.key
                )
              }

            >

              <span>
                {status.label}
              </span>

              <span className="reservation-count">

                {getCount(
                  status.key
                )}

              </span>

            </button>

          )
        )}

      </div>


      {/* =========================================
          RESERVATIONS TABLE
      ========================================= */}

      <div className="reservation-table-wrapper">

        <table className="reservation-table">

          <thead>

            <tr>

              <th>
                Reservation
              </th>

              <th>
                Patient
              </th>

              <th>
                Medicine
              </th>

              <th>
                Quantity
              </th>

              <th>
                Total Price
              </th>

              <th>
                Date & Time
              </th>

              <th>
                Status
              </th>

              <th>
                Actions
              </th>

            </tr>

          </thead>


          <tbody>

            {filteredReservations.length > 0 ? (

              filteredReservations.map(
                (item) => (

                  <tr key={item.id}>

                    {/* Reservation ID */}

                    <td>

                      <span className="reservation-number">

                        {item.id}

                      </span>

                    </td>


                    {/* Patient */}

                    <td>

                      <div className="patient-table-info">

                        <strong>
                          {item.patientName}
                        </strong>

                        <span>
                          {item.phone}
                        </span>

                      </div>

                    </td>


                    {/* Medicine */}

                    <td>

                      <span className="medicine-table-name">

                        {item.medicineName ||
                          item.medicine}

                      </span>

                    </td>


                    {/* Quantity */}

                    <td>
                      {item.quantity}
                    </td>


                    {/* Price */}

                    <td>

                      <strong className="table-price">

                        {item.totalPrice} EGP

                      </strong>

                    </td>


                    {/* Date */}

                    <td>

                      <div className="reservation-date">

                        {item.createdAt

                          ? new Date(
                              item.createdAt
                            ).toLocaleString()

                          : "Date not available"}

                      </div>


                      {item.status === "Pending" &&
                        item.timeLeft && (

                          <div className="table-time-left">

                            <Clock size={13} />

                            {item.timeLeft}

                          </div>

                        )}

                    </td>


                    {/* Status */}

                    <td>

                      <span

                        className={

                          item.status === "Pending"

                            ? "status-warning"

                            : item.status === "Confirmed"

                            ? "status-success"

                            : item.status === "Ready for Pickup"

                            ? "status-info"

                            : item.status === "Completed"

                            ? "status-completed"

                            : "status-danger"

                        }

                      >

                        {item.status}

                      </span>

                    </td>


                    {/* Actions */}

                    <td>

                      <div className="reservation-table-actions">

                        {/* =================================
                            PENDING
                        ================================= */}

                        {item.status === "Pending" && (

                          <>

                            <button

                              className="table-reject-btn"

                              onClick={() =>
                                handleReject(
                                  item.id
                                )
                              }

                            >

                              <X size={15} />

                              Reject

                            </button>


                            <button

                              className="table-accept-btn"

                              onClick={() =>
                                handleAccept(
                                  item.id
                                )
                              }

                            >

                              <Check size={15} />

                              Accept

                            </button>

                          </>

                        )}


                        {/* =================================
                            OTHER STATUSES
                        ================================= */}

                        {item.status !== "Pending" && (

                          <Link

                            to={
                              `/pharmacy/reservations/${String(
                                item.id
                              )}`
                            }

                            className="table-view-btn"

                          >

                            <Eye size={15} />

                            View

                          </Link>

                        )}

                      </div>

                    </td>

                  </tr>

                )

              )

            ) : (

              <tr>

                <td
                  colSpan="8"
                  className="empty-reservations"
                >

                  No reservations in this section

                </td>

              </tr>

            )}

          </tbody>

        </table>

      </div>

    </div>

  );

}
