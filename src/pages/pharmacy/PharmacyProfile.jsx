import { useState, useRef } from "react";
import "../../pharmacy-global.css";

import {
  MapPin,
  Clock,
  CheckCircle2,
  UploadCloud,
  Image as ImageIcon,
  X,
} from "lucide-react";

// ===============================
// GET CURRENT PHARMACY
// ===============================

const getCurrentPharmacy = () => {
  try {
    const currentUser = JSON.parse(
      localStorage.getItem("medifindCurrentUser")
    );

    if (
      currentUser &&
      currentUser.userType === "pharmacy"
    ) {
      return currentUser;
    }

    return null;
  } catch (error) {
    console.error(
      "Error reading current pharmacy:",
      error
    );

    return null;
  }
};

// ===============================
// GET PROFILE STORAGE KEY
// ===============================

const getProfileKey = () => {
  const currentPharmacy = getCurrentPharmacy();

  if (currentPharmacy?.id) {
    return `medifindPharmacyProfile_${currentPharmacy.id}`;
  }

  return "medifindPharmacyProfile";
};

// ===============================
// GET INITIAL PROFILE
// ===============================

const getInitialProfile = () => {
  const currentPharmacy = getCurrentPharmacy();

  if (!currentPharmacy) {
    return {
      name: "",
      owner: "",
      phone: "",
      email: "",
      address: "",
      openFrom: "",
      openTo: "",
      image: "",
    };
  }

  // =========================================
  // CHECK IF THIS PHARMACY HAS A SAVED PROFILE
  // =========================================

  try {
    const savedProfile = localStorage.getItem(
      getProfileKey()
    );

    if (savedProfile) {
      const parsedProfile =
        JSON.parse(savedProfile);

      return {
        name:
          parsedProfile.name ??
          currentPharmacy.pharmacyName ??
          "",

        owner:
          parsedProfile.owner ?? "",

        phone:
          parsedProfile.phone ??
          currentPharmacy.phone ??
          "",

        email:
          parsedProfile.email ??
          currentPharmacy.email ??
          "",

        address:
          parsedProfile.address ??
          currentPharmacy.address ??
          "",

        openFrom:
          parsedProfile.openFrom ??
          currentPharmacy.openingTime ??
          "",

        openTo:
          parsedProfile.openTo ??
          currentPharmacy.closingTime ??
          "",

        image:
          parsedProfile.image ?? "",
      };
    }
  } catch (error) {
    console.error(
      "Error reading pharmacy profile:",
      error
    );
  }

  // =========================================
  // FIRST TIME PROFILE
  // GET DATA FROM SIGNUP
  // =========================================

  return {
    name:
      currentPharmacy.pharmacyName || "",

    // Owner should be EMPTY initially
    owner: "",

    phone:
      currentPharmacy.phone || "",

    email:
      currentPharmacy.email || "",

    address:
      currentPharmacy.address || "",

    openFrom:
      currentPharmacy.openingTime || "",

    openTo:
      currentPharmacy.closingTime || "",

    // Image should be EMPTY initially
    image: "",
  };
};

// ===============================
// PHARMACY PROFILE
// ===============================

