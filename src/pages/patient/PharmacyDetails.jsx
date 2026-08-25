import {
  Link,
  useParams,
  useSearchParams
} from "react-router-dom";

import { useState } from "react";

import PatientNavbar from "../../components/PatientNavbar";
import PatientBottomNav from "../../components/PatientBottomNav";

import pharmacies from "../../data/pharmacies.json";

import "./PharmacyDetails.css";


function PharmacyDetails() {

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
  // GET CURRENT PATIENT
  // ==============================

  const currentPatient = JSON.parse(
    localStorage.getItem("currentPatient")
  );


  // ==============================
  // FAVORITES STORAGE KEY
  // ==============================

  const favoritesKey = currentPatient
    ? `medifindFavorites_${currentPatient.id}`
    : null;


  // ==============================
  // FAVORITE STATE
  // ==============================

const [isFavorite, setIsFavorite] = useState(() => {

  const currentPatient =
    JSON.parse(
      localStorage.getItem("currentPatient")
    );

  if (!currentPatient) {
    return false;
  }

  const favorites =
    JSON.parse(
      localStorage.getItem(
        `medifindFavorites_${currentPatient.email}`
      )
    ) || [];

  return favorites.some(
    (item) =>
      Number(item.pharmacyId) === Number(pharmacy?.id) &&
      item.medicine === medicineName
  );

});


  // ==============================
  // TOGGLE FAVORITE
  // ==============================

  const toggleFavorite = () => {

    // لو مفيش مستخدم داخل

    if (!currentPatient || !favoritesKey) {
      return;
    }


    const currentPatient =
  JSON.parse(
    localStorage.getItem("currentPatient")
  );

if (!currentPatient) {
  return;
}

const favorites =
  JSON.parse(
    localStorage.getItem(
      `medifindFavorites_${currentPatient.email}`
    )
  ) || [];


    // ============================
    // REMOVE FAVORITE
    // ============================

    if (isFavorite) {

      const updatedFavorites =
        favorites.filter(
          (item) =>
            !(
              Number(item.pharmacyId) ===
                Number(pharmacy.id) &&
              item.medicine === medicineName
            )
        );


      localStorage.setItem(
  `medifindFavorites_${currentPatient.email}`,
  JSON.stringify(updatedFavorites)
);


      setIsFavorite(false);

      return;

    }


    // ============================
    // ADD FAVORITE
    // ============================

    const newFavorite = {

      pharmacyId: pharmacy.id,

      medicine: selectedMedicine.name,

      pharmacy: pharmacy.pharmacyName,

      location: pharmacy.location,

      price: selectedMedicine.price,

      quantity: selectedMedicine.quantity,

    };


    const updatedFavorites = [

      ...favorites,

      newFavorite

    ];


    localStorage.setItem(
  `medifindFavorites_${currentPatient.email}`,
  JSON.stringify(updatedFavorites)
);


    setIsFavorite(true);

  };


  // ==============================
  // PHARMACY NOT FOUND
  // ==============================

  if (!pharmacy || !selectedMedicine) {

    return (

      <div className="pharmacy-details-page">

        <PatientNavbar />


        <main className="pharmacy-details-main">

          <div className="pharmacy-not-found">

            <span>🏥</span>

            <h2>
              Pharmacy Not Found
            </h2>

            <p>
              Sorry, we couldn't find this pharmacy
              or medicine.
            </p>


            <Link
              to="/patient/find-medicine"
              className="back-to-search"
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
  // MAIN PAGE
  // ==============================

  return (

    <div className="pharmacy-details-page">


      {/* ================= NAVBAR ================= */}

      <PatientNavbar />


      {/* ================= MAIN ================= */}

      <main className="pharmacy-details-main">


        {/* ================= BACK BUTTON ================= */}

        <Link
          to="/patient/find-medicine"
          className="details-back"
        >
          ← Back to Search
        </Link>


        {/* ================= PHARMACY HEADER ================= */}

        <section className="pharmacy-details-card">


          <div className="details-pharmacy-image">
            🏥
          </div>


          <div className="details-pharmacy-info">


            <div className="details-title-row">

              <h1>
                {pharmacy.pharmacyName}
              </h1>


              <span className="details-available">
                Available
              </span>

            </div>


            <div className="rating">

              ⭐ {pharmacy.rating}

            </div>


            <p className="details-location">

              📍 {pharmacy.location}

            </p>


            <p className="details-distance">

              📏 Pharmacy location

            </p>


          </div>

        </section>


        {/* ================= PHARMACY INFORMATION ================= */}

        <section className="information-section">


          <h2>
            Pharmacy Information
          </h2>


          <div className="information-list">


            {/* ADDRESS */}

            <div className="information-item">

              <span className="information-icon">
                📍
              </span>


              <div>

                <small>
                  Address
                </small>

                <p>
                  {pharmacy.address}
                </p>

              </div>

            </div>


            {/* PHONE */}

            <div className="information-item">

              <span className="information-icon">
                📞
              </span>


              <div>

                <small>
                  Phone
                </small>

                <p>
                  {pharmacy.phone}
                </p>

              </div>

            </div>


            {/* OPENING HOURS */}

            <div className="information-item">

              <span className="information-icon">
                🕐
              </span>


              <div>

                <small>
                  Opening Hours
                </small>

                <p>
                  Open · 9:00 AM - 12:00 AM
                </p>

              </div>

            </div>


          </div>

        </section>


        {/* ================= MEDICINE ================= */}

        <section className="medicine-details-card">


          {/* MEDICINE HEADER */}

          <div className="medicine-details-header">


            <div>

              <p>
                AVAILABLE MEDICINE
              </p>


              <h2>
                {selectedMedicine.name}
              </h2>

            </div>


            {/* ACTIONS */}

            <div className="medicine-actions">


              <span className="medicine-stock">
                In Stock
              </span>


              <button

                className={`favorite-button ${
                  isFavorite
                    ? "favorite-active"
                    : ""
                }`}

                onClick={toggleFavorite}

                aria-label={
                  isFavorite
                    ? "Remove from favorites"
                    : "Add to favorites"
                }

              >

                {isFavorite
                  ? "♥"
                  : "♡"
                }

              </button>


            </div>

          </div>


          {/* MEDICINE CONTENT */}

          <div className="medicine-details-content">


            {/* QUANTITY */}

            <div className="medicine-stock-info">

              <span>
                Available Quantity
              </span>


              <strong>
                {selectedMedicine.quantity} tablets
              </strong>

            </div>


            {/* PRICE */}

            <div className="medicine-details-price">

              <span>
                Price
              </span>


              <strong>
                {selectedMedicine.price} EGP
              </strong>

            </div>


          </div>


          {/* RESERVE BUTTON */}

          <Link

            to={`/patient/reserve/${pharmacy.id}?medicine=${encodeURIComponent(
              selectedMedicine.name
            )}`}

            className="reserve-medicine-button"

          >

            Reserve Medicine

          </Link>


        </section>


      </main>


      {/* ================= BOTTOM NAV ================= */}

      <PatientBottomNav />


    </div>

  );

}


export default PharmacyDetails;