import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Auth.css";

function SignUp() {
  const navigate = useNavigate();

  const [userType, setUserType] = useState("patient");

  const [formData, setFormData] = useState({
    fullName: "",
    pharmacyName: "",
    email: "",
    phone: "",
    address: "",
    openingTime: "",
    closingTime: "",
    password: "",
    confirmPassword: "",
  });

  const [error, setError] = useState("");

  // ==============================
  // HANDLE INPUT
  // ==============================

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setError("");
  };

  // ==============================
  // HANDLE USER TYPE
  // ==============================

  const handleUserTypeChange = (type) => {
    setUserType(type);
    setError("");
  };

  // ==============================
  // HANDLE SIGN UP
  // ==============================

  const handleSubmit = (e) => {
    e.preventDefault();

    // ==============================
    // COMMON VALIDATION
    // ==============================

    if (
      !formData.email.trim() ||
      !formData.phone.trim() ||
      !formData.address.trim() ||
      !formData.password ||
      !formData.confirmPassword
    ) {
      setError("Please fill in all fields.");
      return;
    }

    // ==============================
    // PASSWORD VALIDATION
    // ==============================

    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    if (formData.password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }

    // ==============================
    // PATIENT SIGN UP
    // ==============================

    if (userType === "patient") {
      if (!formData.fullName.trim()) {
        setError("Please enter your full name.");
        return;
      }

      const savedPatients =
        JSON.parse(localStorage.getItem("medifindPatients")) || [];

      const emailExists = savedPatients.some(
        (patient) =>
          patient.email.toLowerCase() ===
          formData.email.trim().toLowerCase()
      );

      if (emailExists) {
        setError("An account with this email already exists.");
        return;
      }

      const newPatient = {
        id: `patient_${Date.now()}`,
        fullName: formData.fullName.trim(),
        email: formData.email.trim().toLowerCase(),
        phone: formData.phone.trim(),
        address: formData.address.trim(),
        password: formData.password,
        userType: "patient",
      };

      const updatedPatients = [...savedPatients, newPatient];

      localStorage.setItem(
        "medifindPatients",
        JSON.stringify(updatedPatients)
      );

      localStorage.setItem(
        "currentPatient",
        JSON.stringify(newPatient)
      );

      localStorage.setItem(
        "medifindCurrentUser",
        JSON.stringify(newPatient)
      );

      navigate("/patient");
      return;
    }

    // ==============================
    // PHARMACY SIGN UP
    // ==============================

    if (userType === "pharmacy") {
      if (!formData.pharmacyName.trim()) {
        setError("Please enter the pharmacy name.");
        return;
      }

      if (!formData.openingTime || !formData.closingTime) {
        setError("Please enter opening and closing times.");
        return;
      }

      const savedPharmacies =
        JSON.parse(localStorage.getItem("medifindPharmacies")) || [];

      const emailExists = savedPharmacies.some(
        (pharmacy) =>
          pharmacy.email.toLowerCase() ===
          formData.email.trim().toLowerCase()
      );

      if (emailExists) {
        setError("A pharmacy account with this email already exists.");
        return;
      }

      // ==============================
      // CREATE NEW PHARMACY
      // ==============================

      const newPharmacy = {
        id: `pharmacy_${Date.now()}`,
        pharmacyName: formData.pharmacyName.trim(),
        email: formData.email.trim().toLowerCase(),
        phone: formData.phone.trim(),
        address: formData.address.trim(),
        openingTime: formData.openingTime,
        closingTime: formData.closingTime,
        password: formData.password,
        userType: "pharmacy",
      };

      const updatedPharmacies = [
        ...savedPharmacies,
        newPharmacy,
      ];

      // ==============================
      // SAVE PHARMACY ACCOUNTS
      // ==============================

      localStorage.setItem(
        "medifindPharmacies",
        JSON.stringify(updatedPharmacies)
      );

      // ==============================
      // INITIALIZE SHARED DATA
      // ==============================
      // We DO NOT add medicines or reservations here.
      // A newly registered pharmacy starts completely empty.

      if (!localStorage.getItem("medifindMedicines")) {
        localStorage.setItem(
          "medifindMedicines",
          JSON.stringify([])
        );
      }

      if (!localStorage.getItem("medifindReservations")) {
        localStorage.setItem(
          "medifindReservations",
          JSON.stringify([])
        );
      }

      // ==============================
      // SAVE CURRENT USER
      // ==============================

      localStorage.setItem(
        "medifindCurrentUser",
        JSON.stringify(newPharmacy)
      );

      // ==============================
      // SAVE PHARMACY NAME
      // ==============================

      localStorage.setItem(
        "medifindPharmacyName",
        newPharmacy.pharmacyName
      );

      // ==============================
      // GO TO PHARMACY DASHBOARD
      // ==============================

      navigate("/pharmacy");

      return;
    }
  };

  return (
    <div className="auth-page">

      <div className="auth-card signup-card">

        {/* ================= LOGO ================= */}

        <div className="auth-logo">
          Medi<span>Find</span>
        </div>

        {/* ================= HEADER ================= */}

        <h1>Create Account</h1>

        <p className="auth-subtitle">
          Join MediFind and make finding medicine easier
        </p>

        {/* ================= USER TYPE ================= */}

        <div className="user-type">

          <p>I am a:</p>

          <div className="type-options">

            {/* PATIENT */}

            <label
              className={`type-option ${
                userType === "patient" ? "selected" : ""
              }`}
            >

              <input
                type="radio"
                name="userType"
                value="patient"
                checked={userType === "patient"}
                onChange={() =>
                  handleUserTypeChange("patient")
                }
              />

              <span>👤</span>

              <div>
                <strong>Patient</strong>

                <small>
                  Find and reserve medicines
                </small>
              </div>

            </label>

            {/* PHARMACY */}

            <label
              className={`type-option ${
                userType === "pharmacy" ? "selected" : ""
              }`}
            >

              <input
                type="radio"
                name="userType"
                value="pharmacy"
                checked={userType === "pharmacy"}
                onChange={() =>
                  handleUserTypeChange("pharmacy")
                }
              />

              <span>🏥</span>

              <div>
                <strong>Pharmacy</strong>

                <small>
                  Manage your pharmacy
                </small>
              </div>

            </label>

          </div>
        </div>

        {/* ================= ERROR ================= */}

        {error && (
          <p
            style={{
              color: "#d9534f",
              fontSize: "13px",
              marginBottom: "15px",
            }}
          >
            {error}
          </p>
        )}

        {/* ================= FORM ================= */}

        <form onSubmit={handleSubmit}>

          {/* ================= PATIENT ================= */}

          {userType === "patient" && (
            <>

              <div className="input-group">

                <label>Full Name</label>

                <input
                  type="text"
                  name="fullName"
                  placeholder="Enter your full name"
                  value={formData.fullName}
                  onChange={handleChange}
                />

              </div>

              <div className="input-group">

                <label>Email</label>

                <input
                  type="email"
                  name="email"
                  placeholder="Enter your email"
                  value={formData.email}
                  onChange={handleChange}
                />

              </div>

              <div className="input-group">

                <label>Phone Number</label>

                <input
                  type="tel"
                  name="phone"
                  placeholder="Enter your phone number"
                  value={formData.phone}
                  onChange={handleChange}
                />

              </div>

              <div className="input-group">

                <label>Address</label>

                <input
                  type="text"
                  name="address"
                  placeholder="Enter your address"
                  value={formData.address}
                  onChange={handleChange}
                />

              </div>

              <div className="input-group">

                <label>Password</label>

                <input
                  type="password"
                  name="password"
                  placeholder="Create a password"
                  value={formData.password}
                  onChange={handleChange}
                />

              </div>

              <div className="input-group">

                <label>Confirm Password</label>

                <input
                  type="password"
                  name="confirmPassword"
                  placeholder="Confirm your password"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                />

              </div>

              <button
                type="submit"
                className="auth-btn"
              >
                Create Patient Account
              </button>

            </>
          )}

          {/* ================= PHARMACY ================= */}

          {userType === "pharmacy" && (
            <>

              <div className="input-group">

                <label>Pharmacy Name</label>

                <input
                  type="text"
                  name="pharmacyName"
                  placeholder="Enter pharmacy name"
                  value={formData.pharmacyName}
                  onChange={handleChange}
                />

              </div>

              <div className="input-group">

                <label>Email</label>

                <input
                  type="email"
                  name="email"
                  placeholder="Enter pharmacy email"
                  value={formData.email}
                  onChange={handleChange}
                />

              </div>

              <div className="input-group">

                <label>Phone Number</label>

                <input
                  type="tel"
                  name="phone"
                  placeholder="Enter pharmacy phone number"
                  value={formData.phone}
                  onChange={handleChange}
                />

              </div>

              <div className="input-group">

                <label>Pharmacy Address</label>

                <input
                  type="text"
                  name="address"
                  placeholder="Enter pharmacy address"
                  value={formData.address}
                  onChange={handleChange}
                />

              </div>

              <div className="time-fields">

                <div className="input-group">

                  <label>Opening Time</label>

                  <input
                    type="time"
                    name="openingTime"
                    value={formData.openingTime}
                    onChange={handleChange}
                  />

                </div>

                <div className="input-group">

                  <label>Closing Time</label>

                  <input
                    type="time"
                    name="closingTime"
                    value={formData.closingTime}
                    onChange={handleChange}
                  />

                </div>

              </div>

              <div className="input-group">

                <label>Password</label>

                <input
                  type="password"
                  name="password"
                  placeholder="Create a password"
                  value={formData.password}
                  onChange={handleChange}
                />

              </div>

              <div className="input-group">

                <label>Confirm Password</label>

                <input
                  type="password"
                  name="confirmPassword"
                  placeholder="Confirm your password"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                />

              </div>

              <button
                type="submit"
                className="auth-btn"
              >
                Create Pharmacy Account
              </button>

            </>
          )}

        </form>

        {/* ================= LOGIN ================= */}

        <p className="auth-switch">

          Already have an account?

          <Link to="/login">
            {" "}Login
          </Link>

        </p>

        {/* ================= BACK ================= */}

        <Link
          to="/"
          className="back-home"
        >
          ← Back to Home
        </Link>

      </div>

    </div>
  );
}

export default SignUp;