export default function PharmacyProfile() {

  // ===============================
  // PROFILE DATA
  // ===============================

  const [profile, setProfile] = useState(
    getInitialProfile
  );

  // ===============================
  // IMAGE
  // ===============================

  const [image, setImage] = useState(
    () => getInitialProfile().image
  );

  // ===============================
  // FILE INPUT
  // ===============================

  const fileInputRef = useRef(null);

  // ===============================
  // HANDLE PROFILE INPUT
  // ===============================

  const handleChange = (e) => {
    const { name, value } = e.target;

    setProfile((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // ===============================
  // OPEN FILE PICKER
  // ===============================

  const handleChooseImage = () => {
    fileInputRef.current?.click();
  };

  // ===============================
  // CHANGE IMAGE
  // ===============================

  const handleImageChange = (e) => {
    const file = e.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      alert("Please select an image file.");
      return;
    }

    const reader = new FileReader();

    reader.onloadend = () => {
      setImage(reader.result);
    };

    reader.readAsDataURL(file);
  };

  // ===============================
  // REMOVE IMAGE
  // ===============================

  const handleRemoveImage = () => {
    setImage("");

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  // ===============================
  // SAVE PROFILE
  // ===============================

  const handleSave = (e) => {
    e.preventDefault();

    const currentPharmacy =
      getCurrentPharmacy();

    if (!currentPharmacy) {
      alert(
        "Pharmacy account not found. Please login again."
      );

      return;
    }

    // =========================================
    // CREATE UPDATED PROFILE
    // =========================================

    const updatedProfile = {
      ...profile,

      name: profile.name.trim(),

      owner: profile.owner.trim(),

      phone: profile.phone.trim(),

      email: profile.email.trim().toLowerCase(),

      address: profile.address.trim(),

      openFrom: profile.openFrom,

      openTo: profile.openTo,

      image: image,
    };

    // =========================================
    // SAVE PROFILE FOR THIS PHARMACY ONLY
    // =========================================

    localStorage.setItem(
      getProfileKey(),
      JSON.stringify(updatedProfile)
    );

    // =========================================
    // UPDATE CURRENT PHARMACY DATA
    // =========================================

    const updatedCurrentPharmacy = {
      ...currentPharmacy,

      pharmacyName: updatedProfile.name,

      phone: updatedProfile.phone,

      email: updatedProfile.email,

      address: updatedProfile.address,

      openingTime: updatedProfile.openFrom,

      closingTime: updatedProfile.openTo,

      owner: updatedProfile.owner,

      image: updatedProfile.image,
    };

    localStorage.setItem(
      "medifindCurrentUser",
      JSON.stringify(
        updatedCurrentPharmacy
      )
    );

    // =========================================
    // UPDATE PHARMACY NAME
    // =========================================

    localStorage.setItem(
      "medifindPharmacyName",
      updatedProfile.name
    );

    // =========================================
    // UPDATE PHARMACY IN ALL SAVED PHARMACIES
    // =========================================

    try {
      const savedPharmacies =
        JSON.parse(
          localStorage.getItem(
            "medifindPharmacies"
          )
        ) || [];

      const updatedPharmacies =
        savedPharmacies.map(
          (pharmacy) => {

            if (
              pharmacy.id ===
              currentPharmacy.id
            ) {
              return {
                ...pharmacy,

                pharmacyName:
                  updatedProfile.name,

                phone:
                  updatedProfile.phone,

                email:
                  updatedProfile.email,

                address:
                  updatedProfile.address,

                openingTime:
                  updatedProfile.openFrom,

                closingTime:
                  updatedProfile.openTo,

                owner:
                  updatedProfile.owner,

                image:
                  updatedProfile.image,
              };
            }

            return pharmacy;
          }
        );

      localStorage.setItem(
        "medifindPharmacies",
        JSON.stringify(
          updatedPharmacies
        )
      );

    } catch (error) {
      console.error(
        "Error updating pharmacies:",
        error
      );
    }

    // =========================================
    // UPDATE STATE
    // =========================================

    setProfile(updatedProfile);

    setImage(updatedProfile.image);

    // =========================================
    // NOTIFY DASHBOARD
    // =========================================

    window.dispatchEvent(
      new Event(
        "pharmacyProfileUpdated"
      )
    );

    // =========================================
    // SUCCESS MESSAGE
    // =========================================

    alert(
      "Pharmacy profile updated successfully!"
    );
  };

  // ===============================
  // RENDER
  // ===============================

  return (
    <div>

      {/* ===============================
          HEADER
      =============================== */}

      <div className="page-header">

        <div>

          <h1>
            Pharmacy Profile
          </h1>

          <p>
            Manage pharmacy information and working hours
          </p>

        </div>

      </div>

      {/* ===============================
          PROFILE LAYOUT
      =============================== */}

      <div className="profile-layout">

        {/* ===============================
            FORM
        =============================== */}

        <form
          className="form-card"
          onSubmit={handleSave}
        >

          {/* ===============================
              PHARMACY NAME
          =============================== */}

          <div className="form-group">

            <label className="form-label">
              Pharmacy Name
            </label>

            <input
              name="name"
              value={profile.name}
              onChange={handleChange}
              className="form-input"
              placeholder="Enter pharmacy name"
            />

          </div>

          {/* ===============================
              OWNER + PHONE
          =============================== */}

          <div className="form-row">

            <div className="form-group">

              <label className="form-label">
                Owner Name
              </label>

              <input
                name="owner"
                value={profile.owner}
                onChange={handleChange}
                className="form-input"
                placeholder="Enter owner name"
              />

            </div>

            <div className="form-group">

              <label className="form-label">
                Phone Number
              </label>

              <input
                name="phone"
                value={profile.phone}
                onChange={handleChange}
                className="form-input"
                placeholder="Enter phone number"
              />

            </div>

          </div>

          {/* ===============================
              EMAIL
          =============================== */}

          <div className="form-group">

            <label className="form-label">
              Email
            </label>

            <input
              name="email"
              type="email"
              value={profile.email}
              onChange={handleChange}
              className="form-input"
              placeholder="Enter email"
            />

          </div>

          {/* ===============================
              ADDRESS
          =============================== */}

          <div className="form-group">

            <label className="form-label">
              Address
            </label>

            <input
              name="address"
              value={profile.address}
              onChange={handleChange}
              className="form-input"
              placeholder="Enter pharmacy address"
            />

          </div>

          {/* ===============================
              OPENING + CLOSING TIME
          =============================== */}

          <div className="form-row">

            <div className="form-group">

              <label className="form-label">
                Opening Time
              </label>

              <input
                name="openFrom"
                type="time"
                value={profile.openFrom}
                onChange={handleChange}
                className="form-input"
              />

            </div>

            <div className="form-group">

              <label className="form-label">
                Closing Time
              </label>

              <input
                name="openTo"
                type="time"
                value={profile.openTo}
                onChange={handleChange}
                className="form-input"
              />

            </div>

          </div>

          {/* ===============================
              SAVE
          =============================== */}

          <button
            type="submit"
            className="primary-btn"
          >
            Save Changes
          </button>

        </form>

        {/* ===============================
            PROFILE PREVIEW
        =============================== */}

        <div className="profile-preview">

          {/* ===============================
              PHARMACY IMAGE
          =============================== */}

          <div className="profile-image-section">

            {/* Hidden File Input */}

            <input
              ref={fileInputRef}
              type="file"
              accept="image/png,image/jpeg,image/jpg,image/webp"
              onChange={handleImageChange}
              className="image-upload-input"
            />

            {/* ===============================
                IMAGE EXISTS
            =============================== */}

            {image ? (

              <div className="image-preview-box">

                <img
                  src={image}
                  alt="Pharmacy"
                  className="pharmacy-image"
                />

                {/* IMAGE ACTIONS */}

                <div className="image-preview-actions">

                  {/* CHANGE */}

                  <button
                    type="button"
                    className="change-image-btn"
                    onClick={handleChooseImage}
                  >

                    <ImageIcon size={15} />

                    Change Image

                  </button>

                  {/* REMOVE */}

                  <button
                    type="button"
                    className="remove-image-btn"
                    onClick={handleRemoveImage}
                  >

                    <X size={15} />

                    Remove

                  </button>

                </div>

              </div>

            ) : (

              /* ===============================
                 NO IMAGE
              =============================== */

              <div
                className="upload-box"
                onClick={handleChooseImage}
              >

                <UploadCloud size={34} />

                <span>
                  Drag & drop or click to upload
                </span>

                <small>
                  PNG, JPG, JPEG
                </small>

              </div>

            )}

          </div>

          {/* ===============================
              PHARMACY STATUS
          =============================== */}

          <div className="profile-pharmacy-status">

            <span className="profile-status-label">
              Pharmacy Status
            </span>

            <div className="profile-verified">

              <CheckCircle2 size={15} />

              <span>
                Verified Pharmacy
              </span>

            </div>

          </div>

          {/* ===============================
              PHARMACY NAME
          =============================== */}

          <h3>
            {profile.name ||
              "Your Pharmacy Name"}
          </h3>

          {/* ===============================
              ADDRESS
          =============================== */}

          <div className="preview-info">

            <MapPin size={14} />

            <span>
              {profile.address ||
                "Pharmacy address"}
            </span>

          </div>

          {/* ===============================
              WORKING HOURS
          =============================== */}

          <div className="preview-info">

            <Clock size={14} />

            <span>
              {profile.openFrom ||
                "--:--"}{" "}
              -{" "}
              {profile.openTo ||
                "--:--"}
            </span>

          </div>

        </div>

      </div>

    </div>
  );
}
