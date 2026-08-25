import { useState } from "react";
import { Link } from "react-router-dom";

import PatientNavbar from "../../components/PatientNavbar";
import PatientBottomNav from "../../components/PatientBottomNav";

import pharmacies from "../../data/pharmacies.json";

import "./Favorites.css";


function Favorites() {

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
  // GET SAVED FAVORITES
  // ==============================

  const [favoriteItems, setFavoriteItems] = useState(() => {

  const currentPatient =
    JSON.parse(
      localStorage.getItem("currentPatient")
    );

  if (!currentPatient) {
    return [];
  }

  return (
    JSON.parse(
      localStorage.getItem(
        `medifindFavorites_${currentPatient.email}`
      )
    ) || []
  );

});


  const [searchTerm, setSearchTerm] = useState("");


  // ==============================
  // PREPARE FAVORITES DATA
  // ==============================

  const favorites = favoriteItems
    .map((favorite) => {

      const pharmacy = pharmacies.find(
        (item) =>
          item.id === Number(favorite.pharmacyId)
      );

      if (!pharmacy) {
        return null;
      }


      const medicine = pharmacy.medicines.find(
        (item) =>
          item.name === favorite.medicine
      );


      if (!medicine) {
        return null;
      }


      return {

        pharmacyId: pharmacy.id,

        pharmacyName: pharmacy.pharmacyName,

        medicine: medicine.name,

        quantity: medicine.quantity,

        price: medicine.price,

        location: pharmacy.location,

        address: pharmacy.address,

        rating: pharmacy.rating,

      };

    })
    .filter(Boolean);


  // ==============================
  // REMOVE FAVORITE
  // ==============================

  const removeFavorite = (
    pharmacyId,
    medicineName
  ) => {

    const updatedFavorites =
      favoriteItems.filter(
        (favorite) =>
          !(
            Number(favorite.pharmacyId) ===
              Number(pharmacyId) &&
            favorite.medicine === medicineName
          )
      );


    setFavoriteItems(updatedFavorites);


    if (favoritesKey) {

      const currentPatient =
  JSON.parse(
    localStorage.getItem("currentPatient")
  );

if (currentPatient) {

  localStorage.setItem(
    `medifindFavorites_${currentPatient.email}`,
    JSON.stringify(updatedFavorites)
  );

}

    }

  };


  // ==============================
  // SEARCH
  // ==============================

  const filteredFavorites =
    favorites.filter((favorite) => {

      const search =
        searchTerm.toLowerCase();


      return (

        favorite.medicine
          .toLowerCase()
          .includes(search)

        ||

        favorite.pharmacyName
          .toLowerCase()
          .includes(search)

        ||

        favorite.location
          .toLowerCase()
          .includes(search)

      );

    });


  return (

    <div className="favorites-page">


      {/* ================= NAVBAR ================= */}

      <PatientNavbar />


      {/* ================= MAIN ================= */}

      <main className="favorites-main">


        {/* ================= HEADER ================= */}

        <section className="favorites-header">

          <div>

            <h1>
              My Favorites
            </h1>

            <p>
              Your saved medicines in one place
            </p>

          </div>


          <span className="favorites-count">
            {favorites.length}
          </span>

        </section>


        {/* ================= SEARCH ================= */}

        <div className="favorites-search">

          <i className="fa-solid fa-magnifying-glass"></i>

          <input
            type="text"
            placeholder="Search your favorites..."
            value={searchTerm}
            onChange={(e) =>
              setSearchTerm(e.target.value)
            }
          />

        </div>


        {/* ================= FAVORITES LIST ================= */}

        <section className="favorites-list">


          {filteredFavorites.length > 0 ? (

            filteredFavorites.map((favorite) => (

              <div
                className="favorite-card"
                key={`${favorite.pharmacyId}-${favorite.medicine}`}
              >


                {/* ================= MEDICINE ICON ================= */}

                <div className="favorite-medicine-icon">
                  💊
                </div>


                {/* ================= DETAILS ================= */}

                <div className="favorite-details">

                  <h2>
                    {favorite.medicine}
                  </h2>


                  <p className="medicine-description">
                    Available at{" "}
                    {favorite.pharmacyName}
                  </p>


                  <p className="favorite-pharmacy">

                    <i className="fa-solid fa-location-dot"></i>

                    {favorite.location}

                  </p>


                  <div className="favorite-bottom-row">

                    <span className="availability available">

                      {favorite.quantity > 0
                        ? "Available"
                        : "Out of Stock"}

                    </span>


                    <strong>
                      {favorite.price} EGP
                    </strong>

                  </div>

                </div>


                {/* ================= REMOVE ================= */}

                <button
                  className="remove-favorite"
                  onClick={() =>
                    removeFavorite(
                      favorite.pharmacyId,
                      favorite.medicine
                    )
                  }
                  aria-label="Remove from favorites"
                >

                  <i className="fa-solid fa-heart"></i>

                </button>


                {/* ================= VIEW PHARMACY ================= */}

                <Link
                  to={`/patient/pharmacies/${favorite.pharmacyId}?medicine=${encodeURIComponent(
                    favorite.medicine
                  )}`}
                  className="favorite-view-button"
                >
                  View
                </Link>


              </div>

            ))

          ) : (

            /* ================= EMPTY ================= */

            <div className="empty-favorites">


              <div className="empty-favorites-icon">

                <i className="fa-regular fa-heart"></i>

              </div>


              <h2>

                {favorites.length === 0
                  ? "No Favorites Yet"
                  : "No Favorites Found"}

              </h2>


              <p>

                {favorites.length === 0
                  ? "Medicines you save will appear here."
                  : "Try searching for another medicine."}

              </p>


              {favorites.length === 0 && (

                <Link
                  to="/patient/find-medicine"
                  className="browse-medicines-btn"
                >
                  Find Medicines
                </Link>

              )}

            </div>

          )}

        </section>


      </main>


      {/* ================= BOTTOM NAV ================= */}

      <PatientBottomNav />

    </div>

  );

}


export default Favorites;