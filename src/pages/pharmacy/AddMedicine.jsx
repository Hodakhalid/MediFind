import "./AddMedicine.css";

import {
  useState,
  useRef,
} from "react";

import {
  UploadCloud,
  X,
  Image as ImageIcon,
} from "lucide-react";

import {
  useNavigate,
  useParams,
} from "react-router-dom";

import { usePharmacy } from "../../context/usePharmacy";


// =====================================================
// ADD / EDIT MEDICINE
// =====================================================

export default function AddMedicine() {

  const {
    medicines,
    addMedicine,
    updateMedicine,
    pharmacyId,
  } = usePharmacy();

  const navigate = useNavigate();

  const { id } = useParams();

  const isEditMode = Boolean(id);


  // =====================================================
  // FIND EXISTING MEDICINE
  // =====================================================
  // IMPORTANT:
  // The medicine must belong to the currently
  // logged-in pharmacy.

  const existingMedicine = medicines.find(
    (medicine) =>
      medicine.id === Number(id) &&
      medicine.pharmacyId === pharmacyId
  );


  // =====================================================
  // FORM DATA
  // =====================================================

  const [formData, setFormData] = useState(() => {

    if (existingMedicine) {

      return {

        name:
          existingMedicine.name || "",

        category:
          existingMedicine.category ||
          "Pain Relief",

        activeIngredient:
          existingMedicine.activeIngredient ||
          "",

        price:
          existingMedicine.price ?? "",

        stock:
          existingMedicine.stock ?? "",

        expiryDate:
          existingMedicine.expiryDate || "",

        description:
          existingMedicine.description || "",

        image:
          existingMedicine.image || "",
      };
    }


    return {

      name: "",

      category: "Pain Relief",

      activeIngredient: "",

      price: "",

      stock: "",

      expiryDate: "",

      description: "",

      image: "",
    };

  });


  // =====================================================
  // IMAGE PREVIEW
  // =====================================================

  const [imagePreview, setImagePreview] =
    useState(
      existingMedicine?.image || ""
    );


  const fileInputRef = useRef(null);


  // =====================================================
  // HANDLE INPUT
  // =====================================================

  const handleChange = (e) => {

    const {
      name,
      value,
    } = e.target;

    setFormData((prev) => ({

      ...prev,

      [name]: value,

    }));

  };


  // =====================================================
  // IMAGE CHANGE
  // =====================================================

  const handleImageChange = (e) => {

    const file =
      e.target.files?.[0];

    if (!file) return;


    // -----------------------------------------------
    // Validate image
    // -----------------------------------------------

    if (
      !file.type.startsWith(
        "image/"
      )
    ) {

      alert(
        "Please select an image file."
      );

      return;
    }


    // -----------------------------------------------
    // Create preview
    // -----------------------------------------------

    const imageUrl =
      URL.createObjectURL(file);


    setImagePreview(
      imageUrl
    );


    setFormData((prev) => ({

      ...prev,

      image: imageUrl,

    }));

  };


  // =====================================================
  // REMOVE IMAGE
  // =====================================================

  const handleRemoveImage = () => {

    setImagePreview("");

    setFormData((prev) => ({

      ...prev,

      image: "",

    }));


    if (
      fileInputRef.current
    ) {

      fileInputRef.current.value =
        "";

    }

  };


  // =====================================================
  // SUBMIT
  // =====================================================

  const handleSubmit = (e) => {

    e.preventDefault();


    // =================================================
    // MAKE SURE PHARMACY IS LOGGED IN
    // =================================================

    if (!pharmacyId) {

      alert(
        "Please login as a pharmacy first."
      );

      return;

    }


    // =================================================
    // VALIDATE NAME
    // =================================================

    if (
      !formData.name.trim()
    ) {

      alert(
        "Please enter the medicine name."
      );

      return;

    }


    // =================================================
    // STOCK
    // =================================================

    const stockNum =
      Number(formData.stock);


    let status =
      "In Stock";


    if (
      stockNum === 0
    ) {

      status =
        "Out of Stock";

    } else if (
      stockNum <= 5
    ) {

      status =
        "Low Stock";

    }


    // =================================================
    // MEDICINE DATA
    // =================================================

    const medicineData = {

      ...formData,

      name:
        formData.name.trim(),

      activeIngredient:
        formData.activeIngredient.trim(),

      price:
        Number(formData.price),

      stock:
        stockNum,

      status,

    };


    // =================================================
    // EDIT MEDICINE
    // =================================================

    if (isEditMode) {

      // ---------------------------------------------
      // Make sure medicine exists
      // ---------------------------------------------

      if (!existingMedicine) {

        alert(
          "Medicine not found or you don't have permission to edit it."
        );

        navigate(
          "/inventory"
        );

        return;

      }


      updateMedicine(
        Number(id),
        medicineData
      );


      alert(
        "Medicine updated successfully!"
      );

    }


    // =================================================
    // ADD NEW MEDICINE
    // =================================================

    else {

      // ---------------------------------------------
      // pharmacyId is automatically added
      // inside PharmacyProvider.
      // ---------------------------------------------

      addMedicine(
        medicineData
      );


      alert(
        "Medicine added successfully!"
      );

    }


    // =================================================
    // GO BACK TO INVENTORY
    // =================================================

    navigate(
      "/inventory"
    );

  };


  // =====================================================
  // RENDER
  // =====================================================

  return (

    <div>


      {/* =================================================
          HEADER
      ================================================= */}

      <div className="page-header">

        <div>

          <h1>

            {isEditMode
              ? "Edit Medicine"
              : "Add New Medicine"}

          </h1>


          <p>

            {isEditMode

              ? "Update medicine information and stock details"

              : "Fill in the details to list a new item in pharmacy inventory"

            }

          </p>

        </div>

      </div>


      {/* =================================================
          FORM
      ================================================= */}

      <form
        onSubmit={handleSubmit}
        className="form-layout"
      >


        {/* =================================================
            LEFT CARD
        ================================================= */}

        <div className="form-card">


          {/* =================================================
              MEDICINE NAME
          ================================================= */}

          <div className="form-group">

            <label className="form-label">

              Medicine Name *

            </label>


            <input
              required
              name="name"
              type="text"
              placeholder="e.g. Panadol Extra"
              value={
                formData.name
              }
              onChange={
                handleChange
              }
              className="form-input"
            />

          </div>


          {/* =================================================
              CATEGORY + ACTIVE INGREDIENT
          ================================================= */}

          <div className="form-row">


            {/* CATEGORY */}

            <div className="form-group">

              <label className="form-label">

                Category *

              </label>


              <select
                name="category"
                value={
                  formData.category
                }
                onChange={
                  handleChange
                }
                className="form-select"
              >

                <option>
                  Pain Relief
                </option>

                <option>
                  Antibiotic
                </option>

                <option>
                  Nasal Care
                </option>

                <option>
                  Digestive
                </option>

              </select>

            </div>


            {/* ACTIVE INGREDIENT */}

            <div className="form-group">

              <label className="form-label">

                Active Ingredient

              </label>


              <input
                name="activeIngredient"
                type="text"
                placeholder="e.g. Paracetamol"
                value={
                  formData.activeIngredient
                }
                onChange={
                  handleChange
                }
                className="form-input"
              />

            </div>

          </div>


          {/* =================================================
              PRICE / STOCK / EXPIRY
          ================================================= */}

          <div className="form-row-three">


            {/* PRICE */}

            <div className="form-group">

              <label className="form-label">

                Price (EGP) *

              </label>


              <input
                required
                name="price"
                type="number"
                min="0"
                placeholder="75"
                value={
                  formData.price
                }
                onChange={
                  handleChange
                }
                className="form-input"
              />

            </div>


            {/* STOCK */}

            <div className="form-group">

              <label className="form-label">

                Quantity *

              </label>


              <input
                required
                name="stock"
                type="number"
                min="0"
                placeholder="20"
                value={
                  formData.stock
                }
                onChange={
                  handleChange
                }
                className="form-input"
              />

            </div>


            {/* EXPIRY */}

            <div className="form-group">

              <label className="form-label">

                Expiry Date

              </label>


              <input
                name="expiryDate"
                type="date"
                value={
                  formData.expiryDate
                }
                onChange={
                  handleChange
                }
                className="form-input"
              />

            </div>

          </div>


          {/* =================================================
              DESCRIPTION
          ================================================= */}

          <div className="form-group">

            <label className="form-label">

              Description (Optional)

            </label>


            <textarea
              name="description"
              rows="4"
              placeholder="Enter Description..."
              value={
                formData.description
              }
              onChange={
                handleChange
              }
              className="form-textarea"
            />

          </div>

        </div>


        {/* =================================================
            RIGHT SIDE
        ================================================= */}

        <div>


          {/* =================================================
              IMAGE CARD
          ================================================= */}

          <div className="form-card">


            <label className="form-label">

              Medicine Image

            </label>


            {/* HIDDEN FILE INPUT */}

            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={
                handleImageChange
              }
              style={{
                display:
                  "none",
              }}
            />


            {/* =================================================
                NO IMAGE
            ================================================= */}

            {!imagePreview ? (

              <div
                className="upload-box"
                onClick={() =>
                  fileInputRef.current?.click()
                }
              >

                <UploadCloud
                  size={34}
                />


                <span>

                  Drag & drop or click to upload

                </span>


                <small>

                  PNG, JPG, JPEG

                </small>

              </div>

            ) : (

              /* =================================================
                 IMAGE PREVIEW
              ================================================= */

              <div className="image-preview-box">


                <img
                  src={
                    imagePreview
                  }
                  alt={
                    formData.name ||
                    "Medicine"
                  }
                  className="medicine-image-preview"
                />


                {/* IMAGE ACTIONS */}

                <div className="image-preview-actions">


                  {/* CHANGE */}

                  <button
                    type="button"
                    className="change-image-btn"
                    onClick={() =>
                      fileInputRef.current?.click()
                    }
                  >

                    <ImageIcon
                      size={15}
                    />

                    Change Image

                  </button>


                  {/* REMOVE */}

                  <button
                    type="button"
                    className="remove-image-btn"
                    onClick={
                      handleRemoveImage
                    }
                  >

                    <X
                      size={15}
                    />

                    Remove

                  </button>

                </div>

              </div>

            )}


            {/* =================================================
                ACTIONS
            ================================================= */}

            <div className="form-actions">


              {/* CANCEL */}

              <button
                type="button"
                className="secondary-btn"
                onClick={() =>
                  navigate(
                    "/inventory"
                  )
                }
              >

                Cancel

              </button>


              {/* SUBMIT */}

              <button
                type="submit"
                className="primary-btn"
              >

                {isEditMode
                  ? "Save Changes"
                  : "Add Medicine"}

              </button>

            </div>

          </div>


          {/* =================================================
              IMPORTANT INFORMATION
          ================================================= */}

          <div className="info-card">


            <h3>

              Important Information

            </h3>


            <div className="info-item">

              <span
                className="info-dot"
              ></span>


              <p>

                Make sure the medicine name is
                correct to help patients find it easily.

              </p>

            </div>


            <div className="info-item">

              <span
                className="info-dot"
              ></span>


              <p>

                Keep your stock updated regularly.

              </p>

            </div>

          </div>

        </div>

      </form>

    </div>
  );
}
