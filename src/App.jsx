import { BrowserRouter, Routes, Route } from "react-router-dom";
import Landing from "./pages/landing/Landing";
import Login from "./pages/auth/Login";
import SignUp from "./pages/auth/SignUp";
import PatientHome from "./pages/patient/PatientHome";
import FindMedicine from "./pages/patient/FindMedicine";
import Reservations from "./pages/patient/Reservations";
import Favorites from "./pages/patient/Favorites";
import PharmacyDetails from "./pages/patient/PharmacyDetails";
import ReservationDetails from "./pages/patient/ReservationDetails";
import ReservationView from "./pages/patient/ReservationView";
import Profile from "./pages/patient/Profile";
import NearbyPharmacies from "./pages/patient/NearbyPharmacies";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<SignUp />} />

        {/* PATIENT */}

        <Route path="/patient" element={<PatientHome />} />
        <Route path="/patient/find-medicine" element={<FindMedicine />} />
        <Route path="/patient/pharmacies/:id" element={<PharmacyDetails />} />
        <Route path="/patient/reserve/:id" element={<ReservationDetails />} />
        <Route path="/patient/reservations" element={<Reservations />} />
        <Route path="/patient/favorites" element={<Favorites />} />
        <Route path="/patient/reservations/:id" element={<ReservationView />} />
        <Route path="/patient/profile" element={<Profile />} />
        <Route path="/patient/pharmacies" element={<NearbyPharmacies />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
