import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Auth.css";

function Login() {

  const navigate = useNavigate();


  // ==============================
  // FORM DATA
  // ==============================

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [error, setError] = useState("");

  const [rememberMe, setRememberMe] = useState(false);


  // ==============================
  // HANDLE LOGIN
  // ==============================

  const handleSubmit = (e) => {

    e.preventDefault();

    setError("");


    // ==============================
    // VALIDATION
    // ==============================

    if (!email.trim() || !password) {

      setError(
        "Please enter your email and password."
      );

      return;
    }


    // ==============================
    // GET REGISTERED USERS
    // ==============================

    const savedUsers =
  JSON.parse(
    localStorage.getItem("medifindPatients")
  ) || [];


    // ==============================
    // FIND USER
    // ==============================

    const user = savedUsers.find(
      (user) =>
        user.email.toLowerCase() ===
          email.trim().toLowerCase() &&
        user.password === password
    );


    // ==============================
    // INVALID LOGIN
    // ==============================

    if (!user) {

      setError(
        "Invalid email or password."
      );

      return;
    }


    // ==============================
    // CHECK USER TYPE
    // ==============================

    if (user.userType !== "patient") {

      setError(
        "This account is not a patient account."
      );

      return;
    }


    // ==============================
    // SAVE CURRENT USER
    // ==============================

    localStorage.setItem(
  "currentPatient",
  JSON.stringify(user)
);

    // ==============================
    // REMEMBER ME
    // ==============================

    if (rememberMe) {

      localStorage.setItem(
        "medifindRememberMe",
        "true"
      );

    } else {

      localStorage.removeItem(
        "medifindRememberMe"
      );

    }


    // ==============================
    // GO TO PATIENT HOME
    // ==============================

    navigate("/patient");

  };


  return (

    <div className="auth-page">

      <div className="auth-card">


        {/* ================= LOGO ================= */}

        <div className="auth-logo">
          Medi<span>Find</span>
        </div>


        {/* ================= HEADER ================= */}

        <h1>
          Welcome Back!
        </h1>

        <p className="auth-subtitle">
          Login to continue using MediFind
        </p>


        {/* ================= ERROR ================= */}

        {error && (

          <p
            style={{
              color: "#d9534f",
              fontSize: "13px",
              marginBottom: "15px",
              fontWeight: "600",
            }}
          >
            {error}
          </p>

        )}


        {/* ================= FORM ================= */}

        <form onSubmit={handleSubmit}>


          {/* ================= EMAIL ================= */}

          <div className="input-group">

            <label>
              Email
            </label>

            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => {

                setEmail(e.target.value);

                setError("");

              }}
            />

          </div>


          {/* ================= PASSWORD ================= */}

          <div className="input-group">

            <label>
              Password
            </label>

            <input
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => {

                setPassword(e.target.value);

                setError("");

              }}
            />

          </div>


          {/* ================= OPTIONS ================= */}

          <div className="auth-options">


            <label className="remember">

              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) =>
                  setRememberMe(
                    e.target.checked
                  )
                }
              />

              Remember me

            </label>


            <a
              href="#"
              onClick={(e) =>
                e.preventDefault()
              }
            >
              Forgot Password?
            </a>

          </div>


          {/* ================= LOGIN ================= */}

          <button
            type="submit"
            className="auth-btn"
          >
            Login
          </button>

        </form>


        {/* ================= SIGN UP ================= */}

        <p className="auth-switch">

          Don't have an account?

          <Link to="/signup">
            {" "}Sign Up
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

export default Login;