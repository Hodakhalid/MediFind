import { useEffect, useState } from "react";
import "./Dashboard.css";

import { usePharmacy } from "../../context/usePharmacy";

import {
  Pill,
  AlertTriangle,
  ShoppingBag,
  CheckCircle,
  TrendingUp,
} from "lucide-react";

import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
} from "recharts";

import { Link } from "react-router-dom";

// ===============================
// DASHBOARD
// ===============================

export default function Dashboard() {
  const {
    medicines = [],
    reservations = [],
  } = usePharmacy();

  // ===============================
  // PHARMACY NAME
  // ===============================

  const getPharmacyName = () => {
    try {
      const currentUser = JSON.parse(
        localStorage.getItem("medifindCurrentUser")
      );

      if (
        currentUser &&
        currentUser.userType === "pharmacy" &&
        currentUser.pharmacyName
      ) {
        return currentUser.pharmacyName;
      }

      return (
        localStorage.getItem("medifindPharmacyName") ||
        "Pharmacy"
      );
    } catch {
      return (
        localStorage.getItem("medifindPharmacyName") ||
        "Pharmacy"
      );
    }
  };

  const [pharmacyName, setPharmacyName] = useState(
    getPharmacyName
  );

  // ===============================
  // WATCH PHARMACY NAME CHANGES
  // ===============================

  useEffect(() => {
    const updatePharmacyName = () => {
      setPharmacyName(getPharmacyName());
    };

    // Read latest name when Dashboard opens
    updatePharmacyName();

    // If localStorage changes from another tab
    window.addEventListener(
      "storage",
      updatePharmacyName
    );

    // If Profile changes the name in same tab
    window.addEventListener(
      "pharmacyProfileUpdated",
      updatePharmacyName
    );

    // When returning to Dashboard
    window.addEventListener(
      "focus",
      updatePharmacyName
    );

    return () => {
      window.removeEventListener(
        "storage",
        updatePharmacyName
      );

      window.removeEventListener(
        "pharmacyProfileUpdated",
        updatePharmacyName
      );

      window.removeEventListener(
        "focus",
        updatePharmacyName
      );
    };
  }, []);

  // ===============================
  // DARK MODE
  // ===============================

  const [darkMode, setDarkMode] = useState(
    document.body.classList.contains("dark-mode")
  );

  // ===============================
  // WATCH DARK MODE CHANGES
  // ===============================

  useEffect(() => {
    const observer = new MutationObserver(() => {
      setDarkMode(
        document.body.classList.contains("dark-mode")
      );
    });

    observer.observe(document.body, {
      attributes: true,
      attributeFilter: ["class"],
    });

    return () => observer.disconnect();
  }, []);

  // ===============================
  // LOW STOCK
  // ===============================

  const lowStockCount = medicines.filter(
    (medicine) => Number(medicine.stock) <= 5
  ).length;

  // ===============================
  // PENDING RESERVATIONS
  // ===============================

  const pendingReservations = reservations.filter(
    (reservation) =>
      reservation.status === "Pending"
  ).length;

  // ===============================
  // TODAY'S PICKUPS
  // ===============================

  const today = new Date();

  const todayString =
    today.toISOString().split("T")[0];

  const todaysPickups = reservations.filter(
    (reservation) => {

      const status =
        String(
          reservation.status || ""
        ).toLowerCase();

      const reservationDate =
        reservation.date ||
        reservation.pickupDate ||
        reservation.createdAt;

      if (!reservationDate) {
        return status === "approved" ||
          status === "ready" ||
          status === "completed";
      }

      const reservationDay =
        new Date(reservationDate)
          .toISOString()
          .split("T")[0];

      return (
        reservationDay === todayString &&
        (
          status === "approved" ||
          status === "ready" ||
          status === "completed"
        )
      );
    }
  ).length;

  // ===============================
  // CHART DATA
  // ===============================

  const days = [
    "Sun",
    "Mon",
    "Tue",
    "Wed",
    "Thu",
    "Fri",
    "Sat",
  ];

  const chartData = days.map((day, index) => {

    const dayReservations =
      reservations.filter(
        (reservation) => {

          const reservationDate =
            reservation.date ||
            reservation.pickupDate ||
            reservation.createdAt;

          if (!reservationDate) {
            return false;
          }

          const date =
            new Date(reservationDate);

          if (Number.isNaN(date.getTime())) {
            return false;
          }

          return date.getDay() === index;
        }
      );

    return {
      day,
      orders: dayReservations.length,
    };
  });

  // ===============================
  // MOST REQUESTED MEDICINES
  // ===============================

  const requestedMedicines = {};

  reservations.forEach((reservation) => {

    // Support different possible medicine fields
    const medicineName =
      reservation.medicineName ||
      reservation.medicine ||
      reservation.name ||
      reservation.medicine?.name;

    if (!medicineName) {
      return;
    }

    const cleanName =
      typeof medicineName === "string"
        ? medicineName
        : medicineName?.name;

    if (!cleanName) {
      return;
    }

    if (!requestedMedicines[cleanName]) {
      requestedMedicines[cleanName] = 0;
    }

    requestedMedicines[cleanName] += 1;
  });

  const mostRequestedMedicines =
    Object.entries(requestedMedicines)
      .map(([name, orders]) => ({
        name,
        orders,
      }))
      .sort(
        (a, b) => b.orders - a.orders
      )
      .slice(0, 3);

  // ===============================
  // RENDER
  // ===============================

  return (
    <div className="dashboard">

      {/* ================================
          HEADER
      ================================= */}

      <div className="dashboard-header">

        <h1>
          Hello {pharmacyName} 👋
        </h1>

        <p>
          Here is what is happening with your store today.
        </p>

      </div>

      {/* ================================
          KPI CARDS
      ================================= */}

      <div className="kpi-grid">

        {/* TOTAL MEDICINES */}

        <div className="kpi-card one">

          <div>

            <span className="kpi-label">
              Total Medicines
            </span>

            <p className="kpi-number">
              {medicines.length}
            </p>

          </div>

          <div className="kpi-icon kpi-blue">
            <Pill size={23} />
          </div>

        </div>

        {/* LOW STOCK */}

        <div className="kpi-card two">

          <div>

            <span className="kpi-label">
              Low Stock Items
            </span>

            <p className="kpi-number">
              {lowStockCount}
            </p>

          </div>

          <div className="kpi-icon kpi-warning">
            <AlertTriangle size={23} />
          </div>

        </div>

        {/* NEW RESERVATIONS */}

        <div className="kpi-card three">

          <div>

            <span className="kpi-label">
              New Reservations
            </span>

            <p className="kpi-number">
              {pendingReservations}
            </p>

          </div>

          <div className="kpi-icon kpi-danger">
            <ShoppingBag size={23} />
          </div>

        </div>

        {/* TODAY'S PICKUPS */}

        <div className="kpi-card four">

          <div>

            <span className="kpi-label">
              Today's Pickups
            </span>

            <p className="kpi-number">
              {todaysPickups}
            </p>

          </div>

          <div className="kpi-icon kpi-success">
            <CheckCircle size={23} />
          </div>

        </div>

      </div>

      {/* ================================
          MAIN DASHBOARD
      ================================= */}

      <div className="dashboard-grid">

        {/* ================================
            LEFT SIDE
        ================================= */}

        <div className="dashboard-left">

          {/* RESERVATIONS OVERVIEW */}

          <div className="card">

            <div className="card-header">

              <h2 className="card-title">
                Reservations Overview
              </h2>

              <span className="trend">
                <TrendingUp size={15} />

                {reservations.length > 0
                  ? `${reservations.length} total`
                  : "No reservations yet"}
              </span>

            </div>

            {/* CHART */}

            <div className="chart-box">

              <ResponsiveContainer
                width="100%"
                height="100%"
              >

                <AreaChart
                  data={chartData}
                >

                  <defs>

                    <linearGradient
                      id="ordersGradient"
                      x1="0"
                      y1="0"
                      x2="0"
                      y2="1"
                    >

                      <stop
                        offset="5%"
                        stopColor={
                          darkMode
                            ? "#A8DEB5"
                            : "#102D20"
                        }
                        stopOpacity={
                          darkMode
                            ? 0.45
                            : 0.22
                        }
                      />

                      <stop
                        offset="95%"
                        stopColor={
                          darkMode
                            ? "#A8DEB5"
                            : "#102D20"
                        }
                        stopOpacity={
                          darkMode
                            ? 0.12
                            : 0
                        }
                      />

                    </linearGradient>

                  </defs>

                  <XAxis
                    dataKey="day"
                    stroke={
                      darkMode
                        ? "#D5E2DA"
                        : "#94a3b8"
                    }
                    fontSize={11}
                    tickLine={false}
                    axisLine={false}
                  />

                  <YAxis
                    stroke={
                      darkMode
                        ? "#D5E2DA"
                        : "#94a3b8"
                    }
                    fontSize={11}
                    tickLine={false}
                    axisLine={false}
                    allowDecimals={false}
                  />

                  <Tooltip
                    contentStyle={{
                      backgroundColor:
                        darkMode
                          ? "#34423A"
                          : "#FFFDF7",

                      border:
                        darkMode
                          ? "1px solid #687A70"
                          : "1px solid #E5DED0",

                      borderRadius:
                        "10px",

                      color:
                        darkMode
                          ? "#F7FAF8"
                          : "#34483C",
                    }}

                    labelStyle={{
                      color:
                        darkMode
                          ? "#F7FAF8"
                          : "#34483C",
                    }}

                    itemStyle={{
                      color:
                        darkMode
                          ? "#8BC79A"
                          : "#0d7948",
                    }}
                  />

                  <Area
                    type="monotone"
                    dataKey="orders"

                    stroke={
                      darkMode
                        ? "#A8DEB5"
                        : "#0d7948"
                    }

                    strokeWidth={3}

                    fill="url(#ordersGradient)"

                    dot={{
                      r: 3,

                      fill:
                        darkMode
                          ? "#8BC79A"
                          : "#0d7948",

                      strokeWidth: 0,
                    }}

                    activeDot={{
                      r: 5,

                      fill:
                        darkMode
                          ? "#A8D5B3"
                          : "#0d7948",
                    }}
                  />

                </AreaChart>

              </ResponsiveContainer>

            </div>

          </div>

          {/* PENDING RESERVATIONS */}

          <div className="pending-box">

            <div className="pending-info">

              <div className="pending-icon">
                <ShoppingBag size={18} />
              </div>

              <div>

                <h3>
                  Pending Reservations
                </h3>

                <p>
                  Waiting for pharmacy approval
                </p>

              </div>

            </div>

            <div className="pending-number">
              {pendingReservations}
            </div>

            <Link
              to="/pharmacy/reservations"
              className="pending-button"
            >
              View Reservations
            </Link>

          </div>

        </div>

        {/* ================================
            RIGHT SIDE
        ================================= */}

        <div className="requested-card">

          {/* HEADER */}

          <div className="requested-header">

            <div>

              <h2>
                Most Requested Medicines
              </h2>

              <p>
                Most requested medicines by patients
              </p>

            </div>

          </div>

          {/* MEDICINES */}

          <div className="requested-list">

            {mostRequestedMedicines.length === 0 ? (

              <div className="requested-empty">

                <div className="medicine-icon">
                  <Pill size={18} />
                </div>

                <div>

                  <h3>
                    No medicines requested yet
                  </h3>

                  <span>
                    Your requested medicines will appear here.
                  </span>

                </div>

              </div>

            ) : (

              mostRequestedMedicines.map(
                (medicine) => (

                  <div
                    className="requested-item"
                    key={medicine.name}
                  >

                    <div className="medicine-info">

                      <div className="medicine-icon">
                        <Pill size={18} />
                      </div>

                      <div>

                        <h3>
                          {medicine.name}
                        </h3>

                        <span>
                          Medicine
                        </span>

                      </div>

                    </div>

                    <div className="order-count">

                      <strong>
                        {medicine.orders}
                      </strong>

                      <span>
                        orders
                      </span>

                    </div>

                  </div>

                )
              )

            )}

          </div>

          {/* VIEW ALL */}

          {mostRequestedMedicines.length > 0 && (
            <Link
              to="/pharmacy/most-requested"
              className="view-all"
            >
              View All
            </Link>
          )}

        </div>

      </div>

    </div>
  );
}
