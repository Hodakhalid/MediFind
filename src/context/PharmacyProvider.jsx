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

      // -----------------------------------------------
      // NEW PHARMACY
      // -----------------------------------------------
      // A new pharmacy starts with ZERO medicines.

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

      // -----------------------------------------------
      // NEW PHARMACY
      // -----------------------------------------------
      // A new pharmacy starts with ZERO reservations.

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

  const [medicines, setMedicines] =
    useState(loadMedicines);


  const [reservations, setReservations] =
    useState(loadReservations);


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

      // IMPORTANT
      // Connect medicine to its pharmacy.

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
  // Used by the PATIENT side.
  //
  // This gets every pharmacy registered
  // in SignUp.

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
  // Used by the PATIENT Find Medicine page.
  //
  // It loops through ALL registered pharmacies
  // and gets the medicines added by each one.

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
  //
  // This function is called from the PATIENT side.
  //
  // The reservation is saved in TWO places:
  //
  // 1. Patient reservations
  //
  // 2. Pharmacy reservations
  //
  // So both sides can see the SAME reservation.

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


    // -----------------------------------------------
    // VALIDATION
    // -----------------------------------------------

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


    // =================================================
    // CREATE RESERVATION ID
    // =================================================

    const reservation = {

      ...reservationData,

      id: Date.now(),

      pharmacyId:
        targetPharmacyId,

      patientId,

      patientEmail:
        patientEmail || "",

      status:
        reservationData.status ||
        "Pending",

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


      const updatedPharmacyReservations =
        [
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
      // If current logged-in user is this pharmacy,
      // update React state immediately.
      // -----------------------------------------------

      if (
        pharmacyId ===
        targetPharmacyId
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


      const updatedPatientReservations =
        [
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

    }


    return reservation;

  };


  // =====================================================
  // UPDATE RESERVATION STATUS
  // =====================================================
  //
  // Pharmacy changes:
  //
  // Pending → Confirmed
  // Pending → Cancelled
  // Confirmed → Completed
  //
  // We update BOTH:
  //
  // Pharmacy storage
  // Patient storage

  const updateReservationStatus = (
    id,
    newStatus
  ) => {

    if (!pharmacyId) {
      return;
    }


    setReservations((prev) => {

      const reservation =
        prev.find(
          (item) =>
            item.id === id
        );


      if (!reservation) {
        return prev;
      }


      // =================================================
      // UPDATE PHARMACY RESERVATIONS
      // =================================================

      const updatedReservations =
        prev.map(
          (item) =>
            item.id === id
              ? {
                  ...item,
                  status:
                    newStatus,
                }
              : item
        );


      localStorage.setItem(
        `medifindReservations_${pharmacyId}`,
        JSON.stringify(
          updatedReservations
        )
      );


      // =================================================
      // UPDATE PATIENT RESERVATIONS
      // =================================================

      if (reservation.patientEmail) {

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
                item.id === id
                  ? {
                      ...item,
                      status:
                        newStatus,
                    }
                  : item
            );


          localStorage.setItem(
            patientKey,
            JSON.stringify(
              updatedPatientReservations
            )
          );

        } catch (error) {

          console.error(
            "Error updating patient reservation:",
            error
          );

        }

      }


      return updatedReservations;

    });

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
