import {
  Link,
  useParams,
  useSearchParams,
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
  // GET REGISTERED PHARMACIES
  // ==============================

  let registeredPharmacies = [];

  try {
    registeredPharmacies =
      JSON.parse(
        localStorage.getItem("medifindPharmacies")
      ) || [];
  } catch (error) {
    console.error(
      "Error loading registered pharmacies:",
      error
    );
  }


  // ==============================
  // FIND PHARMACY
  // ==============================

  const jsonPharmacy = pharmacies.find(
    (item) => String(item.id) === String(id)
  );

  const registeredPharmacy =
    registeredPharmacies.find(
      (item) => String(item.id) === String(id)
    );


  // ==============================
  // USE THE CORRECT PHARMACY
  // ==============================

  const pharmacy =
    registeredPharmacy || jsonPharmacy;


  // ==============================
  // GET PHARMACY MEDICINES
  // ==============================

  let pharmacyMedicines = [];

  if (registeredPharmacy) {

    try {

      pharmacyMedicines =
        JSON.parse(
          localStorage.getItem(
            `medifindMedicines_${registeredPharmacy.id}`
          )
        ) || [];

    } catch (error) {

      console.error(
        "Error loading pharmacy medicines:",
        error
      );

      pharmacyMedicines = [];

    }

  }


  // ==============================
  // FIND SELECTED MEDICINE
  // ==============================

  let selectedMedicine = null;


  // --------------------------------
  // OLD JSON PHARMACY
  // --------------------------------

  if (jsonPharmacy && !registeredPharmacy) {

    selectedMedicine =
      jsonPharmacy.medicines.find(
        (medicine) =>
          medicine.name === medicineName
      );

  }


  // --------------------------------
  // NEW REGISTERED PHARMACY
  // --------------------------------

  if (registeredPharmacy) {

    selectedMedicine =
      pharmacyMedicines.find(
        (medicine) =>
          medicine.name === medicineName
      );

  }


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
    ? `medifindFavorites_${currentPatient.email}`
    : null;


  // ==============================
  // FAVORITE STATE
  // ==============================

  const [isFavorite, setIsFavorite] = useState(() => {

    if (!currentPatient || !pharmacy) {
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
        String(item.pharmacyId) ===
          String(pharmacy.id) &&
        item.medicine === medicineName
    );

  });


  // ==============================
  // TOGGLE FAVORITE
  // ==============================

  const toggleFavorite = () => {

    if (!currentPatient || !favoritesKey) {
      return;
    }


    const favorites =
      JSON.parse(
        localStorage.getItem(
          favoritesKey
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
              String(item.pharmacyId) ===
                String(pharmacy.id) &&
              item.medicine === medicineName
            )
        );


      localStorage.setItem(
        favoritesKey,
        JSON.stringify(
          updatedFavorites
        )
      );


      setIsFavorite(false);

      return;

    }


    // ============================
    // ADD FAVORITE
    // ============================

    if (!selectedMedicine) {
      return;
    }


    const newFavorite = {

      pharmacyId:
        pharmacy.id,

      medicine:
        selectedMedicine.name,

      pharmacy:
        pharmacy.pharmacyName,

      location:
        pharmacy.location ||
        pharmacy.address ||
        "Location not available",

      price:
        selectedMedicine.price,

      quantity:
        selectedMedicine.quantity ??
        selectedMedicine.stock ??
        0,

    };


    const updatedFavorites = [

      ...favorites,

      newFavorite,

    ];


    localStorage.setItem(
      favoritesKey,
      JSON.stringify(
        updatedFavorites
      )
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

            <div className="details-pharmacy-image">

  {pharmacy.image ? (
    <img
      src={pharmacy.image}
      alt={pharmacy.pharmacyName}
    />
  ) : (
    <span>🏥</span>
  )}

</div>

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
  // PHARMACY DISPLAY DATA
  // ==============================

  const pharmacyLocation =
    pharmacy.location ||
    pharmacy.address ||
    "Location not available";


  const pharmacyPhone =
    pharmacy.phone ||
    "Phone not available";


  const openingTime =
    pharmacy.openingTime ||
    "9:00 AM";


  const closingTime =
    pharmacy.closingTime ||
    "12:00 AM";


  const medicineQuantity =
    selectedMedicine.quantity ??
    selectedMedicine.stock ??
    0;


  const medicineStatus =
    medicineQuantity > 0
      ? "In Stock"
      : "Out of Stock";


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
  {pharmacy.image ? (
    <img
      src={pharmacy.image}
      alt={pharmacy.pharmacyName}
    />
  ) : (
    <span>🏥</span>
  )}
</div>


          <div className="details-pharmacy-info">


            <div className="details-title-row">

              <h1>
                {pharmacy.pharmacyName}
              </h1>


              <span className="details-available">
                {medicineQuantity > 0
                  ? "Available"
                  : "Out of Stock"}
              </span>

            </div>


            <div className="rating">

              ⭐ {pharmacy.rating || 0}

            </div>


            <p className="details-location">

              📍 {pharmacyLocation}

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
                  {pharmacyPhone}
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
                  Open · {openingTime} - {closingTime}
                </p>

              </div>

            </div>


          </div>

        </section>


        {/* ================= MEDICINE ================= */}

        <section className="medicine-details-card">


          {/* MEDICINE HEADER */}

<div className="medicine-details-image">
  {selectedMedicine.image ? (
    <img
      src={selectedMedicine.image}
      alt={selectedMedicine.name}
    />
  ) : (
    <span>💊</span>
  )}
</div>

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
                {medicineStatus}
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
                {medicineQuantity} tablets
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

          {medicineQuantity > 0 && (

            <Link

              to={`/patient/reserve/${pharmacy.id}?medicine=${encodeURIComponent(
                selectedMedicine.name
              )}`}

              className="reserve-medicine-button"

            >

              Reserve Medicine

            </Link>

          )}


        </section>


      </main>


      {/* ================= BOTTOM NAV ================= */}

      <PatientBottomNav />


    </div>

  );

}


export default PharmacyDetails;
