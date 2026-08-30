import { Link, useSearchParams } from "react-router-dom";
import { useState } from "react";

import PatientNavbar from "../../components/PatientNavbar";
import PatientBottomNav from "../../components/PatientBottomNav";

import pharmacies from "../../data/pharmacies.json";

import { usePharmacy } from "../../context/usePharmacy";

import "./FindMedicine.css";

function FindMedicine() {
  const [searchParams] = useSearchParams();

  const initialSearch = searchParams.get("search") || "";

  const [searchTerm, setSearchTerm] = useState(initialSearch);

  // ==========================================
  // GET PHARMACY DATA
  // ==========================================

  const { getAllPharmacies, getAllMedicines } = usePharmacy();

  // ==========================================
  // GET REGISTERED PHARMACIES
  // ==========================================

  const registeredPharmacies = getAllPharmacies();

  // ==========================================
  // GET MEDICINES ADDED BY PHARMACIES
  // ==========================================

  const addedMedicines = getAllMedicines();

  // ==========================================
  // OLD JSON DATA
  // ==========================================

  const jsonPharmacyResults = pharmacies.flatMap((pharmacy) => {
  return pharmacy.medicines.map((medicine) => ({
    pharmacyId: pharmacy.id,

    pharmacyName: pharmacy.pharmacyName,

    location: pharmacy.location,

    address: pharmacy.address,

    latitude: pharmacy.latitude,

    longitude: pharmacy.longitude,

    rating: pharmacy.rating,

    medicine: medicine.name,

    quantity: medicine.quantity,

    price: medicine.price,

    image: medicine.image || "",
  }));
});

  // ==========================================
  // NEW REGISTERED PHARMACY DATA
  // ==========================================

  const dynamicPharmacyResults = addedMedicines.map((medicine) => {
  const pharmacy = registeredPharmacies.find(
    (item) =>
      String(item.id) === String(medicine.pharmacyId)
  );

  return {
    pharmacyId: medicine.pharmacyId,

    pharmacyName:
      pharmacy?.pharmacyName || "Unknown Pharmacy",

    location:
      pharmacy?.address || "Location not available",

    address:
      pharmacy?.address || "",

    latitude:
      pharmacy?.latitude || null,

    longitude:
      pharmacy?.longitude || null,

    rating:
      pharmacy?.rating || 0,

    medicine:
      medicine.name,

    quantity:
      medicine.stock ?? 0,

    price:
      medicine.price ?? 0,

    image:
      medicine.image || "",

    category:
      medicine.category || "",

    activeIngredient:
      medicine.activeIngredient || "",

    expiryDate:
      medicine.expiryDate || "",

    description:
      medicine.description || "",
  };
});

  // ==========================================
  // COMBINE OLD + NEW DATA
  // ==========================================

  const pharmacyResults = [
    ...jsonPharmacyResults,
    ...dynamicPharmacyResults,
  ];

  // ==========================================
  // FILTER BY MEDICINE NAME
  // ==========================================

  const filteredPharmacies = pharmacyResults.filter((item) =>
    item.medicine
      .toLowerCase()
      .includes(searchTerm.toLowerCase())
  );

  return (
    <div className="find-medicine-page">

      {/* ================= NAVBAR ================= */}

      <PatientNavbar />

      {/* ================= MAIN ================= */}

      <main className="find-main">

        {/* ================= SEARCH ================= */}

        <div className="medicine-search">

          <span className="medicine-search-icon">
            ⌕
          </span>

          <input
            type="text"
            placeholder="Search medicine..."
            value={searchTerm}
            onChange={(e) =>
              setSearchTerm(e.target.value)
            }
          />

          <button>
            ⌕
          </button>

        </div>

        {/* ================= SEARCH HINT ================= */}

        <div className="search-hint">

          <span>💡</span>

          <p>
            Search by medicine name to find nearby
            pharmacies.
          </p>

        </div>

        {/* ================= RESULTS HEADER ================= */}

        <div className="results-header">

          <div>

            <p>
              SEARCH RESULTS
            </p>

            <h2>
              Available Pharmacies
            </h2>

          </div>

        </div>

        {/* ================= SEARCH RESULTS ================= */}

        {filteredPharmacies.length > 0 ? (

          filteredPharmacies.map((item) => (

            <div
              className="pharmacy-result-card"
              key={`${item.pharmacyId}-${item.medicine}-${item.price}`}
            >

              {/* ================= PHARMACY ICON ================= */}

              <div className="pharmacy-image">
                🏥
              </div>

              {/* ================= PHARMACY INFORMATION ================= */}

              <div className="pharmacy-result-info">

                {/* TITLE */}

                <div className="pharmacy-title-row">

                  <h3>
                    {item.pharmacyName}
                  </h3>

                  <span className="available">

                    {item.quantity > 0
                      ? "Available"
                      : "Out of Stock"}

                  </span>

                </div>

                {/* LOCATION */}

                <p className="pharmacy-location">

                  📍 {item.location}

                </p>

                {/* =================================
                    MEDICINE + IMAGE + PRICE
                ================================= */}

                <div className="medicine-price-row">

                  <div className="medicine-result-left">

                    {/* MEDICINE IMAGE */}

                    <div className="medicine-search-image">
  {item.image ? (
    <img
      src={item.image}
      alt={item.medicine}
    />
  ) : (
    <span>💊</span>
  )}
</div>

                    {/* MEDICINE INFORMATION */}

                    <div className="medicine-result-info">

                      <span className="medicine-name">
                        {item.medicine}
                      </span>

                      <span className="medicine-quantity">
                        {item.quantity} available
                      </span>

                    </div>

                  </div>

                  {/* PRICE */}

                  <strong className="price">

                    {item.price} EGP

                  </strong>

                </div>

                {/* ACTIONS */}

                <div className="pharmacy-actions">

                  <Link
                    to={`/patient/pharmacies/${item.pharmacyId}?medicine=${encodeURIComponent(
                      item.medicine
                    )}`}
                    className="view-pharmacy"
                  >
                    View Pharmacy
                  </Link>

                  {item.quantity > 0 && (

                    <Link
                      to={`/patient/reserve/${item.pharmacyId}?medicine=${encodeURIComponent(
                        item.medicine
                      )}`}
                      className="reserve-button"
                    >
                      Reserve
                    </Link>

                  )}

                </div>

              </div>

            </div>

          ))

        ) : (

          /* ================= NO RESULTS ================= */

          <div className="no-results">

            <span>
              🔍
            </span>

            <h3>
              No medicine found
            </h3>

            <p>
              Try searching for another medicine.
            </p>

          </div>

        )}

      </main>

      {/* ================= BOTTOM NAV ================= */}

      <PatientBottomNav />

    </div>
  );
}

export default FindMedicine;
