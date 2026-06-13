import React from "react";

import { Link } from "react-router-dom";

import Header from "../Components/Header/Header";
import Sidebar from "../Components/Sidebar";

function EditOperator() {
  return (
    <div className="dashboards">
      <Header />
      <div className="container-1600">
        <div className="left-right-bar">
          <Sidebar />

          <section className="admin-side-side operatosadmin pt-5">
            <h1
              className="mean-admin-title"
              style={{ color: "#2E96D7", fontWeight: "600" }}
            >
              Edit
            </h1>

            <div className="operators-edit">
              <div className="form-group">
                <label>Username</label>
                <input type="text" className="form-control" placeholder="" />
              </div>
              <div className="form-group">
                <label>First Name</label>
                <input type="text" className="form-control" placeholder="" />
              </div>
              <div className="form-group">
                <label>Email</label>
                <input type="text" className="form-control" placeholder="" />
              </div>
              <div className="form-group">
                <label>Role</label>
                <select className="mesurment">
                  <option value="" disabled selected>
                    Role
                  </option>
                  <option>Admin</option>
                  <option>Editor</option>
                  <option>Data Entry</option>
                </select>
              </div>
            </div>

            <div className="print-btn mt-5" style={{ textAlign: "end" }}>
              <Link to="/operator">Save Changes</Link>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}

export default EditOperator;
