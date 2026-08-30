import { useEffect, useState } from "react";

import {
  Bell,
  Package,
  ShoppingBag,
  ShieldCheck,
  Lock,
  Moon,
  Sun,
  Mail,
  LogOut,
  Save,
  X,
  Eye,
  EyeOff,
  KeyRound,
} from "lucide-react";


export default function Settings() {

  // ==========================================
  // NOTIFICATIONS
  // ==========================================

  const [notifications, setNotifications] =
    useState({

      newReservations: true,

      lowStock: true,

      reservationUpdates: true,

      emailNotifications: false,

    });


  // ==========================================
  // DARK MODE
  // ==========================================

  const [darkMode, setDarkMode] = useState(() => {

    const savedMode =
      localStorage.getItem("darkMode");


    if (savedMode !== null) {

      return savedMode === "true";

    }


    return document.body.classList.contains(
      "dark-mode"
    );

  });


  // ==========================================
  // TWO FACTOR
  // ==========================================

  const [twoFactor, setTwoFactor] =
    useState(false);


  // ==========================================
  // PASSWORD MODAL
  // ==========================================

  const [showPasswordModal, setShowPasswordModal] =
    useState(false);


  const [passwords, setPasswords] =
    useState({

      current: "",

      newPassword: "",

      confirm: "",

    });


  const [showPasswords, setShowPasswords] =
    useState({

      current: false,

      newPassword: false,

      confirm: false,

    });


  // ==========================================
  // APPLY DARK MODE
  // ==========================================

  useEffect(() => {

    if (darkMode) {

      document.body.classList.add(
        "dark-mode"
      );

      localStorage.setItem(
        "darkMode",
        "true"
      );

    } else {

      document.body.classList.remove(
        "dark-mode"
      );

      localStorage.setItem(
        "darkMode",
        "false"
      );

    }

  }, [darkMode]);


  // ==========================================
  // NOTIFICATION CHANGE
  // ==========================================

  const handleNotificationChange = (name) => {

    setNotifications((prev) => ({

      ...prev,

      [name]: !prev[name],

    }));

  };


  // ==========================================
  // SAVE SETTINGS
  // ==========================================

  const handleSave = () => {

    alert(
      "Settings saved successfully!"
    );

  };


  // ==========================================
  // PASSWORD CHANGE
  // ==========================================

  const handlePasswordChange = (e) => {

    const {
      name,
      value,
    } = e.target;


    setPasswords((prev) => ({

      ...prev,

      [name]: value,

    }));

  };


  // ==========================================
  // PASSWORD VISIBILITY
  // ==========================================

  const togglePasswordVisibility = (
    field
  ) => {

    setShowPasswords((prev) => ({

      ...prev,

      [field]: !prev[field],

    }));

  };


  // ==========================================
  // CHANGE PASSWORD
  // ==========================================

  const handleChangePassword = (e) => {

    e.preventDefault();


    if (
      !passwords.current ||
      !passwords.newPassword ||
      !passwords.confirm
    ) {

      alert(
        "Please fill in all fields."
      );

      return;

    }


    if (
      passwords.newPassword.length < 6
    ) {

      alert(
        "New password must be at least 6 characters."
      );

      return;

    }


    if (
      passwords.newPassword !==
      passwords.confirm
    ) {

      alert(
        "New passwords do not match."
      );

      return;

    }


    // Save password

    localStorage.setItem(
      "pharmacyPassword",
      passwords.newPassword
    );


    alert(
      "Password changed successfully!"
    );


    setPasswords({

      current: "",

      newPassword: "",

      confirm: "",

    });


    setShowPasswordModal(false);

  };


  // ==========================================
  // CLOSE PASSWORD MODAL
  // ==========================================

  const closePasswordModal = () => {

    setShowPasswordModal(false);


    setPasswords({

      current: "",

      newPassword: "",

      confirm: "",

    });

  };


  return (

    <div>

      {/* ==================================
          PAGE HEADER
      ================================== */}

      <div className="page-header">

        <div>

          <h1>
            Settings
          </h1>

          <p>
            Manage your account preferences and system settings
          </p>

        </div>


        <button
          className="primary-btn"
          onClick={handleSave}
        >

          <Save size={17} />

          Save Changes

        </button>

      </div>


      <div className="settings-layout">


        {/* ==================================
            NOTIFICATIONS
        ================================== */}

        <div className="settings-card">

          <div className="settings-card-header">

            <div className="settings-icon blue">

              <Bell size={20} />

            </div>


            <div>

              <h2>
                Notifications
              </h2>

              <p>
                Choose which notifications you want to receive
              </p>

            </div>

          </div>


          <div className="settings-options">


            {/* NEW RESERVATIONS */}

            <div className="setting-row">

              <div className="setting-info">

                <div className="setting-small-icon">

                  <ShoppingBag size={17} />

                </div>


                <div>

                  <h3>
                    New Reservations
                  </h3>

                  <p>
                    Get notified when a patient makes a new reservation
                  </p>

                </div>

              </div>


              <label className="switch">

                <input
                  type="checkbox"
                  checked={
                    notifications.newReservations
                  }
                  onChange={() =>
                    handleNotificationChange(
                      "newReservations"
                    )
                  }
                />

                <span className="slider"></span>

              </label>

            </div>


            {/* LOW STOCK */}

            <div className="setting-row">

              <div className="setting-info">

                <div className="setting-small-icon">

                  <Package size={17} />

                </div>


                <div>

                  <h3>
                    Low Stock Alerts
                  </h3>

                  <p>
                    Receive alerts when medicine quantity is low
                  </p>

                </div>

              </div>


              <label className="switch">

                <input
                  type="checkbox"
                  checked={
                    notifications.lowStock
                  }
                  onChange={() =>
                    handleNotificationChange(
                      "lowStock"
                    )
                  }
                />

                <span className="slider"></span>

              </label>

            </div>


            {/* RESERVATION UPDATES */}

            <div className="setting-row">

              <div className="setting-info">

                <div className="setting-small-icon">

                  <Bell size={17} />

                </div>


                <div>

                  <h3>
                    Reservation Updates
                  </h3>

                  <p>
                    Get notified when reservation status changes
                  </p>

                </div>

              </div>


              <label className="switch">

                <input
                  type="checkbox"
                  checked={
                    notifications.reservationUpdates
                  }
                  onChange={() =>
                    handleNotificationChange(
                      "reservationUpdates"
                    )
                  }
                />

                <span className="slider"></span>

              </label>

            </div>


            {/* EMAIL */}

            <div className="setting-row">

              <div className="setting-info">

                <div className="setting-small-icon">

                  <Mail size={17} />

                </div>


                <div>

                  <h3>
                    Email Notifications
                  </h3>

                  <p>
                    Receive important updates by email
                  </p>

                </div>

              </div>


              <label className="switch">

                <input
                  type="checkbox"
                  checked={
                    notifications.emailNotifications
                  }
                  onChange={() =>
                    handleNotificationChange(
                      "emailNotifications"
                    )
                  }
                />

                <span className="slider"></span>

              </label>

            </div>

          </div>

        </div>


        {/* ==================================
            APPEARANCE
        ================================== */}

        <div className="settings-card">

          <div className="settings-card-header">

            <div className="settings-icon purple">

              {darkMode ? (
                <Moon size={20} />
              ) : (
                <Sun size={20} />
              )}

            </div>


            <div>

              <h2>
                Appearance
              </h2>

              <p>
                Customize how Medifind looks
              </p>

            </div>

          </div>


          <div className="appearance-options">


            {/* LIGHT */}

            <button
              type="button"
              className={
                !darkMode
                  ? "appearance-option active"
                  : "appearance-option"
              }
              onClick={() =>
                setDarkMode(false)
              }
            >

              <Sun size={20} />


              <div>

                <strong>
                  Light Mode
                </strong>

                <span>
                  Use the default light theme
                </span>

              </div>

            </button>


            {/* DARK */}

            <button
              type="button"
              className={
                darkMode
                  ? "appearance-option active"
                  : "appearance-option"
              }
              onClick={() =>
                setDarkMode(true)
              }
            >

              <Moon size={20} />


              <div>

                <strong>
                  Dark Mode
                </strong>

                <span>
                  Use a darker theme
                </span>

              </div>

            </button>

          </div>

        </div>


        {/* ==================================
            SECURITY
        ================================== */}

        <div className="settings-card">

          <div className="settings-card-header">

            <div className="settings-icon green">

              <ShieldCheck size={20} />

            </div>


            <div>

              <h2>
                Security
              </h2>

              <p>
                Manage your account security
              </p>

            </div>

          </div>


          <div className="security-options">


            {/* PASSWORD */}

            <div className="security-row">

              <div className="setting-info">

                <div className="setting-small-icon">

                  <Lock size={17} />

                </div>


                <div>

                  <h3>
                    Change Password
                  </h3>

                  <p>
                    Update your account password
                  </p>

                </div>

              </div>


              <button
                type="button"
                className="secondary-btn"
                onClick={() =>
                  setShowPasswordModal(true)
                }
              >

                Change Password

              </button>

            </div>


            {/* TWO FACTOR */}

            <div className="security-row">

              <div className="setting-info">

                <div className="setting-small-icon">

                  <ShieldCheck size={17} />

                </div>


                <div>

                  <h3>
                    Two-Factor Authentication
                  </h3>

                  <p>
                    Add an extra layer of security
                  </p>

                </div>

              </div>


              <label className="switch">

                <input
                  type="checkbox"
                  checked={twoFactor}
                  onChange={() =>
                    setTwoFactor(
                      !twoFactor
                    )
                  }
                />

                <span className="slider"></span>

              </label>

            </div>

          </div>

        </div>


        {/* ==================================
            ACCOUNT
        ================================== */}

        <div className="settings-card">

          <div className="settings-card-header">

            <div className="settings-icon red">

              <LogOut size={20} />

            </div>


            <div>

              <h2>
                Account
              </h2>

              <p>
                Manage your account
              </p>

            </div>

          </div>


          <div className="account-row">

            <div>

              <h3>
                Logout
              </h3>

              <p>
                Sign out from your Medifind account
              </p>

            </div>


            <button
              type="button"
              className="logout-settings-btn"
            >

              <LogOut size={16} />

              Logout

            </button>

          </div>

        </div>

      </div>


      {/* ==================================
          PASSWORD MODAL
      ================================== */}

      {showPasswordModal && (

        <div
          className="password-modal-overlay"
          onClick={closePasswordModal}
        >

          <div
            className="password-modal"
            onClick={(e) =>
              e.stopPropagation()
            }
          >


            {/* HEADER */}

            <div className="password-modal-header">

              <div className="password-modal-title">

                <div className="password-modal-icon">

                  <KeyRound size={21} />

                </div>


                <div>

                  <h2>
                    Change Password
                  </h2>

                  <p>
                    Update your account password
                  </p>

                </div>

              </div>


              <button
                type="button"
                className="password-close-btn"
                onClick={closePasswordModal}
              >

                <X size={19} />

              </button>

            </div>


            {/* FORM */}

            <form
              className="password-form"
              onSubmit={handleChangePassword}
            >


              {/* CURRENT */}

              <div className="password-form-group">

                <label>
                  Current Password
                </label>


                <div className="password-input-wrapper">

                  <input
                    type={
                      showPasswords.current
                        ? "text"
                        : "password"
                    }
                    name="current"
                    value={
                      passwords.current
                    }
                    onChange={
                      handlePasswordChange
                    }
                    placeholder="Enter current password"
                  />


                  <button
                    type="button"
                    className="password-eye-btn"
                    onClick={() =>
                      togglePasswordVisibility(
                        "current"
                      )
                    }
                  >

                    {showPasswords.current ? (
                      <EyeOff size={17} />
                    ) : (
                      <Eye size={17} />
                    )}

                  </button>

                </div>

              </div>


              {/* NEW */}

              <div className="password-form-group">

                <label>
                  New Password
                </label>


                <div className="password-input-wrapper">

                  <input
                    type={
                      showPasswords.newPassword
                        ? "text"
                        : "password"
                    }
                    name="newPassword"
                    value={
                      passwords.newPassword
                    }
                    onChange={
                      handlePasswordChange
                    }
                    placeholder="Enter new password"
                  />


                  <button
                    type="button"
                    className="password-eye-btn"
                    onClick={() =>
                      togglePasswordVisibility(
                        "newPassword"
                      )
                    }
                  >

                    {showPasswords.newPassword ? (
                      <EyeOff size={17} />
                    ) : (
                      <Eye size={17} />
                    )}

                  </button>

                </div>

              </div>


              {/* CONFIRM */}

              <div className="password-form-group">

                <label>
                  Confirm New Password
                </label>


                <div className="password-input-wrapper">

                  <input
                    type={
                      showPasswords.confirm
                        ? "text"
                        : "password"
                    }
                    name="confirm"
                    value={
                      passwords.confirm
                    }
                    onChange={
                      handlePasswordChange
                    }
                    placeholder="Confirm new password"
                  />


                  <button
                    type="button"
                    className="password-eye-btn"
                    onClick={() =>
                      togglePasswordVisibility(
                        "confirm"
                      )
                    }
                  >

                    {showPasswords.confirm ? (
                      <EyeOff size={17} />
                    ) : (
                      <Eye size={17} />
                    )}

                  </button>

                </div>

              </div>


              {/* ACTIONS */}

              <div className="password-modal-actions">

                <button
                  type="button"
                  className="password-cancel-btn"
                  onClick={
                    closePasswordModal
                  }
                >
                  Cancel
                </button>


                <button
                  type="submit"
                  className="password-change-btn"
                >

                  <Lock size={16} />

                  Change Password

                </button>

              </div>

            </form>

          </div>

        </div>

      )}

    </div>

  );
}