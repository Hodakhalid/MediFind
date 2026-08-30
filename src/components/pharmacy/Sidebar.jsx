import { NavLink, useNavigate } from "react-router-dom";
import logo from "../../assets/Logo.png";

import {
  LayoutDashboard,
  Pill,
  ShoppingBag,
  Star,
  User,
  Settings,
} from "lucide-react";

const navItems = [
  {
    name: "Dashboard",
    path: "/pharmacy",
    icon: LayoutDashboard,
  },
  {
    name: "Inventory",
    path: "/pharmacy/inventory",
    icon: Pill,
  },
  {
    name: "Reservations",
    path: "/pharmacy/reservations",
    icon: ShoppingBag,
  },
  {
    name: "Reviews",
    path: "/pharmacy/reviews",
    icon: Star,
  },
  {
    name: "Profile",
    path: "/pharmacy/profile",
    icon: User,
  },
  {
    name: "Settings",
    path: "/pharmacy/settings",
    icon: Settings,
  },
];

function Sidebar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    const confirmLogout = window.confirm("Are you sure you want to logout?");

    if (confirmLogout) {
      navigate("/login");
    }
  };

  return (
    <aside className="pharmacy-sidebar">
      {/* LOGO */}

      <div className="pharmacy-sidebar-logo">
        <span className="logo-icon">
          <img src={logo} alt="MediFind Logo" />
        </span>

        <div>
          <h1>
            Medi<span>Find</span>
          </h1>

          <p>Pharmacy Platform</p>
        </div>
      </div>

      {/* NAVIGATION */}

      <nav className="pharmacy-sidebar-nav">
        <p className="pharmacy-nav-title">MAIN MENU</p>

        {navItems.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.name}
              to={item.path}
              end={item.path === "/pharmacy"}
              className={({ isActive }) =>
                `pharmacy-nav-link ${isActive ? "active" : ""}`
              }
            >
              <Icon size={19} />

              <span className="col">{item.name}</span>
            </NavLink>
          );
        })}
      </nav>

      {/* STATUS */}

      <div className="pharmacy-status">
        <div className="status-header">
          <span className="status-dot"></span>

          <span>Pharmacy Online</span>
        </div>

        <p>Accepting reservations</p>
      </div>

      {/* LOGOUT */}

      <button className="pharmacy-logout" onClick={handleLogout}>
        Logout
      </button>
    </aside>
  );
}

export default Sidebar;
