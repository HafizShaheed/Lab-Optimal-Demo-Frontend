import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Accordion from "react-bootstrap/Accordion";
import { getCookie } from "../../assets/helpers/Helpers";
import axios from "axios";
import ErrorPopup from "../../Components/Popups/ErrorPopup";

function TabProfile() {
  const [popupMessage, setPopupMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState(false);
  const naivigate = useNavigate();
  const [data, setData] = useState([]);
  const [practitioner, setPractitioner] = useState({
    firstName: "",
    lastName: "",
    ahpraNumber: "",
    clinicalName: "",
    email: "",
    emergencyContactNumber: "+61",
    postalAddressLine1: "",
    state: "",
    city: "",
    zipOrPostalCode: "",
    receiveNotification: "",
  });

  const token = getCookie();

  const payload = token.split(".");
  const payloadValue = JSON.parse(atob(payload[1]));
  const userId = payloadValue?.id;

  const [state, setState] = useState([]);
  const [cities, setCities] = useState([]);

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
    }
  };

  const handleCliniName = (value) => {
    regex = new RegExp("^[a-zA-Z\\s]+$");

    if (value === "") {
      setPractitioner({ ...practitioner, clinicalName: "" });
    } else if (value.length > 120) {
      return;
    } else if (regex.test(value)) {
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

  const handlePostalAddressLine1 = (value) => {
    if (value === "") {
      setPractitioner({ ...practitioner, postalAddressLine1: "" });
    } else if (value.length > 200) {
      return;
    } else {
      setPractitioner({ ...practitioner, postalAddressLine1: value });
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

  const handleState = (e) => {
    let value = e.target.value;
    regex = new RegExp("^[a-zA-Z\\s]+$");

    if (value === "") {
      setPractitioner({ ...practitioner, state: "" });
    } else if (regex.test(value)) {
      setPractitioner({ ...practitioner, state: value });
    }
  };
  const handleCity = (e) => {
    let value = e.target.value;
    regex = new RegExp("^[a-zA-Z\\s]+$");

    if (value === "") {
      setPractitioner({ ...practitioner, city: "" });
    } else if (regex.test(value)) {
      setPractitioner({ ...practitioner, city: value });
    }
  };

  const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (!practitioner.firstName) {
        setPopupMessage("Please enter your first name.");
        setLoading(true);
      } else if (!practitioner.lastName) {
        setPopupMessage("Please enter your last name.");
        setLoading(true);
      } else if (!practitioner.postalAddressLine1) {
        setPopupMessage("Please enter a postal address line");
        setLoading(true);
      } else if (!practitioner.state) {
        setPopupMessage("Please provide your state to proceed.");
        setLoading(true);
      } else if (!practitioner.city) {
        setPopupMessage("Please enter your city to proceed.");
        setLoading(true);
      } else if (!practitioner.ahpraNumber) {
        setPopupMessage("Please enter a ahpra number");
        setLoading(true);
      } else if (!practitioner.clinicalName) {
        setPopupMessage("Please enter a clinical name");
        setLoading(true);
      } else if (!practitioner.zipOrPostalCode) {
        setPopupMessage("Please enter zip or postal code");
        setLoading(true);
      } else {
        try {
          const response = await axios.post(
            `${process.env.REACT_APP_BASE_URL}/practitioner/update`,
            {
              id: `${userId}`,
              firstName: practitioner.firstName.trim(),
              lastName: practitioner.lastName.trim(),
              email: practitioner.email.trim(),
              ahrpa: practitioner.ahpraNumber.trim(),
              clinicalName: practitioner.clinicalName.trim(),
              address1: practitioner.postalAddressLine1.trim(),
              state: practitioner.state.trim(),
              city: practitioner.city.trim(),
              zip: practitioner.zipOrPostalCode,
            },
            {
              headers: {
                Authorization: `${token}`,
                "Content-Type": "application/json",
              },
            }
          );

          // Show success popup upon successful submission
          setPopupMessage("Form submitted successfully!");
          setLoading(true);
          setStatus(true);

          // Reset the form and redirect after a delay
          setTimeout(() => {
            setPractitioner({
              firstName: "",
              lastName: "",
              ahpraNumber: "",
              clinicalName: "",
              email: "",
              postalAddressLine1: "",
              state: "",
              city: "",
              zipOrPostalCode: "",
            });

            naivigate("/PractitionerDashboard");
          }, 1000);
        } catch (error) {
          if (
            error?.response?.data?.err?.email ||
            error?.response?.status === 400
          ) {
            setPopupMessage(error?.response?.data?.message);
            setLoading(true);
            return;
          } else if (
            error?.response?.data?.err ||
            error?.response?.status === 403
          )
            if (error?.request) {
              setPopupMessage("No response from the server");
              setLoading(true);
            } else {
              setPopupMessage("An error occurred while making the request");
              setLoading(true);
            }
        }
      }
    } catch (err) {
      setPopupMessage("Error processing this request");
      setLoading(true);
    }
  };

  useEffect(() => {
    axios
      .get(`${process.env.REACT_APP_BASE_URL}/practitioner/get/${userId}`, {
        headers: {
          Authorization: `${token}`,
          "Content-Type": "application/json",
        },
      })
      .then((response) => {
        const res = response?.data?.data;
        setPractitioner({
          firstName: res?.firstName,
          lastName: res?.lastName,
          ahpraNumber: res?.ahrpa,
          clinicalName: res?.clinicalName,
          email: res?.email,
          postalAddressLine1: res?.postalAddress1,
          state: res?.state,
          city: res?.city,
          zipOrPostalCode: res?.zip,
          receiveNotification: res?.receiveNotification,
        });
      })
      .catch((error) => {
        console.error("There was a problem with the Axios request:", error);
      });
  }, []);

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
  //     });
  // }, []);

  return (
    <div className="tabprofile ">
      <div className="detail-page-test">
        <h1>Profile</h1>
        <form onSubmit={handleSubmit}>
          <div className="test-field">
            <label htmlFor="">First Name</label>
            <input
              type="text"
              value={practitioner.firstName}
              onChange={(e) => handleFirstName(e.target.value)}
            />
          </div>

          <div className="test-field">
            <label htmlFor="">Last Name</label>
            <input
              type="text"
              value={practitioner.lastName}
              onChange={(e) => handleLastName(e.target.value)}
            />
          </div>

          <div className="test-field">
            <label htmlFor="">AHPRA Number</label>
            <input
              type="number"
              value={practitioner.ahpraNumber}
              onChange={(e) => handleAhpraNumber(e.target.value)}
            />
          </div>
          <div className="test-field">
            <label htmlFor="">Email Address</label>
            <input type="email" value={practitioner.email} disabled />
          </div>

          <div className="test-field">
            <label htmlFor="">Clinical Name</label>
            <input
              type="text"
              value={practitioner.clinicalName}
              onChange={(e) => handleCliniName(e.target.value)}
            />
          </div>

          <div className="test-field">
            <label htmlFor="">Address Line </label>
            <input
              type="text"
              value={practitioner.postalAddressLine1}
              onChange={(e) => handlePostalAddressLine1(e.target.value)}
            />
          </div>

          <div className="test-field cit-st">
            <div>
              <label htmlFor="">City</label>
              {/* <select
                name="city"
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
              <input
                type="text"
                value={practitioner.city}
                onChange={handleCity}
              />
            </div>
            <div>
              <label htmlFor="">State</label>
              {/* <select
                name="State"
                id="State"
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
                type="text"
                value={practitioner.state}
                onChange={handleState}
              />
            </div>
          </div>

          <div className="test-field">
            <label htmlFor="">Zip Postal Code</label>
            <input
              type="text"
              value={practitioner.zipOrPostalCode}
              onChange={(e) => handleZipOrPostalCode(e.target.value)}
            />
          </div>
          {/* <Accordion defaultActiveKey="0" className="accr-editpro">
            <Accordion.Item eventKey="1">
              <Accordion.Header>
                {" "}
                I would like to retain my 10% discount as commission
              </Accordion.Header>
              <Accordion.Body>
                I would like to retain my 10% discount as commission
              </Accordion.Body>
            </Accordion.Item>
          </Accordion> */}

          <div className="test-btn">
            <button typeof="submit">Update</button>
          </div>
        </form>

        {loading && (
          <ErrorPopup
            text={popupMessage}
            setText={setPopupMessage}
            status={status}
            handleShow={setLoading}
          />
        )}
      </div>
    </div>
  );
}

export default TabProfile;
