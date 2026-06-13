import React from "react";
import Header from "../Components/Header/Header";
import PractitionerSIdebar from "./Component/PractitionerSIdebar";
import Tab from "react-bootstrap/Tab";
import Tabs from "react-bootstrap/Tabs";
import HealthcheckTest from "./Component/HealthcheckTest";
import overviewicon from "../assets/images/overviewicon.svg";
import settimg1 from "../assets/images/settimg1.png";
import testtubeicon from "../assets/images/testtubeicon.svg";
import HealthProfilePractitioner from "./Component/HealthProfilePractitioner";
import PractitionerBiomarker from "./Component/PractitionerBiomarker";
import { getRole } from "../assets/helpers/Helpers";

import { useSelector } from "react-redux";
import Sidebar from "../Components/Sidebar";
import HealthProfileTap from "../Admin/Components/HealthProfileTap";
const role = getRole();
const roleRole = role.role;
function CustomerTabs() {
  const { currentUser } = useSelector(store => store.currentUser);
  return (
    <div>
      <div className="dashboards">

        <div className="container-1600">
          <div className="left-right-bar">

            {roleRole == 1
              ?
              <Sidebar />
              :
              <PractitionerSIdebar />
            }

            <section className="admin-side-side mt-4 customers-tabs">
              <div className="addproduct-tabs ">
                <Tabs defaultActiveKey={1} id="uncontrolled-tab-example">
                  <Tab
                    eventKey={1}
                    title={
                      <span>
                        <img src={settimg1} alt="" className="m-1" />
                        Health Profile
                      </span>
                    }
                  >
                    <HealthProfileTap />
                  </Tab>
                  <Tab
                    eventKey={2}
                    title={
                      <span>
                        {" "}
                        <img src={overviewicon} alt="" className="m-1" />{" "}
                        Overview
                      </span>
                    }
                  >
                    <PractitionerBiomarker />
                  </Tab>
                  <Tab
                    eventKey={3}
                    title={
                      <span>
                        {" "}
                        <img src={testtubeicon} alt="" className="m-1 testtbicon" /> All
                        Tests
                      </span>
                    }
                  >
                    <HealthcheckTest />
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

export default CustomerTabs;
