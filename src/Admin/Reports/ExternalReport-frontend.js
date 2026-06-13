import React, { useState } from "react";
import Header from "../../Components/Header/Header";
import { Link } from "react-router-dom";
import Sidebar from "../../Components/Sidebar";
import adminproductimg from "../../assets/images/adminproductimg.png";
import Deletepopup from "../../Components/Popups/Deletepopup";
import Tab from "react-bootstrap/Tab";
import Tabs from "react-bootstrap/Tabs";
import HealthRangeSlider from "../Components/HealthRangeSlider";
import Box from "@mui/material/Box";

import ExternalNew from "./ExternalNew";
import ExternalExisting from "./ExternalExisting";

function ExternalReport() {
  const [show, setShow] = useState(false);
  const handleShow = () => setShow(true);
  const [defaultTab, setdefaultTab] = useState(0);
  const [activeButton, setActiveButton] = useState(null);

  const handleButtonClick = (index) => {
    setActiveButton(index);
  };
  return (
    <div className="dashboards product-admin">
      <div className="container-1600">
        <div className="left-right-bar">
          <Sidebar />

          <section className="admin-side-side   pt-4 mb-5">
            <div className="btn-shifting-tab">
            <button
                className={`btn-shifting-specific ${activeButton === 0 ? 'active' : ''}`}
                onClick={() => handleButtonClick(0)}
              >
                New Customer
              </button>
              <button
                className={`btn-shifting-specific ${activeButton === 1 ? 'active' : ''}`}
                onClick={() => handleButtonClick(1)}
              >
                Existing Customers
              </button>
            </div>
            <div className=" new-cust-report">
              <Tabs defaultActiveKey={defaultTab} id="uncontrolled-tab-example">
                <Tab
                  eventKey={0}
                  title={<span className="cust-report-stat">New Customer</span>}
                >
                  <ExternalNew />
                </Tab>
                <Tab eventKey={1} title={<span>Existing Customers</span>}>
                  <ExternalExisting />
                </Tab>
              </Tabs>
            </div>
          </section>
        </div>
      </div>

      {show && <Deletepopup handleShow={setShow} />}
    </div>
  );
}

export default ExternalReport;
