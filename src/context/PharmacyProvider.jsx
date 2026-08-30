import { useState } from "react";
import { PharmacyContext } from "./PharmacyContext";


// =====================================================
// PHARMACY PROVIDER
// =====================================================

export function PharmacyProvider({ children }) {

  // =====================================================
  // GET CURRENT USER
  // =====================================================

  const getCurrentUser = () => {

    try {

      const savedUser =
        localStorage.getItem("medifindCurrentUser");

      if (!savedUser) {
        return null;
      }

      return JSON.parse(savedUser);

    } catch (error) {

      console.error(
        "Error reading current user:",
        error
      );

      return null;
    }
  };


  // =====================================================
  // CURRENT USER
  // =====================================================

  const currentUser = getCurrentUser();


  // =====================================================
  // CURRENT PHARMACY
  // =====================================================

  const currentPharmacy =
    currentUser?.userType === "pharmacy"
      ? currentUser
      : null;


  // =====================================================
  // CURRENT PHARMACY ID
  // =====================================================

  const pharmacyId =
    currentPharmacy?.id || null;


  // =====================================================
  // CURRENT PATIENT
  // =====================================================

  const currentPatient =
    currentUser?.userType === "patient"
      ? currentUser
      : null;


  // =====================================================
  // STORAGE KEYS
  // =====================================================

  const medicinesKey = pharmacyId
    ? `medifindMedicines_${pharmacyId}`
    : null;


  const reservationsKey = pharmacyId
    ? `medifindReservations_${pharmacyId}`
    : null;


  // =====================================================
  // LOAD MEDICINES
  // =====================================================

  const loadMedicines = () => {

    if (!pharmacyId) {
      return [];
    }

    try {

      const savedMedicines =
        localStorage.getItem(medicinesKey);

      if (savedMedicines) {

        return JSON.parse(savedMedicines);

      }

      localStorage.setItem(
        medicinesKey,
        JSON.stringify([])
      );

      return [];

    } catch (error) {

      console.error(
        "Error loading medicines:",
        error
      );

      return [];
    }
  };


  // =====================================================
  // LOAD RESERVATIONS
  // =====================================================

  const loadReservations = () => {

    if (!pharmacyId) {
      return [];
    }

    try {

      const savedReservations =
        localStorage.getItem(reservationsKey);

      if (savedReservations) {

        return JSON.parse(
          savedReservations
        );

      }

      localStorage.setItem(
        reservationsKey,
        JSON.stringify([])
      );

      return [];

    } catch (error) {

      console.error(
        "Error loading reservations:",
        error
      );

      return [];
    }
  };


  // =====================================================
  // STATE
  // =====================================================

  const [medicines, setMedicines] = useState(() => loadMedicines());

const [reservations, setReservations] = useState(() => loadReservations());

  // =====================================================
  // ADD MEDICINE
  // =====================================================

  const addMedicine = (newMedicine) => {

    if (!pharmacyId) {

      console.error(
        "Cannot add medicine: no pharmacy is logged in."
      );

      return;
    }


    const medicine = {

      ...newMedicine,

      id: Date.now(),

      pharmacyId: pharmacyId,

    };


    setMedicines((prev) => {

      const updatedMedicines = [
        ...prev,
        medicine,
      ];


      localStorage.setItem(
        medicinesKey,
        JSON.stringify(
          updatedMedicines
        )
      );


      return updatedMedicines;

    });

  };


  // =====================================================
  // UPDATE MEDICINE
  // =====================================================

  const updateMedicine = (
    id,
    updatedMedicine
  ) => {

    if (!pharmacyId) {
      return;
    }


    setMedicines((prev) => {

      const updatedMedicines =
        prev.map((medicine) => {

          if (
            medicine.id === id &&
            medicine.pharmacyId === pharmacyId
          ) {

            return {

              ...medicine,

              ...updatedMedicine,

              id: medicine.id,

              pharmacyId:
                pharmacyId,

            };

          }


          return medicine;

        });


      localStorage.setItem(
        medicinesKey,
        JSON.stringify(
          updatedMedicines
        )
      );


      return updatedMedicines;

    });

  };


  // =====================================================
  // DELETE MEDICINE
  // =====================================================

  const deleteMedicine = (id) => {

    if (!pharmacyId) {
      return;
    }


    const confirmed =
      window.confirm(
        "Are you sure you want to delete this medicine?"
      );


    if (!confirmed) {
      return;
    }


    setMedicines((prev) => {

      const updatedMedicines =
        prev.filter(
          (medicine) =>
            !(
              medicine.id === id &&
              medicine.pharmacyId ===
                pharmacyId
            )
        );


      localStorage.setItem(
        medicinesKey,
        JSON.stringify(
          updatedMedicines
        )
      );


      return updatedMedicines;

    });

  };


  // =====================================================
  // GET ALL PHARMACIES
  // =====================================================

  const getAllPharmacies = () => {

    try {

      return (
        JSON.parse(
          localStorage.getItem(
            "medifindPharmacies"
          )
        ) || []
      );

    } catch (error) {

      console.error(
        "Error loading pharmacies:",
        error
      );

      return [];

    }

  };


  // =====================================================
  // GET MEDICINES OF ONE PHARMACY
  // =====================================================

  const getPharmacyMedicines = (
    targetPharmacyId
  ) => {

    if (!targetPharmacyId) {
      return [];
    }


    try {

      const savedMedicines =
        localStorage.getItem(
          `medifindMedicines_${targetPharmacyId}`
        );


      if (!savedMedicines) {
        return [];
      }


      return JSON.parse(
        savedMedicines
      );

    } catch (error) {

      console.error(
        "Error loading pharmacy medicines:",
        error
      );

      return [];

    }

  };


  // =====================================================
  // GET ALL MEDICINES
  // =====================================================

  const getAllMedicines = () => {

    const allPharmacies =
      getAllPharmacies();


    const allMedicines = [];


    allPharmacies.forEach(
      (pharmacy) => {

        const pharmacyMedicines =
          getPharmacyMedicines(
            pharmacy.id
          );


        pharmacyMedicines.forEach(
          (medicine) => {

            allMedicines.push({

              ...medicine,

              pharmacyId:
                pharmacy.id,

              pharmacyName:
                pharmacy.pharmacyName,

              pharmacyEmail:
                pharmacy.email,

              pharmacyPhone:
                pharmacy.phone,

              pharmacyAddress:
                pharmacy.address,

              openingTime:
                pharmacy.openingTime,

              closingTime:
                pharmacy.closingTime,

            });

          }
        );

      }
    );


    return allMedicines;

  };


  // =====================================================
  // ADD RESERVATION
  // =====================================================

  const addReservation = (
    newReservation
  ) => {

    const {

      pharmacyId:
        targetPharmacyId,

      patientId,

      patientEmail,

      ...reservationData

    } = newReservation;


    // =================================================
    // VALIDATION
    // =================================================

    if (!targetPharmacyId) {

      console.error(
        "Cannot create reservation: pharmacyId is missing."
      );

      return null;

    }


    if (!patientId) {

      console.error(
        "Cannot create reservation: patientId is missing."
      );

      return null;

    }


    if (!patientEmail) {

      console.error(
        "Cannot create reservation: patientEmail is missing."
      );

      return null;

    }


    // =================================================
    // CREATE ONE SHARED RESERVATION
    // =================================================

    const reservation = {

      ...reservationData,

      id: Date.now(),

      pharmacyId:
        targetPharmacyId,

      patientId,

      patientEmail,

      patientName:
        newReservation.patientName ||
        currentPatient?.fullName ||
        "Unknown Patient",

      phone:
        newReservation.phone ||
        currentPatient?.phone ||
        "Not available",

      medicine:
        newReservation.medicine ||
        newReservation.medicineName ||
        "",

      medicineName:
        newReservation.medicine ||
        newReservation.medicineName ||
        "",

      quantity:
        Number(
          newReservation.quantity || 1
        ),

      unitPrice:
        Number(
          newReservation.unitPrice || 0
        ),

      totalPrice:
        Number(
          newReservation.totalPrice || 0
        ),

      createdAt:
        newReservation.createdAt ||
        new Date().toISOString(),

      status:
        newReservation.status ||
        "Pending",

      info:
        newReservation.info ||
        "Waiting for pharmacy confirmation",

    };


    // =================================================
    // SAVE TO PHARMACY
    // =================================================

    const pharmacyReservationsKey =
      `medifindReservations_${targetPharmacyId}`;


    try {

      const savedPharmacyReservations =
        JSON.parse(
          localStorage.getItem(
            pharmacyReservationsKey
          )
        ) || [];


      const updatedPharmacyReservations = [

        ...savedPharmacyReservations,

        reservation,

      ];


      localStorage.setItem(

        pharmacyReservationsKey,

        JSON.stringify(
          updatedPharmacyReservations
        )

      );


      // -----------------------------------------------
      // If this pharmacy is currently logged in,
      // update React state immediately.
      // -----------------------------------------------

      if (
        String(pharmacyId) ===
        String(targetPharmacyId)
      ) {

        setReservations(
          updatedPharmacyReservations
        );

      }

    } catch (error) {

      console.error(
        "Error saving pharmacy reservation:",
        error
      );

      return null;

    }


    // =================================================
    // SAVE TO PATIENT
    // =================================================

    const patientReservationsKey =
      `medifindReservations_${patientEmail}`;


    try {

      const savedPatientReservations =
        JSON.parse(
          localStorage.getItem(
            patientReservationsKey
          )
        ) || [];


      const updatedPatientReservations = [

        ...savedPatientReservations,

        reservation,

      ];


      localStorage.setItem(

        patientReservationsKey,

        JSON.stringify(
          updatedPatientReservations
        )

      );

    } catch (error) {

      console.error(
        "Error saving patient reservation:",
        error
      );

      return null;

    }


    return reservation;

  };


  // =====================================================
  // UPDATE RESERVATION STATUS
  // =====================================================

  const updateReservationStatus = (
    id,
    newStatus
  ) => {

    if (!pharmacyId) {

      console.error(
        "Cannot update reservation: no pharmacy logged in."
      );

      return false;

    }


    // =================================================
    // NORMALIZE ID
    // =================================================

    const normalizedId =
      String(id).replace("#", "");


    // =================================================
    // FIND RESERVATION
    // =================================================

    const reservation =
      reservations.find(
        (item) =>
          String(item.id).replace("#", "") ===
          normalizedId
      );


    if (!reservation) {

      console.error(
        "Reservation not found:",
        id
      );

      return false;

    }


    // =================================================
    // UPDATED TIME
    // =================================================

    const updatedAt =
      new Date().toISOString();


    // =================================================
    // UPDATE PHARMACY RESERVATIONS
    // =================================================

    const updatedReservations =
      reservations.map(
        (item) =>

          String(item.id).replace("#", "") ===
          normalizedId

            ? {

                ...item,

                status:
                  newStatus,

                updatedAt:

                  updatedAt,

                // -------------------------------------
                // Update info message depending on status
                // -------------------------------------

                info:
                  newStatus === "Rejected"
                    ? "Reservation rejected by pharmacy"
                    : newStatus === "Confirmed"
                    ? "Reservation confirmed by pharmacy"
                    : newStatus === "Ready for Pickup"
                    ? "Medicine is ready for pickup"
                    : newStatus === "Completed"
                    ? "Reservation completed"
                    : item.info,

              }

            : item
      );


    // =================================================
    // SAVE PHARMACY RESERVATIONS
    // =================================================

    localStorage.setItem(

      `medifindReservations_${pharmacyId}`,

      JSON.stringify(
        updatedReservations
      )

    );


    // =================================================
    // UPDATE PHARMACY REACT STATE
    // =================================================

    setReservations(
      updatedReservations
    );


    // =================================================
    // UPDATE PATIENT RESERVATION
    // =================================================

    if (
      reservation.patientEmail
    ) {

      const patientKey =
        `medifindReservations_${reservation.patientEmail}`;


      try {

        const patientReservations =
          JSON.parse(
            localStorage.getItem(
              patientKey
            )
          ) || [];


        const updatedPatientReservations =
          patientReservations.map(
            (item) =>

              String(item.id).replace("#", "") ===
              normalizedId

                ? {

                    ...item,

                    status:
                      newStatus,

                    updatedAt:
                      updatedAt,

                    info:
                      newStatus === "Rejected"
                        ? "Reservation rejected by pharmacy"
                        : newStatus === "Confirmed"
                        ? "Reservation confirmed by pharmacy"
                        : newStatus === "Ready for Pickup"
                        ? "Medicine is ready for pickup"
                        : newStatus === "Completed"
                        ? "Reservation completed"
                        : item.info,

                  }

                : item

          );


        localStorage.setItem(

          patientKey,

          JSON.stringify(
            updatedPatientReservations
          )

        );


        // ---------------------------------------------
        // IMPORTANT
        // ---------------------------------------------
        // Trigger a storage event manually so that
        // other components/tabs can detect the change.
        // ---------------------------------------------

        window.dispatchEvent(
          new StorageEvent(
            "storage",
            {
              key: patientKey,
              newValue:
                JSON.stringify(
                  updatedPatientReservations
                ),
            }
          )
        );


      } catch (error) {

        console.error(
          "Error updating patient reservation:",
          error
        );

      }

    }


    return true;

  };


  // =====================================================
  // PROVIDER
  // =====================================================

  return (

    <PharmacyContext.Provider
      value={{

        // ---------------------------------------------
        // CURRENT USER
        // ---------------------------------------------

        currentUser,

        currentPharmacy,

        currentPatient,

        pharmacyId,


        // ---------------------------------------------
        // PHARMACY DATA
        // ---------------------------------------------

        medicines,

        reservations,


        // ---------------------------------------------
        // MEDICINE FUNCTIONS
        // ---------------------------------------------

        addMedicine,

        updateMedicine,

        deleteMedicine,


        // ---------------------------------------------
        // PATIENT / PHARMACY DATA
        // ---------------------------------------------

        getAllPharmacies,

        getPharmacyMedicines,

        getAllMedicines,


        // ---------------------------------------------
        // RESERVATION FUNCTIONS
        // ---------------------------------------------

        addReservation,

        updateReservationStatus,

      }}
    >

      {children}

    </PharmacyContext.Provider>

  );

}
