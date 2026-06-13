import React from "react";
import Header from "../Components/Header/Header";
import HealthProfileTap from "../Practitioner/Component/HealthProfileTap";
import Sidebarcustomer from "./Components/Sidebarcustomer";
import BasicInformation from "./HealthProfileComponents/BasicInformation";
import LifeStyle from "./HealthProfileComponents/LifeStyle";
import MedicalHistory from "./HealthProfileComponents/MedicalHistory";
import BodySystemQuestionnaires from "./HealthProfileComponents/BodySystemQuestionnaires";
import "react-circular-progressbar/dist/styles.css";
import { useSelector } from "react-redux";
import CircularProgressBar from "./HealthProfileComponents/CircularProgressBar/CircularProgressBar";
import BackdropLoader from "../Components/BackdropLoader";
// import profileImage from "../assets/images/profile.png"
function HealthprofileCustomer() {
  let profileImage = 'https://svgur.com/i/4V0.svg';
  let mynum = 100;
  const { customerPercentages, currentUser } = useSelector(
    (state) => state.currentUser
  );

  let { ProfileCompletion, basic, lifestyle, medicalHistory } =
    customerPercentages;
  return (
    <div className="dashboards customer-dashboard">
      <Header />
      <div className="container-1600">
        <div className="left-right-bar">
          <Sidebarcustomer />

          <section className="admin-side-side table-boxes equal-height-cust-3
">
            <div className="main-Health-Profile-tab">
              <div className="Health-Profile-tab">
                <h1>Health Profile</h1>
              </div>

              {currentUser?.firstName && currentUser?.lastName ? (

                <h2 className="innertitle">{`${currentUser?.firstName} ${currentUser?.lastName}`}</h2>
              ) : (
                <h2 className="innertitle">User</h2>
              )}
              <div className="helth-pro-user-img">
                <img src={currentUser?.imagePath ? `${process.env.REACT_APP_BASE_URL}/user-images/${currentUser?.imagePath}` : profileImage} />
              </div>
              <p
                style={{
                  margin: "20px 0",
                  fontSize: "18px",
                  color: "var(--Slate)",
                }}
              >
                Your Health Profile is{" "}
                {ProfileCompletion?.CompletedPercentage
                  ? parseInt(ProfileCompletion?.CompletedPercentage)
                  : "0"}
                % Completed
              </p>
              <div className="Health-Profile-loader">
                <span
                  style={{
                    width: `${parseInt(
                      ProfileCompletion?.CompletedPercentage
                    )}%`,
                  }}
                ></span>
              </div>
              <div className="parent-box-health-profile-content">
                <div className="health-profile-customer-tab-parent">
                  <div
                    className="accordion"
                    id="accordionPanelsStayOpenExample"
                  >
                    <BasicInformation
                      completedPerecntages={basic?.completePercentage}
                    />
                    <LifeStyle
                      completedPerecntages={lifestyle?.completedPercentage}
                    />
                    <MedicalHistory
                      completedPerecntages={medicalHistory?.completedPercentage}
                    />
                    <BodySystemQuestionnaires
                      completedPerecntages={customerPercentages}
                    />

                    <div className="accordion-item">
                      <h2
                        className="accordion-header"
                        id="panelsStayOpen-headingfive"
                      >
                        <button
                          className="accordion-button collapsed"
                          type="button"
                          data-bs-toggle="collapse"
                          data-bs-target="#panelsStayOpen-collapsefive"
                          aria-expanded="false"
                          aria-controls="panelsStayOpen-collapsefive"
                        >
                          General Blood Test
                          <CircularProgressBar value={0} completedValue={15} />
                        </button>
                      </h2>
                      <div
                        id="panelsStayOpen-collapsefive"
                        className="accordion-collapse collapse"
                        aria-labelledby="panelsStayOpen-headingfive"
                      >
                        <div className="accordion-body">
                          <div className="content-accordion-body-customer-health">
                            <p className="para-acc-new">
                              This is an easy way to determine any infections,
                              inflammation, anemia or insufficiencies you might
                              have. This forms part of the basic checkup.
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="accordion-item">
                      <h2
                        className="accordion-header"
                        id="panelsStayOpen-headingsix"
                      >
                        <button
                          className="accordion-button collapsed"
                          type="button"
                          data-bs-toggle="collapse"
                          data-bs-target="#panelsStayOpen-collapsesix"
                          aria-expanded="false"
                          aria-controls="panelsS{{ tayO }}pen-collapsesix"
                        >
                          General Urinalysis Test
                          <CircularProgressBar value={0} completedValue={10} />
                        </button>
                      </h2>
                      <div
                        id="panelsStayOpen-collapsesix"
                        className="accordion-collapse collapse"
                        aria-labelledby="panelsStayOpen-headingsix"
                      >
                        <div className="accordion-body">
                          <div className="content-accordion-body-customer-health">
                            <p className="para-acc-new">
                              This is an easy way to screen your kidneys and
                              urinary tract. This forms part of the basic
                              checkup.
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="accordion-item">
                      <h2
                        className="accordion-header"
                        id="panelsStayOpen-headingseven"
                      >
                        <button
                          className="accordion-button collapsed"
                          type="button"
                          data-bs-toggle="collapse"
                          data-bs-target="#panelsStayOpen-collapseseven"
                          aria-expanded="false"
                          aria-controls="panelsStayOpen-collapseseven"
                        >
                          Specialised Tests
                          <CircularProgressBar value={0} completedValue={10} />
                        </button>
                      </h2>
                      <div
                        id="panelsStayOpen-collapseseven"
                        className="accordion-collapse collapse"
                        aria-labelledby="panelsStayOpen-headingseven"
                      >
                        <div className="accordion-body">
                          <div className="content-accordion-body-customer-health">
                            <p className="para-acc-new">
                              Based on your health and lifestyle more complex
                              testing can be added to basic sets. These check
                              the function of most organs.
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}

export default HealthprofileCustomer;
