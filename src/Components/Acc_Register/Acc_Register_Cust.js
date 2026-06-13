import React, { useEffect, useState } from "react";
import * as formik from "formik";
import * as yup from "yup";
import CircularProgress from "@mui/material/CircularProgress";
import { Button, Form } from "react-bootstrap";
import { ChangeEvent } from "react";

import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import ErrorPopup from "../../Components/Popups/ErrorPopup";

function Acc_Register_Cust() {
  const [isLoadingExist, setIsLoadingExist] = useState(false);
  const [customer, setCustomer] = useState({
    firstName: "",
    lastName: "",
    email: "",
    address: "",
    gender: "",
    dob: "",
    state: "",
    city: "",
    zipOrPostalCode: "",
    mobile: "",
    hearAboutus: "",
    user: "customer",
  });

  const [popupMessage, setPopupMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState(false);


  const [password, setPassword] = useState("");
  const [passwordReuirements, setPasswordReuirements] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  console.log("password>>>", password)


  const [confirmpassword, setconfirmPassword] = useState("");
  const [showconfirmPassword, setShowconfirmPassword] = useState(false);

  const navigate = useNavigate();

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  const toggleconfirmPasswordVisibility = () => {
    setShowconfirmPassword(!showconfirmPassword);
  };

  let regex;

  const handleFirstName = (value) => {
    regex = new RegExp("^[a-zA-Z\\s]+$");

    if (value === "") {
      setCustomer({ ...customer, firstName: "" });
    } else if (value.length > 40) {
      return;
    } else if (regex.test(value)) {
      setCustomer({ ...customer, firstName: value });
    }
  };

  const handleLastName = (value) => {
    regex = new RegExp("^[a-zA-Z\\s]+$");

    if (value === "") {
      setCustomer({ ...customer, lastName: "" });
    } else if (value.length > 40) {
      return;
    } else if (regex.test(value)) {
      setCustomer({ ...customer, lastName: value });
    }
  };

  const handleContact = (value) => {
    regex = new RegExp("^\\+61\\d*$");
    if (value.length < 3) {
      return;
    } else if (value.length > 13) {
      return;
    } else if (regex.test(value)) {
      setCustomer({ ...customer, mobile: value });
    }
  };

  const handleAddress = (value) => {
    if (value === "") {
      setCustomer({ ...customer, address: "" });
    } else if (value.length > 200) {
      return;
    } else {
      setCustomer({ ...customer, address: value });
    }
  };

  const handleGender = (event) => {
    setCustomer({
      ...customer,
      gender: event.target.value,
    });
  };

  const handleZipOrPostalCode = (value) => {
    const regex = new RegExp("^[0-9]+$");

    if (value === "") {
      setCustomer({ ...customer, zipOrPostalCode: "" });
    } else if (value.length > 4) {
      return;
    } else if (regex.test(value)) {
      setCustomer({ ...customer, zipOrPostalCode: value });
    }
  };

  const handleHearAboutUsChange = (event) => {
    setCustomer({
      ...customer,
      hearAboutus: event.target.value,
    });
  };


  const handleState = (value) => {
    regex = new RegExp("^[a-zA-Z\\s]+$");
    if (value === "") {
      setCustomer({ ...customer, state: "" });
    } else if (regex.test(value)) {
      setCustomer({ ...customer, state: value });
    }
  };

  const handleCity = (value) => {
    regex = new RegExp("^[a-zA-Z\\s]+$");
    if (value === "") {
      setCustomer({ ...customer, city: "" });
    } else if (regex.test(value)) {
      setCustomer({ ...customer, city: value });
    }
  };

  const handleDOB = (event) => {
    setCustomer({
      ...customer,
      dob: event.target.value,
    });
  };

  const handleEmail = (value) => {
    if (value === "") {
      setCustomer({ ...customer, email: "" });
    } else if (value.length > 60) {
      return;
    } else {
      setCustomer({ ...customer, email: value.toLowerCase() });
    }
  };

  const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const validatePassword = (password) => {
    regex = new RegExp(
      "^(?=.*[a-z])(?=.*[A-Z])(?=.*\\d)(?=.*[@$+!%*?&])[A-Za-z\\d@$+!%*?&]{8,80}$"
    );

    return regex.test(password);
  };

  const validatePasswordMatch = () => {
    return password === confirmpassword;
  };

  // const handlePasswordChange = () => {

  //   (e.target.value)
  // }

  const handlePasswordChange = (value) => {
    // Update the password state
    console.log("handlePasswordChange>>", value)
    setPassword(value)

    // Regular expressions for password requirements
    const uppercaseRegex = /[A-Z]/;
    const lowercaseRegex = /[a-z]/;
    const digitRegex = /\d/;
    const specialCharRegex = /[!@#\.$%^&*()_+\-=[\]{};':"\\|,.<>/?]/;

    setPasswordReuirements(
      {
        hasUppercase: uppercaseRegex.test(value),
        hasLowercase: lowercaseRegex.test(value),
        hasDigit: digitRegex.test(value),
        hasSpecialChar: specialCharRegex.test(value),
        minimumEight: value.length >= 8
      }
    )

  };



  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (!customer.firstName) {
        setPopupMessage("Please enter your first name.");
        setLoading(true);
        setStatus(true);
      } else if (!customer.lastName) {
        setPopupMessage("Please enter your last name.");
        setLoading(true);
        setStatus(true);
      } else if (!customer.email || !validateEmail(customer.email)) {
        setPopupMessage("Please enter a valid email address.");
        setLoading(true);
        setStatus(true);
      } else if (
        !customer.mobile ||
        customer.mobile.length < 11 ||
        customer.mobile.length > 13
      ) {
        setPopupMessage(
          "Please enter a contact number between 11-13 digits."
        );
        setLoading(true);
        setStatus(true);
      } else if (!customer.address) {
        setPopupMessage("Please provide your address to proceed.");
        setLoading(true);
      } else if (!customer.state) {
        setPopupMessage("Please provide your state to proceed.");
        setStatus(true);
        setLoading(true);
      } else if (!customer.city) {
        setPopupMessage("Please enter your city to proceed.");
        setLoading(true);
        setStatus(true);
      } else if (!customer.zipOrPostalCode) {
        setPopupMessage("Please enter your postcode to proceed.");
        setLoading(true);
        setStatus(true);
      } else if (!customer.hearAboutus) {
        setPopupMessage("Please select where you heard about us before continuing.");
        setLoading(true);
        setStatus(true);
      } else if (!customer.gender) {
        setPopupMessage("");
        setLoading(true);
        setStatus(true);
      } else if (!customer.dob) {
        setPopupMessage("Please input your date of birth to proceed.");
        setLoading(true);
        setStatus(true);
      } else if (!password || !validatePassword(password)) {
        setPopupMessage(
          "Password should be atleast 8 charecters long, 1 uppercase, 1 lowercase, 1 digit, and 1 special character"
        );
        setLoading(true);
        setStatus(true);
      } else if (!validatePasswordMatch()) {
        setPopupMessage("Passwords do not match.");
        setLoading(true);
        setStatus(true);
      } else {
        setIsLoadingExist(true);
        try {
          const res = await axios.post(
            `${process.env.REACT_APP_BASE_URL}/customer/add`,

            {
              firstName: customer.firstName.trim(),
              lastName: customer.lastName.trim(),
              email: customer.email.trim(),
              password: password.trim(),
              phone: customer.mobile.trim(),
              address: customer.address.trim(),
              dob: customer.dob.trim(),
              gender: customer.gender.trim(),
              state: customer.state.trim(),
              city: customer.city.trim(),
              zip: customer.zipOrPostalCode.trim(),
              source: customer.hearAboutus.trim(),
            }
          );

          if (res.status === 201) {
            const createdTime = new Date();
            const state = {
              email: customer.email,
              user: customer?.user,
              createdAt: createdTime,
            };

            navigate("/verify-email", { state });
            setCustomer({
              firstName: "",
              lastName: "",
              email: "",
              address: "",
              gender: "",
              dob: "",
              state: "",
              city: "",
              zipOrPostalCode: "",
              mobile: "",
              hearAboutus: "",
            });

            setPassword("");
            setconfirmPassword("");
          }
        } catch (error) {
          console.log(error);
          if (
            error?.response?.data?.err?.email ||
            error?.response?.data?.err ||
            error?.response?.status === 400
          ) {
            setPopupMessage(error?.response?.data?.message);
            setLoading(true);
            setStatus(true);
            setIsLoadingExist(false);
            return;
          } else if (
            error?.response?.data?.err ||
            error?.response?.status === 403
          )
            if (error?.request) {
              setPopupMessage("No response from the server");
              setLoading(true);
              setStatus(true);
              setIsLoadingExist(false);
            } else {
              setPopupMessage("An error occurred while making the request");
              setLoading(true);
              setStatus(true);
              setIsLoadingExist(false);
            }
        }
        setIsLoadingExist(false);
      }
    } catch (err) {
      setPopupMessage("Error processing this request");
      setLoading(true);
      setStatus(true);
      setIsLoadingExist(false);
    }
  };


  return (
    <>
      <h3>
        Already a member?&nbsp;
        <span>
          {" "}
          <Link to="/login">Log in</Link>
        </span>{" "}
      </h3>

      <form onSubmit={handleSubmit}>
        <div className="grid-input-register">
          <div className="validation-wrap">
            <input
              className="Name"
              type="text"
              placeholder="First Name"
              value={customer.firstName}
              onChange={(e) => handleFirstName(e.target.value)}
            />
          </div>

          <div className="validation-wrap">
            <input
              className="lname"
              type="text"
              placeholder="Last Name"
              value={customer.lastName}
              onChange={(e) => handleLastName(e.target.value)}
            />
          </div>
        </div>

        <div className="validation-wrap">
          <input
            className="email"
            type="email"
            placeholder="Email"
            value={customer.email}
            onChange={(e) => handleEmail(e.target.value)}
          />
        </div>

        <div className="grid-input-register">
          <div className="validation-wrap">
            <div className="password-input mb-4">
              <input
                className="pas"
                placeholder="Password"
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => handlePasswordChange(e.target.value)}
              />
              <span
                className="password-toggle mob-password-toggle"
                onClick={togglePasswordVisibility}
              >
                <i
                  className={`fa ${showPassword ? "fa-eye " : " fa-eye-slash"}`}
                  aria-hidden="true"
                ></i>
              </span>
              <div className="pass-requir">
                <h5>Password Requirements</h5>
                <ul>
                  <li> <i className={`fa-solid ${passwordReuirements?.hasUppercase ? "fa-check" : "fa-xmark"}`}></i> 1 Uppercase Letter Required</li>
                  <li> <i className={`fa-solid ${passwordReuirements?.hasLowercase ? "fa-check" : "fa-xmark"}`}></i> 1 Lowercase Letter Required</li>
                  <li> <i className={`fa-solid ${passwordReuirements?.hasDigit ? "fa-check" : "fa-xmark"}`}></i> 1 Number Required</li>
                  <li> <i className={`fa-solid ${passwordReuirements?.hasSpecialChar ? "fa-check" : "fa-xmark"}`}></i>1 Special Character Required </li>
                  <li> <i className={`fa-solid ${passwordReuirements?.minimumEight ? "fa-check" : "fa-xmark"}`}></i>Minimum 8 Characters Required</li>
                </ul>
              </div>
            </div>
          </div>
          <div className="validation-wrap">
            <div className="password-input mb-4">
              <input
                className="pas"
                type={showconfirmPassword ? "text" : "password"}
                value={confirmpassword}
                onChange={(e) => setconfirmPassword(e.target.value)}
                placeholder="Confirm Password"
              />
              <span
                className="password-toggle mob-password-toggle"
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
        </div>
        <div className="validation-wrap gendr-validate">
          <div className="gender">
            <p>Sex</p>
            <div className="div-inputs">

              {["Male", "Female"].map((option, index) => (
                <div
                  className="inputs-inner"
                  key={index}
                  id={`referralSourceOption112${index}`}
                >
                  <input
                    type="radio"
                    name="gender1"
                    value={option} // Set the value to the option text
                    onChange={handleGender} // Attach the event handler
                  />
                  <label
                    className="text-capitalize"
                    htmlFor={`referralSourceOption112${index}`}
                  >
                    {option}
                  </label>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="validation-wrap">
          <div className="gender m-0">
            <p className="">Date of birth</p>
          </div>
          <input
            type="date"
            placeholder="Date of Birth (DD/MM/YYYY)"
            className="pas date-in"
            value={customer.dob}
            max={new Date(Date.now() - 86400000).toISOString().split("T")[0]} // 86400000 milliseconds = 1 day
            onChange={handleDOB}
          />
        </div>
        <div className="validation-wrap">
          <input
            type="text"
            placeholder="Address"
            value={customer.address}
            onChange={(e) => handleAddress(e.target.value)}
          />
        </div>

        <div className="validation-wrap">

          <input
            type="text"
            placeholder="City/Suburb"
            value={customer.city}
            onChange={(e) => handleCity(e.target.value)}
          />
        </div>
        <div className="validation-wrap">
          <input
            type="text"
            placeholder="State"
            value={customer.state}
            onChange={(e) => handleState(e.target.value)}
          />
        </div>
        <div className="validation-wrap">
          <input
            type="text"
            placeholder="Postcode"
            value={customer.zipOrPostalCode}
            onChange={(e) => handleZipOrPostalCode(e.target.value)}
          />
        </div>
        <div className="validation-wrap">
          <input
            type="text"
            placeholder="Mobile"
            value={customer.mobile}
            onChange={(e) => handleContact(e.target.value)}
            onFocus={() => {
              if (!customer.mobile) {
                setCustomer({ ...customer, mobile: '+61' });
              }
            }}
            onBlur={() => {
              if (customer.mobile === '+61') {
                setCustomer({ ...customer, mobile: '' });
              }
            }}
          />
        </div>

        <div className="validation-wrap">
          <div className="how did">
            <h1>How did you hear about us?</h1>
            <div className="row hear-about-us-main">
              {[
                "Friend or family member",
                "Instagram",
                "Facebook",
                "Tik Tok",
                "Online advertisement",
                "Google search",
                "News article",
                "Influencer/Ambassador",
                "Other",
              ].map((option, index) => (
                <div className="col-lg-6 " key={index}>
                  <input
                    type="radio"
                    className="btn-check"
                    name="referralSource"
                    id={`referralSourceOption${index}`}
                    value={option} // Set the value to the option text
                    onChange={handleHearAboutUsChange} // Attach the event handler
                  />
                  <label
                    className="btn btn-outline-primary"
                    htmlFor={`referralSourceOption${index}`}
                  >
                    {option}
                  </label>
                </div>
              ))}
            </div>
          </div>
        </div>

        {isLoadingExist ? (
          <CircularProgress style={{ color: "#4f6367" }} />
        ) : (
          <button type="submit" className="viewdemo viewtest">
            <span> Create Account </span>
          </button>
        )}
      </form>

      {loading && (
        <ErrorPopup
          text={popupMessage}
          setText={setPopupMessage}
          status={status}
          handleShow={setLoading}
        />
      )}
    </>
  );
}

export default Acc_Register_Cust;
