import React from "react";
import Header from "../Components/Header/Header";
import PractitionerSIdebar from "./Component/PractitionerSIdebar";
import Tab from "react-bootstrap/Tab";
import Tabs from "react-bootstrap/Tabs";
import settimg1 from "../assets/images/settimg1.png";
// import settimg2 from "../assets/images/settimg2.png";
// import settimg3 from "../assets/images/settimg3.png";
import settimg4 from "../assets/images/settimg4.png";
import TabProfile from "./Component/TabProfile";
import TabAccountManagement from "./Component/TabAccountManagement";
import TabEmailPreference from "./Component/TabEmailPreference";

function PractitionerSetting() {
  return (
    <div>
      <div className="dashboards">
        {/* <Header /> */}
        <div className="container-1600">
          <div className="left-right-bar">
            <PractitionerSIdebar />

            <section className="admin-side-side mt-4 pract-sett-tabs">
              <div className="addproduct-tabs ">
                <Tabs defaultActiveKey={1} id="uncontrolled-tab-example">
                  <Tab
                    eventKey={1}
                    title={
                      <span>
                        <img src={settimg1} alt="" className="m-1" /> Profile
                      </span>
                    }
                  >
                    <TabProfile />
                  </Tab>
                  {/* <Tab
                    eventKey={2}
                    title={
                      <span>
                        <img src={settimg2} alt="" className="m-1" /> Email
                        Preference
                      </span>
                    }
                  >
                    <TabEmailPreference />
                  </Tab> */}
                  {/* <Tab
                    eventKey={3}
                    title={
                      <span>
                        <img src={settimg3} alt="" className="m-1" />{" "}
                        Notification Management
                      </span>
                    }
                  ></Tab> */}
                  <Tab
                    eventKey={4}
                    title={
                      <span>
                        <img src={settimg4} alt="" className="m-1" />
                        Account Management
                      </span>
                    }
                  >
                    <TabAccountManagement />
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

export default PractitionerSetting;
