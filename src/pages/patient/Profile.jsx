import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import PatientNavbar from "../../components/PatientNavbar";
import PatientBottomNav from "../../components/PatientBottomNav";
import "./Profile.css";

function Profile() {

  const navigate = useNavigate();


  // ==============================
  // CURRENT PATIENT
  // ==============================

  const [profile, setProfile] = useState(() => {

    const currentPatient = JSON.parse(
      localStorage.getItem("currentPatient")
    );

    if (!currentPatient) {

      return {
        id: "",
        fullName: "",
        email: "",
        phone: "",
        address: "",
      };

    }

    return currentPatient;

  });


  const [isEditing, setIsEditing] = useState(false);

  const [editProfile, setEditProfile] = useState(profile);


  // ==============================
  // EDIT PROFILE
  // ==============================

  const handleChange = (e) => {

    const { name, value } = e.target;

    setEditProfile((prev) => ({
      ...prev,
      [name]: value,
    }));

  };


  // ==============================
  // SAVE PROFILE
  // ==============================

  const handleSave = () => {

    // Update current patient

    setProfile(editProfile);


    localStorage.setItem(
      "currentPatient",
      JSON.stringify(editProfile)
    );


    // ==============================
    // UPDATE USER INSIDE PATIENTS
    // ==============================

    const savedPatients =
      JSON.parse(
        localStorage.getItem("medifindPatients")
      ) || [];


    const updatedPatients = savedPatients.map(
      (patient) => {

        if (patient.id === editProfile.id) {

          return {
            ...patient,
            fullName: editProfile.fullName,
            email: editProfile.email,
            phone: editProfile.phone,
            address: editProfile.address,
          };

        }

        return patient;

      }
    );


    localStorage.setItem(
      "medifindPatients",
      JSON.stringify(updatedPatients)
    );


    setIsEditing(false);

  };


  // ==============================
  // CANCEL EDIT
  // ==============================

  const handleCancel = () => {

    setEditProfile(profile);

    setIsEditing(false);

  };


  // ==============================
  // LOGOUT
  // ==============================

  const handleLogout = () => {

    localStorage.removeItem(
      "currentPatient"
    );

    navigate("/login");

  };


  // ==============================
  // USER NAME
  // ==============================

  const userName =
    profile.fullName ||
    "Patient";


  return (

    <div className="profile-page">


      <PatientNavbar />


      <main className="profile-main">


        {/* ================= HEADER ================= */}

        <section className="profile-header">

          <div className="profile-avatar">

            {userName.charAt(0).toUpperCase()}

          </div>


          <div className="profile-header-info">

            <h1>
              {userName}
            </h1>

            <p>
              Patient
            </p>

          </div>


          <button
            className="edit-profile-button"
            onClick={() => {

              setEditProfile(profile);

              setIsEditing(true);

            }}
          >

            <i className="fa-solid fa-pen"></i>

            Edit

          </button>

        </section>


        {/* ================= PERSONAL INFO ================= */}

        <section className="profile-card">

          <div className="profile-card-header">

            <h2>
              Personal Information
            </h2>

          </div>


          {!isEditing ? (

            <div className="profile-info-list">


              {/* FULL NAME */}

              <div className="profile-info-item">

                <span className="profile-info-icon">

                  <i className="fa-regular fa-user"></i>

                </span>

                <div>

                  <small>
                    Full Name
                  </small>

                  <p>
                    {profile.fullName || "Not available"}
                  </p>

                </div>

              </div>


              {/* EMAIL */}

              <div className="profile-info-item">

                <span className="profile-info-icon">

                  <i className="fa-regular fa-envelope"></i>

                </span>

                <div>

                  <small>
                    Email
                  </small>

                  <p>
                    {profile.email || "Not available"}
                  </p>

                </div>

              </div>


              {/* PHONE */}

              <div className="profile-info-item">

                <span className="profile-info-icon">

                  <i className="fa-solid fa-phone"></i>

                </span>

                <div>

                  <small>
                    Phone
                  </small>

                  <p>
                    {profile.phone || "Not available"}
                  </p>

                </div>

              </div>


              {/* ADDRESS */}

              <div className="profile-info-item">

                <span className="profile-info-icon">

                  <i className="fa-solid fa-location-dot"></i>

                </span>

                <div>

                  <small>
                    Address
                  </small>

                  <p>
                    {profile.address || "Not available"}
                  </p>

                </div>

              </div>


            </div>

          ) : (


            /* ================= EDIT FORM ================= */

            <div className="profile-edit-form">


              {/* FULL NAME */}

              <label>

                Full Name

                <input
                  type="text"
                  name="fullName"
                  value={editProfile.fullName || ""}
                  onChange={handleChange}
                />

              </label>


              {/* EMAIL */}

              <label>

                Email

                <input
                  type="email"
                  name="email"
                  value={editProfile.email || ""}
                  onChange={handleChange}
                />

              </label>


              {/* PHONE */}

              <label>

                Phone

                <input
                  type="text"
                  name="phone"
                  value={editProfile.phone || ""}
                  onChange={handleChange}
                />

              </label>


              {/* ADDRESS */}

              <label>

                Address

                <input
                  type="text"
                  name="address"
                  value={editProfile.address || ""}
                  onChange={handleChange}
                />

              </label>


              {/* BUTTONS */}

              <div className="edit-actions">

                <button
                  type="button"
                  className="cancel-edit"
                  onClick={handleCancel}
                >
                  Cancel
                </button>


                <button
                  type="button"
                  className="save-profile"
                  onClick={handleSave}
                >
                  Save Changes
                </button>

              </div>


            </div>

          )}

        </section>


        {/* ================= QUICK LINKS ================= */}

        <section className="profile-card">

          <h2 className="profile-section-title">
            My Activity
          </h2>


          <Link
            to="/patient/favorites"
            className="profile-link-card"
          >

            <div className="profile-link-icon favorite">

              <i className="fa-regular fa-heart"></i>

            </div>

            <div>

              <h3>
                My Favorites
              </h3>

              <p>
                View your saved medicines
              </p>

            </div>

            <span>
              ›
            </span>

          </Link>


          <Link
            to="/patient/reservations"
            className="profile-link-card"
          >

            <div className="profile-link-icon reservation">

              <i className="fa-regular fa-calendar-days"></i>

            </div>

            <div>

              <h3>
                My Reservations
              </h3>

              <p>
                Track your medicine reservations
              </p>

            </div>

            <span>
              ›
            </span>

          </Link>

        </section>


        {/* ================= ACCOUNT ================= */}

        <section className="profile-card">

          <h2 className="profile-section-title">
            Account
          </h2>


          <button className="profile-setting">

            <div className="profile-setting-icon">

              <i className="fa-regular fa-bell"></i>

            </div>

            <div>

              <h3>
                Notifications
              </h3>

              <p>
                Manage your notifications
              </p>

            </div>

            <span>
              ›
            </span>

          </button>


          <button className="profile-setting">

            <div className="profile-setting-icon">

              <i className="fa-solid fa-lock"></i>

            </div>

            <div>

              <h3>
                Privacy & Security
              </h3>

              <p>
                Manage your account security
              </p>

            </div>

            <span>
              ›
            </span>

          </button>

        </section>


        {/* ================= LOGOUT ================= */}

        <button
          onClick={handleLogout}
          className="logout-button"
        >

          <i className="fa-solid fa-right-from-bracket"></i>

          Logout

        </button>


        <p className="profile-footer">
          MediFind · Your medicine, made easier.
        </p>


      </main>


      <PatientBottomNav />

    </div>

  );

}

export default Profile;