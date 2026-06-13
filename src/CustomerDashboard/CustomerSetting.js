import React, { useEffect, useState } from "react";
import Tab from "react-bootstrap/Tab";
import Tabs from "react-bootstrap/Tabs";
import settimg1 from "../assets/images/settimg1.png";
import pract from "../assets/images/pracicon.png";
import settimg4 from "../assets/images/settimg4.png";
import Sidebarcustomer from "./Components/Sidebarcustomer";
import Header from "../Components/Header/Header";
import AccountManagementCustomerTab from "./Components/AccountManagementCustomerTab";
import CustomerProfiletab from "./Components/CustomerProfiletab";
import CustomerPractitioners from "./CustomerPractitioners";
import { useLocation } from 'react-router-dom'


function CustomerSetting() {
  const location = useLocation()
  const defaultTab = location.state ? location.state.defaultTab : 1

  return (
    <div>
      <div className="dashboards cust-dashboard-scroll customer-dashboard">
        <Header />
        <div className="container-1600">
          <div className="left-right-bar">
            <Sidebarcustomer />

            <section className="admin-side-side pract-sett-tabs equal-height-cust-3

">
              <div className="addproduct-tabs">
                <Tabs defaultActiveKey={defaultTab} id="uncontrolled-tab-example">
                  <Tab
                    eventKey={1}
                    title={
                      <span>
                        <img src={settimg1} alt="" className="m-1" /> Profile
                      </span>
                    }
                  >
                    <CustomerProfiletab />
                  </Tab>
                  <Tab
                    eventKey={2}
                    title={
                      <span>
                        <img src={pract} alt="" className="m-1" /> Practitioners
                      </span>
                    }
                  >
                    <CustomerPractitioners />
                  </Tab>
                  <Tab
                    eventKey={4}
                    title={
                      <span>
                        <img src={settimg4} alt="" className="m-1" />
                        Account Management
                      </span>
                    }
                  >
                    <AccountManagementCustomerTab />
                  </Tab>
                </Tabs>
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CustomerSetting;
