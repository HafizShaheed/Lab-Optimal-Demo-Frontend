import React from "react";
import PractitionerSIdebar from "./Component/PractitionerSIdebar";
import Header from "../Components/Header/Header";
import { Link } from "react-router-dom";
import vitalgreen from "../assets/images/greenvital.png";
import vitalorange from "../assets/images/orangevital.png";
import Tab from "react-bootstrap/Tab";
import Tabs from "react-bootstrap/Tabs";
import TabOverview from "./Component/TabOverview";
import HealthProfileTap from "./Component/HealthProfileTap";
import AllTestTap from "./Component/AllTestTap";
import overviewicon from "../assets/images/overviewicon.svg";
import settimg1 from "../assets/images/settimg1.png";
import testtubeicon from "../assets/images/testtubeicon.svg";
import settimg2 from "../assets/images/settimg2.png";
import settimg3 from "../assets/images/settimg3.png";
import settimg4 from "../assets/images/settimg4.png";
import HealthProfilePractitioner from "./Component/HealthProfilePractitioner";
function PracCustomer() {
  return (
    <div>
      <div className="dashboards Pract-dashboards">
        <div className="container-1600">
          <div className="left-right-bar">
            <PractitionerSIdebar />

            <section className="admin-side-side  mt-5">
              <div className="addproduct-tabs ">
                <Tabs defaultActiveKey={1} id="uncontrolled-tab-example">
                  <Tab
                    eventKey={1}
                    title={
                      <span>
                        {" "}
                        <img src={settimg1} alt="" className="m-1" /> Health
                        Profile
                      </span>
                    }
                  >
                    {/* <HealthProfilePractitioner /> */}
                  </Tab>
                  <Tab
                    eventKey={2}
                    title={
                      <span>
                        <img src={overviewicon} alt="" className="m-1" />
                        Overview
                      </span>
                    }
                  >
                    <TabOverview />
                  </Tab>
                  <Tab
                    eventKey={3}
                    title={
                      <span>
                        <img src={testtubeicon} alt="" className="m-1" />
                        All Tests
                      </span>
                    }
                  >
                    <AllTestTap />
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

export default PracCustomer;
