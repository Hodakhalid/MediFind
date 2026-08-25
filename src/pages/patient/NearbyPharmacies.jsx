import { Link } from "react-router-dom";
import PatientNavbar from "../../components/PatientNavbar";
import PatientBottomNav from "../../components/PatientBottomNav";
import pharmacies from "../../data/pharmacies.json";
import "./NearbyPharmacies.css";

function NearbyPharmacies() {

  return (
    <div className="nearby-page">

      <PatientNavbar />

      <main className="nearby-main">

        {/* ================= HEADER ================= */}

        <section className="nearby-header">

          <p className="nearby-label">
            FIND NEAR YOU
          </p>

          <h1>
            Nearby Pharmacies
          </h1>

          <p>
            Find pharmacies close to your location.
          </p>

        </section>


        {/* ================= LOCATION INFO ================= */}

        <div className="location-info">

          <span className="location-icon">
            📍
          </span>

          <div>
            <strong>
              Pharmacies near you
            </strong>

            <p>
              Showing available pharmacies around your area
            </p>
          </div>

        </div>


        {/* ================= PHARMACIES ================= */}

        <section className="nearby-list">

          {pharmacies.map((pharmacy) => (

            <div
              className="nearby-pharmacy-card"
              key={pharmacy.id}
            >

              {/* Pharmacy Icon */}

              <div className="nearby-pharmacy-icon">
                🏥
              </div>


              {/* Pharmacy Info */}

              <div className="nearby-pharmacy-info">

                <div className="nearby-title-row">

                  <h2>
                    {pharmacy.pharmacyName}
                  </h2>

                  <span className="pharmacy-rating">
                    ⭐ {pharmacy.rating}
                  </span>

                </div>


                <p className="nearby-location">
                  📍 {pharmacy.location}
                </p>


                <p className="nearby-address">
                  {pharmacy.address}
                </p>


                <div className="nearby-medicine-count">

                  <span>
                    💊 {pharmacy.medicines.length} medicines available
                  </span>

                </div>


                {/* Actions */}

                <div className="nearby-actions">

                  <Link
                    to={`/patient/pharmacies/${pharmacy.id}`}
                    className="nearby-view-button"
                  >
                    View Pharmacy
                  </Link>

                </div>

              </div>

            </div>

          ))}

        </section>

      </main>


      <PatientBottomNav />

    </div>
  );
}

export default NearbyPharmacies;