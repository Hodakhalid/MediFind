import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Auth.css";

function SignUp() {

  const navigate = useNavigate();

  const [userType, setUserType] = useState("patient");

  // ==============================
  // FORM DATA
  // ==============================

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    address: "",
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
  // HANDLE SIGN UP
  // ==============================

  const handleSubmit = (e) => {

    e.preventDefault();

    // ==============================
    // PHARMACY
    // ==============================

    if (userType !== "patient") {

      setError(
        "Pharmacy registration will be connected later."
      );

      return;
    }


    // ==============================
    // VALIDATION
    // ==============================

    if (
      !formData.fullName.trim() ||
      !formData.email.trim() ||
      !formData.phone.trim() ||
      !formData.address.trim() ||
      !formData.password ||
      !formData.confirmPassword
    ) {

      setError("Please fill in all fields.");

      return;
    }


    if (formData.password !== formData.confirmPassword) {

      setError("Passwords do not match.");

      return;
    }


    if (formData.password.length < 6) {

      setError(
        "Password must be at least 6 characters."
      );

      return;
    }


    // ==============================
    // GET SAVED PATIENTS
    // ==============================

    const savedPatients =
      JSON.parse(
        localStorage.getItem("medifindPatients")
      ) || [];


    // ==============================
    // CHECK EMAIL
    // ==============================

    const emailExists = savedPatients.some(
      (patient) =>
        patient.email.toLowerCase() ===
        formData.email.trim().toLowerCase()
    );


    if (emailExists) {

      setError(
        "An account with this email already exists."
      );

      return;
    }


    // ==============================
    // CREATE PATIENT
    // ==============================

    const newPatient = {

      id: Date.now(),

      fullName: formData.fullName.trim(),

      email: formData.email.trim().toLowerCase(),

      phone: formData.phone.trim(),

      address: formData.address.trim(),

      password: formData.password,

      userType: "patient",

    };


    // ==============================
    // SAVE PATIENTS
    // ==============================

    const updatedPatients = [
      ...savedPatients,
      newPatient,
    ];


    localStorage.setItem(
      "medifindPatients",
      JSON.stringify(updatedPatients)
    );


    // ==============================
    // SAVE CURRENT PATIENT
    // ==============================

    localStorage.setItem(
      "currentPatient",
      JSON.stringify(newPatient)
    );


    // ==============================
    // GO TO PATIENT DASHBOARD
    // ==============================

    navigate("/patient");

  };


  return (
    <div className="auth-page">

      <div className="auth-card signup-card">

        {/* ================= LOGO ================= */}

        <div className="auth-logo">
          Medi<span>Find</span>
        </div>


        {/* ================= HEADER ================= */}

        <h1>
          Create Account
        </h1>

        <p className="auth-subtitle">
          Join MediFind and make finding medicine easier
        </p>


        {/* ================= USER TYPE ================= */}

        <div className="user-type">

          <p>
            I am a:
          </p>

          <div className="type-options">


            {/* ================= PATIENT ================= */}

            <label
              className={`type-option ${
                userType === "patient"
                  ? "selected"
                  : ""
              }`}
            >

              <input
                type="radio"
                name="userType"
                value="patient"
                checked={userType === "patient"}
                onChange={() => {
                  setUserType("patient");
                  setError("");
                }}
              />

              <span>
                👤
              </span>

              <div>

                <strong>
                  Patient
                </strong>

                <small>
                  Find and reserve medicines
                </small>

              </div>

            </label>


            {/* ================= PHARMACY ================= */}

            <label
              className={`type-option ${
                userType === "pharmacy"
                  ? "selected"
                  : ""
              }`}
            >

              <input
                type="radio"
                name="userType"
                value="pharmacy"
                checked={userType === "pharmacy"}
                onChange={() => {
                  setUserType("pharmacy");
                  setError("");
                }}
              />

              <span>
                🏥
              </span>

              <div>

                <strong>
                  Pharmacy
                </strong>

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


          {/* ================= PATIENT FIELDS ================= */}

          {userType === "patient" && (

            <>

              {/* FULL NAME */}

              <div className="input-group">

                <label>
                  Full Name
                </label>

                <input
                  type="text"
                  name="fullName"
                  placeholder="Enter your full name"
                  value={formData.fullName}
                  onChange={handleChange}
                />

              </div>


              {/* EMAIL */}

              <div className="input-group">

                <label>
                  Email
                </label>

                <input
                  type="email"
                  name="email"
                  placeholder="Enter your email"
                  value={formData.email}
                  onChange={handleChange}
                />

              </div>


              {/* PHONE */}

              <div className="input-group">

                <label>
                  Phone Number
                </label>

                <input
                  type="tel"
                  name="phone"
                  placeholder="Enter your phone number"
                  value={formData.phone}
                  onChange={handleChange}
                />

              </div>


              {/* ADDRESS */}

              <div className="input-group">

                <label>
                  Address
                </label>

                <input
                  type="text"
                  name="address"
                  placeholder="Enter your address"
                  value={formData.address}
                  onChange={handleChange}
                />

              </div>


              {/* PASSWORD */}

              <div className="input-group">

                <label>
                  Password
                </label>

                <input
                  type="password"
                  name="password"
                  placeholder="Create a password"
                  value={formData.password}
                  onChange={handleChange}
                />

              </div>


              {/* CONFIRM PASSWORD */}

              <div className="input-group">

                <label>
                  Confirm Password
                </label>

                <input
                  type="password"
                  name="confirmPassword"
                  placeholder="Confirm your password"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                />

              </div>


              {/* CREATE ACCOUNT */}

              <button
                type="submit"
                className="auth-btn"
              >
                Create Account
              </button>

            </>

          )}


          {/* ================= PHARMACY ================= */}

          {userType === "pharmacy" && (

            <>

              <div className="input-group">

                <label>
                  Pharmacy Name
                </label>

                <input
                  type="text"
                  placeholder="Enter pharmacy name"
                  disabled
                />

              </div>

              <p
                style={{
                  color: "#78909a",
                  fontSize: "13px",
                  marginBottom: "20px",
                }}
              >
                Pharmacy registration will be connected
                after integrating the Pharmacy pages.
              </p>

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