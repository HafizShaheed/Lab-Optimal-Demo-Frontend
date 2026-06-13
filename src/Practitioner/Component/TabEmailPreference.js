import React, { useState } from "react";
import { Link } from "react-router-dom";

function TabEmailPreference() {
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
      <div className="detail-page-test mb-5  ">
        <h1 className="light-blue">Email Preference</h1>
        <div className="swithtoggle d-flex align-item-center">
          <label className="switch">
            <input type="checkbox" />
            <span className="slider round"></span>
          </label>
          <p className="px-3">Receive email when patient grants access</p>
        </div>

        <div className="swithtoggle d-flex align-item-center">
          <label className="switch ">
            <input type="checkbox" />
            <span className="slider round"></span>
          </label>
          <p className="px-3">Receive email when results are updated</p>
        </div>
      </div>

      <div className="detail-page-test mb-5  ">
        <h1 className="light-blue">Update Email</h1>
        <form action="" className="w-85">
          <div>
            <label htmlFor="" style={{ color: "#797F82" }} className="pb-2">
              Current Email
            </label>
            <div className="test-field">
              <input type="email" />
            </div>
          </div>

          <div>
            <label htmlFor="" style={{ color: "#797F82" }} className="pb-2">
              New Email
            </label>
            <div className="test-field">
              <input type="email" />
            </div>
          </div>

          <div>
            <label htmlFor="" style={{ color: "#797F82" }} className="pb-2">
              Password
            </label>
            <div className="test-field" style={{ position: "relative" }}>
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
                  className={`fa ${showPassword ? "fa-eye " : " fa-eye-slash"}`}
                  aria-hidden="true"
                ></i>
              </span>
            </div>
          </div>

          <div className="test-btn text-start">
            <Link to="" style={{ borderRadius: "50px", fontWeight: "600" }}>
              Update
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
}

export default TabEmailPreference;
