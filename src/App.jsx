import { useEffect } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

// =========================
// GENERAL
// =========================
import Landing from "./pages/landing/Landing";
import Login from "./pages/auth/Login";
import SignUp from "./pages/auth/SignUp";

// =========================
// PATIENT
// =========================
import PatientHome from "./pages/patient/PatientHome";
import FindMedicine from "./pages/patient/FindMedicine";
import Reservations from "./pages/patient/Reservations";
import Favorites from "./pages/patient/Favorites";
import PharmacyDetails from "./pages/patient/PharmacyDetails";
import ReservationDetails from "./pages/patient/ReservationDetails";
import ReservationView from "./pages/patient/ReservationView";
import Profile from "./pages/patient/Profile";
import NearbyPharmacies from "./pages/patient/NearbyPharmacies";

// =========================
// PHARMACY
// =========================
import PharmacyLayout from "./components/pharmacy/PharmacyLayout";

import Dashboard from "./pages/pharmacy/Dashboard";
import AddMedicine from "./pages/pharmacy/AddMedicine";
import IncomingReservations from "./pages/pharmacy/IncomingReservations";
import Inventory from "./pages/pharmacy/Inventory";
import MostRequested from "./pages/pharmacy/MostRequested";
import PharmacyProfile from "./pages/pharmacy/PharmacyProfile";
import ReservationDetail from "./pages/pharmacy/ReservationDetails";
import Reviews from "./pages/pharmacy/Reviews";
import Setting from "./pages/pharmacy/Settings";

// =========================
// PHARMACY CONTEXT
// =========================
import { PharmacyProvider } from "./context/PharmacyProvider";


// ==========================================
// APP
// ==========================================

export default function App() {

  // ==========================================
  // KEEP DARK MODE AFTER REFRESH
  // ==========================================

  useEffect(() => {

    const savedDarkMode = localStorage.getItem("darkMode");

    if (savedDarkMode === "true") {

      document.body.classList.add("dark-mode");

    } else {

      document.body.classList.remove("dark-mode");

    }

  }, []);


  return (

    <BrowserRouter>

      <Routes>

        {/* =========================
            GENERAL
        ========================= */}

        <Route
          path="/"
          element={<Landing />}
        />

        <Route
          path="/login"
          element={<Login />}
        />

        <Route
          path="/signup"
          element={<SignUp />}
        />


        {/* =========================
            PATIENT
        ========================= */}

        <Route
          path="/patient"
          element={<PatientHome />}
        />

        <Route
          path="/patient/find-medicine"
          element={<FindMedicine />}
        />

        <Route
          path="/patient/pharmacies/:id"
          element={<PharmacyDetails />}
        />

        <Route
          path="/patient/reserve/:id"
          element={<ReservationDetails />}
        />

        <Route
          path="/patient/reservations"
          element={<Reservations />}
        />

        <Route
          path="/patient/favorites"
          element={<Favorites />}
        />

        <Route
          path="/patient/reservations/:id"
          element={<ReservationView />}
        />

        <Route
          path="/patient/profile"
          element={<Profile />}
        />

        <Route
          path="/patient/pharmacies"
          element={<NearbyPharmacies />}
        />


        {/* =========================
            PHARMACY
        ========================= */}

        <Route
          path="/pharmacy"
          element={
            <PharmacyProvider>
              <PharmacyLayout />
            </PharmacyProvider>
          }
        >

          {/* /pharmacy */}
          <Route
            index
            element={<Dashboard />}
          />

          {/* /pharmacy/dashboard */}
          <Route
            path="dashboard"
            element={<Dashboard />}
          />

          {/* /pharmacy/add-medicine */}
          <Route
            path="add-medicine"
            element={<AddMedicine />}
          />

          {/* /pharmacy/reservations */}
          <Route
            path="reservations"
            element={<IncomingReservations />}
          />

          {/* /pharmacy/reservations/:id */}
          <Route
            path="reservations/:id"
            element={<ReservationDetail />}
          />

          {/* /pharmacy/inventory */}
          <Route
            path="inventory"
            element={<Inventory />}
          />

          {/* /pharmacy/most-requested */}
          <Route
            path="most-requested"
            element={<MostRequested />}
          />

          {/* /pharmacy/profile */}
          <Route
            path="profile"
            element={<PharmacyProfile />}
          />

          {/* /pharmacy/reviews */}
          <Route
            path="reviews"
            element={<Reviews />}
          />

<Route
  path="add-medicine/:id"
  element={<AddMedicine />}
/>

          {/* /pharmacy/settings */}
          <Route
            path="settings"
            element={<Setting />}
          />

        </Route>

      </Routes>

    </BrowserRouter>
  );
}
