import React, { useState } from "react";
import PractitionerSIdebar from "./Component/PractitionerSIdebar";
import Header from "../Components/Header/Header";
import { Link } from "react-router-dom";
import Accordion from "react-bootstrap/Accordion";

function PractitionerEditProfile() {
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  const [confirmpassword, setconfirmPassword] = useState("");
  const [showconfirmPassword, setShowconfirmPassword] = useState(false);

  const toggleconfirmPasswordVisibility = () => {
    setShowconfirmPassword(!showconfirmPassword);
  };
  return (
    <div>
      <div className="dashboards">
        <div className="container-1600">
          <div className="left-right-bar">
            <PractitionerSIdebar />

            <section className="admin-side-side mt-4 pract-sett-tabs">
              <div
                className="detail-page-test mb-5  "
                style={{ backgroundColor: "#1282CD" }}
              >
                <h1
                  className="p-0"
                  style={{ color: "white", textAlign: "center" }}
                >
                  Edit Profile
                </h1>
              </div>
              {/* change password */}
              <div className="detail-page-test mb-5  ">
                <h1 className="light-blue">Change Password</h1>
                <form action="" className="w-75">
                  <label
                    htmlFor=""
                    style={{ color: "#797F82" }}
                    className="pb-2"
                  >
                    Current Password
                  </label>
                  <div className="test-field">
                    <div className="password-input mb-4">
                      <input
                        className="pas"
                        type={showconfirmPassword ? "text" : "password"}
                        value={confirmpassword}
                        onChange={(e) => setconfirmPassword(e.target.value)}
                        placeholder=""
                      />
                      <span
                        className="password-toggle"
                        onClick={toggleconfirmPasswordVisibility}
                      >
                        <i
                          className={`fa ${showconfirmPassword ? "fa-eye " : " fa-eye-slash"
                            }`}
                          aria-hidden="true"
                        ></i>
                      </span>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor=""
                      style={{ color: "#797F82" }}
                      className="pb-2"
                    >
                      New Password
                    </label>
                    <div
                      className="test-field"
                      style={{ position: "relative" }}
                    >
                      <input
                        className="pas"
                        type={showPassword ? "text" : "password"}
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                      />
                      <span
                        className="password-toggle"
                        onClick={togglePasswordVisibility}
                      >
                        <i
                          className={`fa ${showPassword ? "fa-eye " : " fa-eye-slash"
                            }`}
                          aria-hidden="true"
                        ></i>
                      </span>
                    </div>
                  </div>

                  <div className="test-btn text-start">
                    <Link
                      to=""
                      style={{ borderRadius: "50px", fontWeight: "600" }}
                    >
                      Change
                    </Link>
                  </div>
                </form>
                <div className="test-btn text-end">
                  <Link
                    to=""
                    style={{ borderRadius: "50px", fontWeight: "600" }}
                  >
                    Update
                  </Link>
                </div>
              </div>

              {/* info */}
              <div className="tabprofile">
                <div className="detail-page-test">
                  <h1>Info</h1>
                  <form action="">
                    <div className="test-field">
                      <label htmlFor="">First Name</label>
                      <input type="text" />
                    </div>

                    <div className="test-field">
                      <label htmlFor="">Last Name</label>
                      <input type="text" />
                    </div>

                    <div className="test-field">
                      <label htmlFor="">AHPRA Number</label>
                      <input type="number" />
                    </div>
                    <div className="test-field">
                      <label htmlFor="">Clinical Name</label>
                      <input type="text" />
                    </div>
                    <div className="test-field">
                      <label htmlFor="">Email Address</label>
                      <input type="email" />
                    </div>

                    <div className="test-field">
                      <label htmlFor="">Address Line 01 </label>
                      <input type="text" />
                    </div>
                    <div className="test-field">
                      <label htmlFor="">Address Line 02 </label>
                      <input type="text" />
                    </div>

                    <div className="test-field cit-st">
                      <div>
                        <label htmlFor="">City</label>
                        <input type="text" />
                      </div>
                      <div>
                        <label htmlFor="">State</label>
                        <input type="text" />
                      </div>
                    </div>

                    <div className="test-field">
                      <label htmlFor="">Zip Postal Code</label>
                      <input type="number" />
                    </div>

                    <Accordion defaultActiveKey="0" className="accr-editpro">
                      <Accordion.Item eventKey="1">
                        <Accordion.Header>
                          {" "}
                          I would like to retain my 10% discount as commission
                        </Accordion.Header>
                        <Accordion.Body>
                          I would like to retain my 10% discount as commission
                        </Accordion.Body>
                      </Accordion.Item>
                    </Accordion>

                    <div className="test-btn">
                      <Link to="">Update</Link>
                    </div>

                    <div className="test-field">
                      <label htmlFor="">Bank Details </label>
                      <input type="text" placeholder="Account Name" />
                    </div>
                    <div className="test-field">
                      <input type="number" placeholder="BSB Number" />
                    </div>
                    <div className="test-field">
                      <input type="number" placeholder="Account Number" />
                    </div>

                    <div className="test-btn">
                      <Link to="">Update</Link>
                    </div>
                  </form>
                </div>
                <div className="borderline py-3" style={{ width: "80%" }}>
                  <hr />
                </div>
              </div>

              <div className="detail-page-test mb-5">
                <h1 className="p-0" style={{ color: "#7A7A7A" }}>
                  Delete Account
                </h1>
                <p style={{ color: "#7A7A7A", fontWeight: "500" }}>
                  Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed
                  diam nonumy eirmod tempor invidunt ut labore et dolore magna
                  aliquyam erat, sed diam
                </p>
                <div className="test-btn text-start">
                  <Link
                    to=""
                    style={{
                      borderRadius: "50px",
                      fontWeight: "600",
                      backgroundColor: "#E35252",
                      border: "none",
                    }}
                  >
                    Delete My Optima Account
                  </Link>
                </div>
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}

export default PractitionerEditProfile;
