import React from "react";
import Header from "../Components/Header/Header";
import Sidebar from "../Components/Sidebar";
import HealthProfileTap from "./Components/HealthProfileTap";

function HealthProfile() {
  return (
    <div className="dashboards">

      <div className="container-1600">
        <div className="left-right-bar">
          <Sidebar />

          <section className="admin-side-side mt-5 table-boxes">
            <HealthProfileTap />
          </section>
        </div>
      </div>
    </div>
  );
}

export default HealthProfile;
