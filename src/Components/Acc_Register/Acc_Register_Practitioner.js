import { useEffect, useState } from "react";
// import plusSheild from "../../assets/images/plus-shield.png";
import Header from "../Footer/Footer";
import Footer from "../Header/Header";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import ErrorPopup from "../../Components/Popups/ErrorPopup";

function Acc_Register_Practitioner() {
  const [practitioner, setPractitioner] = useState({
    firstName: "",
    lastName: "",
    ahpraNumber: "",
    clinicalName: "",
    email: "",
    emergencyContactNumber: "",
    postalAddressLine1: "",
    postalAddressLine2: "",
    state: "",
    city: "",
    zipOrPostalCode: "",
    hearAboutus: "",
    root: "",
    user: "practitioner",
  });

  const [popupMessage, setPopupMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState(false);
  const navigate = useNavigate();
  const [data, setData] = useState([]);
  const [state, setState] = useState([]);
  const [cities, setCities] = useState([]);
  const [password, setPassword] = useState("");
  const [passwordReuirements, setPasswordReuirements] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [confirmpassword, setconfirmPassword] = useState("");
  const [showconfirmPassword, setShowconfirmPassword] = useState(false);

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
      setPractitioner({ ...practitioner, firstName: "" });
    } else if (value.length > 40) {
      return;
    } else if (regex.test(value)) {
      setPractitioner({ ...practitioner, firstName: value });
    }
  };

  const handleLastName = (value) => {
    regex = new RegExp("^[a-zA-Z\\s]+$");

    if (value === "") {
      setPractitioner({ ...practitioner, lastName: "" });
    } else if (value.length > 40) {
      return;
    } else if (regex.test(value)) {
      setPractitioner({ ...practitioner, lastName: value });
      {
        {
        }
      }
    }
  };

  const handleCliniName = (value) => {
    if (value === "") {
      setPractitioner({ ...practitioner, clinicalName: "" });
    } else if (value.length > 120) {
      return;
    } else {
      setPractitioner({ ...practitioner, clinicalName: value });
    }
  };
  const handleAhpraNumber = (value) => {
    const regex = /^\d*$/;
    if (value === "") {
      setPractitioner({ ...practitioner, ahpraNumber: "" });
    } else if (value.length > 14) {
      return;
    } else if (regex.test(value)) {
      setPractitioner({ ...practitioner, ahpraNumber: value });
    }
  };

  const handleEmail = (value) => {
    if (value === "") {
      setPractitioner({ ...practitioner, email: "" });
    } else if (value.length > 60) {
      return;
    } else {
      setPractitioner({ ...practitioner, email: value.toLowerCase() });
    }
  };

  const handleEmergencyContact = (value) => {
    regex = new RegExp("^\\+61\\d*$");
    if (value.length < 3) {
      return;
    } else if (value.length > 13) {
      return;
    } else if (regex.test(value)) {
      setPractitioner({ ...practitioner, emergencyContactNumber: value });
    }
  };

  const handlePostalAddressLine1 = (value) => {
    if (value === "") {
      setPractitioner({ ...practitioner, postalAddressLine1: "" });
    } else if (value.length > 200) {
      return;
    } else {
      setPractitioner({ ...practitioner, postalAddressLine1: value });
    }
  };

  const handlePostalAddressLine2 = (value) => {
    if (value === "") {
      setPractitioner({ ...practitioner, postalAddressLine2: "" });
    } else if (value.length > 200) {
      return;
    } else {
      setPractitioner({ ...practitioner, postalAddressLine2: value });
    }
  };

  const handleZipOrPostalCode = (value) => {
    const regex = new RegExp("^[0-9]+$");

    if (value === "") {
      setPractitioner({ ...practitioner, zipOrPostalCode: "" });
    } else if (value.length > 4) {
      return;
    } else if (regex.test(value)) {
      setPractitioner({ ...practitioner, zipOrPostalCode: value });
    }
  };

  // Event handler for radio button changes
  const handleHearAboutUsChange = (event) => {
    setPractitioner({
      ...practitioner,
      hearAboutus: event.target.value,
    });
  };

  // const handleState = (e) => {
  //   const selectedState = e.target.value;

  //   setPractitioner({ ...practitioner, state: selectedState });

  //   let country = "Australia";

  //   const filteredCities = data.filter(
  //     (item) => item.country === country && item.subcountry === selectedState
  //   );

  //   const uniqueCities = Array.from(
  //     new Set(filteredCities.map((item) => item.name))
  //   );

  //   const uniqueCityObjects = uniqueCities.map((city) => ({ name: city }));
  //   {
  //     {
  //     }
  //   }
  //   {
  //     {
  //     }
  //   }
  //   setCities(uniqueCityObjects);
  // };

  const handleCity = (value) => {
    regex = new RegExp("^[a-zA-Z\\s]+$");
    if (value === "") {
      setPractitioner({ ...practitioner, city: "" });
    } else if (regex.test(value)) {
      setPractitioner({ ...practitioner, city: value });
    }
  };

  const handleState = (value) => {
    regex = new RegExp("^[a-zA-Z\\s]+$");
    if (value === "") {
      setPractitioner({ ...practitioner, state: "" });
    } else if (regex.test(value)) {
      setPractitioner({ ...practitioner, state: value });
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
      if (!practitioner.firstName) {
        setPopupMessage("Please enter your first name.");
        setLoading(true);
        setStatus(true);
      } else if (!practitioner.lastName) {
        setPopupMessage("Please enter your last name.");
        setLoading(true);
        setStatus(true);
      } else if (!practitioner.email || !validateEmail(practitioner.email)) {
        setPopupMessage("Please enter a valid email address.");
        setLoading(true);
        setStatus(true);
      } else if (
        !practitioner.emergencyContactNumber ||
        practitioner.emergencyContactNumber.length < 11 ||
        practitioner.emergencyContactNumber.length > 13
      ) {
        setPopupMessage(
          "Please enter a contact number between 11-13 digits."
        );
        setLoading(true);
        setStatus(true);
      } else if (!practitioner.postalAddressLine1) {
        setPopupMessage("Please enter a postal address line 1.");
        setLoading(true);
      } else if (!practitioner.state) {
        setPopupMessage("Please provide your state to proceed.");
        setStatus(true);
        setLoading(true);
      } else if (!practitioner.city) {
        setPopupMessage("Please enter your city to proceed.");
        setLoading(true);
        setStatus(true);
      } else if (!practitioner.zipOrPostalCode) {
        setPopupMessage("Please enter your postcode to proceed.");
        setLoading(true);
        setStatus(true);
      } else if (!practitioner.hearAboutus) {
        setPopupMessage("Please select where you heard about us before continuing.");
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
        try {
          const res = await axios.post(
            `${process.env.REACT_APP_BASE_URL}/practitioner/add`,
            {
              firstName: practitioner.firstName.trim(),
              lastName: practitioner.lastName.trim(),
              email: practitioner.email.trim(),
              password: password.trim(),
              ahrpa: practitioner.ahpraNumber.trim(),
              clinicalName: practitioner.clinicalName.trim(),
              emergencyPhone: practitioner.emergencyContactNumber.trim(),
              address1: practitioner.postalAddressLine1.trim(),
              address2: practitioner.postalAddressLine2.trim(),
              state: practitioner.state.trim(),
              city: practitioner.city.trim(),
              zip: practitioner.zipOrPostalCode.trim(),
              roleId: 2,
              source: practitioner.hearAboutus.trim(),
            }
          );

          if (res.status === 201) {
            const createdTime = new Date();
            const state = {
              email: practitioner.email,
              user: practitioner?.user,
              createdAt: createdTime,
            };

            navigate("/verify-email", { state });

            setPractitioner({
              firstName: "",
              lastName: "",
              ahpraNumber: "",
              clinicalName: "",
              email: "",
              emergencyContactNumber: "",
              postalAddressLine1: "",
              postalAddressLine2: "",
              state: "",
              city: "",
              zipOrPostalCode: "",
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

            return;
          } else if (
            error?.response?.data?.err ||
            error?.response?.status === 403
          )
            if (error?.request) {
              setPopupMessage("No response from the server".toLowerCase());
              setLoading(true);
              setStatus(true);
            } else {
              setPopupMessage("An error occurred while making the request".toLowerCase());
              setLoading(true);
              setStatus(true);
            }
        }
      }
    } catch (err) {
      setPopupMessage("Error processing this request");
      setLoading(true);
      setStatus(true);
    }
  };

  // useEffect(() => {
  //   axios
  //     .get(
  //       "https://pkgstore.datahub.io/core/world-cities/world-cities_json/data/5b3dd46ad10990bca47b04b4739a02ba/world-cities_json.json"
  //     )
  //     .then((res) => {
  //       // Filter data for United Kingdom

  //       setData(res.data);
  //       const ukData = res.data.filter((item) => item.country === "Australia");

  //       // Extract unique subcountries from the filtered data
  //       const uniqueSubcountries = [
  //         ...new Set(ukData.map((item) => item.subcountry)),
  //       ];

  //       // Set the unique subcountries in the state
  //       setState(uniqueSubcountries);
  //     })
  //     .catch((err) => console.log(err));
  // }, []);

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
        <input
          className="Name"
          type="text"
          value={practitioner.firstName}
          onChange={(e) => handleFirstName(e.target.value)}
          placeholder="First Name"
        />
        <input
          className="Name"
          type="text"
          value={practitioner.lastName}
          onChange={(e) => handleLastName(e.target.value)}
          placeholder="Last Name"
        />

        <input
          className="lname"
          type="text"
          placeholder="AHPRA Number (Optional)"
          value={practitioner.ahpraNumber}
          onChange={(e) => handleAhpraNumber(e.target.value)}
        />
        <input
          className="Name"
          type="text"
          placeholder="Clinical Name (Optional)"
          value={practitioner.clinicalName}
          onChange={(e) => handleCliniName(e.target.value)}
        />
        <input
          className="email"
          type="email"
          placeholder="Email"
          value={practitioner.email}
          onChange={(e) => handleEmail(e.target.value)}
        />
        <input
          className="pas"
          type="text"
          placeholder="Contact Number"
          value={practitioner.emergencyContactNumber}
          onChange={(e) => handleEmergencyContact(e.target.value)}
          onFocus={() => {
            if (!practitioner.emergencyContactNumber) {
              setPractitioner({ ...practitioner, emergencyContactNumber: '+61' })
            }
          }}
          onBlur={() => {
            if (practitioner.emergencyContactNumber === '+61') {
              setPractitioner({ ...practitioner, emergencyContactNumber: '' })
            }
          }}
        />
        <input
          className="Name"
          type="text"
          placeholder="Address Line 1 "
          value={practitioner.postalAddressLine1}
          onChange={(e) => handlePostalAddressLine1(e.target.value)}
        />
        <input
          className="Name"
          type="text"
          placeholder="Address Line 2"
          value={practitioner.postalAddressLine2}
          onChange={(e) => handlePostalAddressLine2(e.target.value)}
        />

        <input
          className="Name"
          type="text"
          placeholder="City/Suburb"
          value={practitioner.city}
          onChange={(e) => handleCity(e.target.value)}
        />

        {/* <select
          name="city"
          className="arrow-select"
          id="city"
          value={practitioner.city}
          onChange={(e) => handleCity(e)}
        >
          <option value={""} selected disabled>
            Select City
          </option>
          {cities?.map((city) => (
            <option value={city.name}>{city.name}</option>
          ))}
        </select> */}

        {/* <select
          name="State"
          id="State"
          className="arrow-select"
          value={practitioner.state}
          onChange={(e) => handleState(e)}
        >
          <option value={""} selected disabled>
            Select State
          </option>
          {state?.map((state) => (
            <option value={state}>{state}</option>
          ))}
        </select> */}

        <input
          className="Name"
          type="text"
          placeholder="State"
          value={practitioner.state}
          onChange={(e) => handleState(e.target.value)}
        />

        <input
          className="Name "
          type="text"
          placeholder="Post Code"
          value={practitioner.zipOrPostalCode}
          onChange={(e) => handleZipOrPostalCode(e.target.value)}
        />
        <div className="password-input mb-4">
          <input
            className="pas"
            placeholder="Password "
            type={showPassword ? "text" : "password"}
            value={password}
            onChange={(e) => handlePasswordChange(e.target.value)}
          />
          <span className="password-toggle mob-password-toggle" onClick={togglePasswordVisibility}>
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
              <li> <i className={`fa-solid ${passwordReuirements?.hasSpecialChar ? "fa-check" : "fa-xmark"}`}></i>1 Special Character Required</li>
              <li> <i className={`fa-solid ${passwordReuirements?.minimumEight ? "fa-check" : "fa-xmark"}`}></i>Minimum 8 Characters Required</li>
            </ul>
          </div>
        </div>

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

        {/* <div className="disc-box-chk">
        <span>
          <input type="checkbox" name="chckboox" id="" />
        </span>
        <span>I would like to retain my 10% discount as commission</span>
      </div>
      <div className="disc-box-chk">
        <span>
          <input type="checkbox" name="chckboox" id="" />
        </span>
        <span>I would like to retain my 10% discount</span>
      </div>
      <h5 className="bank-det-head">
        Bank account details for commission payments
      </h5>
      <input className="Name" type="text" placeholder="Account Name" />
      <input className="Name" type="text" placeholder="BSB" />
      <input className="Name" type="text" placeholder="Account Number" /> */}
        <div className="validation-wrap">
          <div className="how did">
            <h1>How did you hear about us?</h1>
            <div className="row hear-about-us-main">
              {/* <div className="col-lg-6">
              <input
                type="radio"
                className="btn-check"
                name="referralSource"
                id="referralSourceOption" // Add an id to uniquely identify this radio button
              />
              <label
                className="btn btn-outline-primary"
                htmlFor="referralSourceOption"
              >
                Friend or family member
              </label>
            </div>
            <div className="col-lg-6">
              <input
                type="radio"
                className="btn-check"
                name="referralSource"
                id="referralSourceOption1" // Add an id to uniquely identify this radio button
              />
              <label
                className="btn btn-outline-primary"
                htmlFor="referralSourceOption1"
              >
                Instagram
              </label>
            </div>
            <div className="col-lg-6">
              <input
                type="radio"
                className="btn-check"
                name="referralSource"
                id="referralSourceOption2" // Add an id to uniquely identify this radio button
              />
              <label
                className="btn btn-outline-primary"
                htmlFor="referralSourceOption2"
              >
                Facebook
              </label>
            </div>
            <div className="col-lg-6">
              <input
                type="radio"
                className="btn-check"
                name="referralSource"
                id="referralSourceOption13" // Add an id to uniquely identify this radio button
              />
              <label
                className="btn btn-outline-primary"
                htmlFor="referralSourceOption13"
              >
                Tik Tok
              </label>
            </div>
            <div className="col-lg-6">
              <input
                type="radio"
                className="btn-check"
                name="referralSource"
                id="referralSourceOption4" // Add an id to uniquely identify this radio button
              />
              <label
                className="btn btn-outline-primary"
                htmlFor="referralSourceOption4"
              >
                Online advertisement
              </label>
            </div>
            <div className="col-lg-6">
              <input
                type="radio"
                className="btn-check"
                name="referralSource"
                id="referralSourceOption15" // Add an id to uniquely identify this radio button
              />
              <label
                className="btn btn-outline-primary"
                htmlFor="referralSourceOption15"
              >
                Google search
              </label>
            </div>
            <div className="col-lg-6">
              <input
                type="radio"
                className="btn-check"
                name="referralSource"
                id="referralSourceOption6" // Add an id to uniquely identify this radio button
              />
              <label
                className="btn btn-outline-primary"
                htmlFor="referralSourceOption6"
              >
                News article
              </label>
            </div>
            <div className="col-lg-6">
              <input
                type="radio"
                className="btn-check"
                name="referralSource"
                id="referralSourceOption17" // Add an id to uniquely identify this radio button
              />
              <label
                className="btn btn-outline-primary"
                htmlFor="referralSourceOption17"
              >
                Influencer/Ambassador
              </label>
            </div>
            <div className="col-lg-6">
              <input
                type="radio"
                className="btn-check"
                name="referralSource"
                id="referralSourceOption18" // Add an id to uniquely identify this radio button
              />
              <label
                className="btn btn-outline-primary"
                htmlFor="referralSourceOption18"
              >
                Other
              </label>
            </div>
             */}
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
                <div className="col-lg-6" key={index}>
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
        <p className="bank-det-head">
          In submitting my request to signup to the practitioner portal I agree
          to <br />
          Optima's <a href="#"> terms and condition </a> and
          <a href="#"> privacy policy</a>
        </p>
        {/* <input className="inpt-submit" type="submit" value="Create Account" /> */}
        <button type="submit" className="viewdemo viewtest">
          <span> Create Account </span>
        </button>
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

export default Acc_Register_Practitioner;
