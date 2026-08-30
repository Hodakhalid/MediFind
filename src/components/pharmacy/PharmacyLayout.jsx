import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";

import "../../pages/pharmacy/PharmacyLayout.css";

function PharmacyLayout() {
  return (
    <div className="pharmacy-layout">

      <Sidebar />

      <main className="pharmacy-main-content">
        <div className="pharmacy-page-container">
          <Outlet />
        </div>
      </main>

    </div>
  );}

export default PharmacyLayout;