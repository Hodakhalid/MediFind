import { Link, useSearchParams } from "react-router-dom";
import { useState } from "react";

import PatientNavbar from "../../components/PatientNavbar";
import PatientBottomNav from "../../components/PatientBottomNav";

import pharmacies from "../../data/pharmacies.json";

import "./FindMedicine.css";

function FindMedicine() {
  const [searchParams] = useSearchParams();

  const initialSearch = searchParams.get("search") || "";

  const [searchTerm, setSearchTerm] = useState(initialSearch);

  // ==========================================
  // PREPARE SEARCH RESULTS
  // ==========================================

  const pharmacyResults = pharmacies.flatMap((pharmacy) => {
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
    }));
  });

  // ==========================================
  // FILTER BY MEDICINE NAME
  // ==========================================

  const filteredPharmacies = pharmacyResults.filter((item) =>
    item.medicine.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  return (
    <div className="find-medicine-page">
      {/* ================= NAVBAR ================= */}

      <PatientNavbar />

      {/* ================= MAIN ================= */}

      <main className="find-main">
        {/* ================= SEARCH ================= */}

        <div className="medicine-search">
          <span className="medicine-search-icon">⌕</span>

          <input
            type="text"
            placeholder="Search medicine..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />

          <button>⌕</button>
        </div>

        {/* ================= SEARCH HINT ================= */}

        <div className="search-hint">
          <span>💡</span>

          <p>Search by medicine name to find nearby pharmacies.</p>
        </div>

        {/* ================= RESULTS HEADER ================= */}

        <div className="results-header">
          <div>
            <p>SEARCH RESULTS</p>

            <h2>Available Pharmacies</h2>
          </div>
        </div>

        {/* ================= SEARCH RESULTS ================= */}

        {filteredPharmacies.length > 0 ? (
          filteredPharmacies.map((item) => (
            <div
              className="pharmacy-result-card"
              key={`${item.pharmacyId}-${item.medicine}`}
            >
              {/* Pharmacy Icon */}

              <div className="pharmacy-image">🏥</div>

              {/* Pharmacy Information */}

              <div className="pharmacy-result-info">
                {/* Title */}

                <div className="pharmacy-title-row">
                  <h3>{item.pharmacyName}</h3>

                  <span className="available">Available</span>
                </div>

                {/* Location */}

                <p className="pharmacy-location">📍 {item.location}</p>

                {/* Medicine + Price */}

                <div className="medicine-price-row">
                  <div>
                    <span className="medicine-name">{item.medicine}</span>

                    <span className="medicine-quantity">
                      {item.quantity} available
                    </span>
                  </div>

                  <strong className="price">{item.price} EGP</strong>
                </div>

                {/* Actions */}

                <div className="pharmacy-actions">
                  <Link
                    to={`/patient/pharmacies/${item.pharmacyId}?medicine=${encodeURIComponent(item.medicine)}`}
                    className="view-pharmacy"
                  >
                    View Pharmacy
                  </Link>

                  <Link
                    to={`/patient/reserve/${item.pharmacyId}?medicine=${encodeURIComponent(item.medicine)}`}
                    className="reserve-button"
                  >
                    Reserve
                  </Link>
                </div>
              </div>
            </div>
          ))
        ) : (
          /* ================= NO RESULTS ================= */

          <div className="no-results">
            <span>🔍</span>

            <h3>No medicine found</h3>

            <p>Try searching for another medicine.</p>
          </div>
        )}
      </main>

      {/* ================= BOTTOM NAV ================= */}

      <PatientBottomNav />
    </div>
  );
}

export default FindMedicine;
