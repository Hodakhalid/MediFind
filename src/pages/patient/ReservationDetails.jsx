import {
  Link,
  useParams,
  useSearchParams
} from "react-router-dom";

import { useState } from "react";

import PatientNavbar from "../../components/PatientNavbar";
import PatientBottomNav from "../../components/PatientBottomNav";

import pharmacies from "../../data/pharmacies.json";

import "./ReservationDetails.css";


function ReservationDetails() {

  // ==============================
  // GET PHARMACY ID
  // ==============================

  const { id } = useParams();

  const [searchParams] = useSearchParams();

  const medicineName = searchParams.get("medicine");


  // ==============================
  // FIND PHARMACY
  // ==============================

  const pharmacy = pharmacies.find(
    (item) => item.id === Number(id)
  );


  // ==============================
  // FIND SELECTED MEDICINE
  // ==============================

  const selectedMedicine = pharmacy?.medicines.find(
    (medicine) => medicine.name === medicineName
  );


  // ==============================
  // QUANTITY
  // ==============================

  const [quantity, setQuantity] = useState(1);


  // ==============================
  // DELIVERY METHOD
  // ==============================

  const [deliveryMethod, setDeliveryMethod] =
    useState("Pickup");


  // ==============================
  // PAYMENT METHOD
  // ==============================

  const [paymentMethod, setPaymentMethod] =
    useState("Cash");


  // ==============================
  // TOTAL PRICE
  // ==============================

  const totalPrice =
    (selectedMedicine?.price || 0) * quantity;


  // ==============================
  // INCREASE QUANTITY
  // ==============================

  const increaseQuantity = () => {

    if (
      selectedMedicine &&
      quantity < selectedMedicine.quantity
    ) {

      setQuantity(quantity + 1);

    }

  };


  // ==============================
  // DECREASE QUANTITY
  // ==============================

  const decreaseQuantity = () => {

    if (quantity > 1) {

      setQuantity(quantity - 1);

    }

  };


  // ==============================
  // CONFIRM RESERVATION
  // ==============================

  const handleConfirmReservation = () => {

    // ==============================
    // CHECK PHARMACY & MEDICINE
    // ==============================

    if (!pharmacy || !selectedMedicine) {
      return;
    }


    // ==============================
    // GET CURRENT PATIENT
    // ==============================

    const currentPatient = JSON.parse(
      localStorage.getItem("currentPatient")
    );


    // ==============================
    // CHECK LOGIN
    // ==============================

    if (!currentPatient) {

      alert("Please login first.");

      return;

    }


    // ==============================
    // GET PATIENT RESERVATIONS
    // ==============================

    const reservationsKey =
      `medifindReservations_${currentPatient.email}`;


    const existingReservations =
      JSON.parse(
        localStorage.getItem(reservationsKey)
      ) || [];


    // ==============================
    // CREATE NEW RESERVATION
    // ==============================

    const newReservation = {

      id: Date.now(),

      pharmacyId: pharmacy.id,

      medicine: selectedMedicine.name,

      pharmacy: pharmacy.pharmacyName,

      location: pharmacy.location,

      address: pharmacy.address,

      quantity: quantity,

      unitPrice: selectedMedicine.price,

      totalPrice: totalPrice,

      deliveryMethod: deliveryMethod,

      paymentMethod: paymentMethod,

      status: "Confirmed",

      info:
        deliveryMethod === "Pickup"
          ? "Ready for pickup"
          : "Preparing for delivery",

    };


    // ==============================
    // ADD NEW RESERVATION
    // ==============================

    const updatedReservations = [

      newReservation,

      ...existingReservations,

    ];


    // ==============================
    // SAVE FOR CURRENT PATIENT
    // ==============================

    localStorage.setItem(
      reservationsKey,
      JSON.stringify(updatedReservations)
    );


    // ==============================
    // GO TO RESERVATIONS
    // ==============================

    window.location.href =
      "/patient/reservations";

  };


  // ==============================
  // NOT FOUND
  // ==============================

  if (!pharmacy || !selectedMedicine) {

    return (

      <div className="reservation-page">

        <PatientNavbar />


        <main className="reservation-main">

          <div className="reservation-not-found">

            <span>
              📋
            </span>


            <h2>
              Reservation Not Found
            </h2>


            <p>
              We couldn't find the pharmacy
              or medicine you selected.
            </p>


            <Link
              to="/patient/find-medicine"
              className="back-to-medicine"
            >
              Back to Find Medicine
            </Link>

          </div>

        </main>


        <PatientBottomNav />

      </div>

    );

  }


  // ==============================
  // PAGE
  // ==============================

  return (

    <div className="reservation-page">


      {/* ================= NAVBAR ================= */}

      <PatientNavbar />


      {/* ================= MAIN ================= */}

      <main className="reservation-main">


        {/* ================= BACK ================= */}

        <Link

          to={`/patient/pharmacies/${pharmacy.id}?medicine=${encodeURIComponent(
            selectedMedicine.name
          )}`}

          className="reservation-back"

        >
          ← Back to Pharmacy
        </Link>


        {/* ================= PAGE HEADER ================= */}

        <div className="reservation-header">

          <p>
            RESERVATION
          </p>


          <h1>
            Reserve Your Medicine
          </h1>


          <span>
            Complete the details below to reserve
            your medicine.
          </span>

        </div>


        {/* ================= MEDICINE SUMMARY ================= */}

        <section className="reservation-card">


          {/* PHARMACY */}

          <div className="reservation-pharmacy">

            <div className="reservation-pharmacy-icon">
              🏥
            </div>


            <div>

              <small>
                PHARMACY
              </small>


              <h2>
                {pharmacy.pharmacyName}
              </h2>


              <p>
                📍 {pharmacy.location}
              </p>

            </div>

          </div>


          <div className="reservation-divider"></div>


          {/* MEDICINE */}

          <div className="reservation-medicine">

            <div>

              <small>
                MEDICINE
              </small>


              <h2>
                {selectedMedicine.name}
              </h2>


              <p>
                {selectedMedicine.price} EGP per unit
              </p>

            </div>


            <span className="stock-label">

              {selectedMedicine.quantity}
              {" "}
              available

            </span>

          </div>

        </section>


        {/* ================= QUANTITY ================= */}

        <section className="reservation-card">


          <div className="section-title">

            <h2>
              Quantity
            </h2>


            <span>
              Max {selectedMedicine.quantity}
            </span>

          </div>


          <div className="quantity-control">


            <button

              onClick={decreaseQuantity}

              disabled={quantity === 1}

            >
              −
            </button>


            <strong>
              {quantity}
            </strong>


            <button

              onClick={increaseQuantity}

              disabled={
                quantity === selectedMedicine.quantity
              }

            >
              +
            </button>

          </div>

        </section>


        {/* ================= DELIVERY ================= */}

        <section className="reservation-card">


          <h2 className="card-title">
            Receiving Method
          </h2>


          <div className="option-group">


            {/* PICKUP */}

            <label

              className={
                deliveryMethod === "Pickup"
                  ? "option active"
                  : "option"
              }

            >

              <input

                type="radio"

                name="delivery"

                value="Pickup"

                checked={
                  deliveryMethod === "Pickup"
                }

                onChange={(e) =>
                  setDeliveryMethod(
                    e.target.value
                  )
                }

              />


              <span className="option-icon">
                🏪
              </span>


              <span className="option-content">

                <strong>
                  Pickup
                </strong>

                <small>
                  Pick up your medicine
                  from the pharmacy
                </small>

              </span>

            </label>


            {/* DELIVERY */}

            <label

              className={
                deliveryMethod === "Delivery"
                  ? "option active"
                  : "option"
              }

            >

              <input

                type="radio"

                name="delivery"

                value="Delivery"

                checked={
                  deliveryMethod === "Delivery"
                }

                onChange={(e) =>
                  setDeliveryMethod(
                    e.target.value
                  )
                }

              />


              <span className="option-icon">
                🚚
              </span>


              <span className="option-content">

                <strong>
                  Delivery
                </strong>

                <small>
                  Delivered to your address
                </small>

              </span>

            </label>


          </div>

        </section>


        {/* ================= PAYMENT ================= */}

        <section className="reservation-card">


          <h2 className="card-title">
            Payment Method
          </h2>


          <div className="option-group">


            {/* CASH */}

            <label

              className={
                paymentMethod === "Cash"
                  ? "option active"
                  : "option"
              }

            >

              <input

                type="radio"

                name="payment"

                value="Cash"

                checked={
                  paymentMethod === "Cash"
                }

                onChange={(e) =>
                  setPaymentMethod(
                    e.target.value
                  )
                }

              />


              <span className="option-icon">
                💵
              </span>


              <span className="option-content">

                <strong>
                  Cash
                </strong>

                <small>
                  Pay when you receive
                  your medicine
                </small>

              </span>

            </label>


            {/* CARD */}

            <label

              className={
                paymentMethod === "Card"
                  ? "option active"
                  : "option"
              }

            >

              <input

                type="radio"

                name="payment"

                value="Card"

                checked={
                  paymentMethod === "Card"
                }

                onChange={(e) =>
                  setPaymentMethod(
                    e.target.value
                  )
                }

              />


              <span className="option-icon">
                💳
              </span>


              <span className="option-content">

                <strong>
                  Card
                </strong>

                <small>
                  Pay using your card
                </small>

              </span>

            </label>


          </div>

        </section>


        {/* ================= TOTAL ================= */}

        <section className="reservation-total">


          <div className="total-row">

            <span>
              Unit Price
            </span>


            <strong>
              {selectedMedicine.price} EGP
            </strong>

          </div>


          <div className="total-row">

            <span>
              Quantity
            </span>


            <strong>
              × {quantity}
            </strong>

          </div>


          <div className="total-divider"></div>


          <div className="total-final">

            <span>
              Total
            </span>


            <strong>
              {totalPrice} EGP
            </strong>

          </div>

        </section>


        {/* ================= CONFIRM ================= */}

        <button

          className="confirm-reservation"

          onClick={handleConfirmReservation}

        >
          Confirm Reservation
        </button>


        <p className="reservation-note">

          By confirming, your medicine will be
          reserved at the selected pharmacy.

        </p>


      </main>


      {/* ================= BOTTOM NAV ================= */}

      <PatientBottomNav />


    </div>

  );

}


export default ReservationDetails;