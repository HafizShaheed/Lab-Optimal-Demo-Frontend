import React, { useEffect, useState } from "react";
import Header from "../Components/Header/Header";
import { Link, useLocation, useNavigate } from "react-router-dom";
import Sidebar from "../Components/Sidebar";
import { useDispatch, useSelector } from "react-redux";
import { customerDetailGlobal } from "../assets/Store/reducers/customerDetail";
import { getCookie } from "../assets/helpers/Helpers";
import axios from "axios";
import ErrorPopup from "../Components/Popups/ErrorPopup";

function CustomerDetial({ socket }) {
  const dispatch = useDispatch();
  const { successData, error } = useSelector((store) => store.customerDetail);
  const token = getCookie();
  const location = useLocation();
  let userId = location.state;

  const [dateOfBirth, setDateOfBirth] = useState("");
  const [australiaCities, setAustraliaCities] = useState([]);
  const [australisState, setAustraliaState] = useState([]);

  const [popUpMessage, setPopupMessage] = useState("");
  const [handleShow, setHandleSHow] = useState(false);

  const [cities, setCities] = useState([]);
  const [customer, setCustomer] = useState({
    id: successData?.id,
    firstName: successData?.firstName,
    lastName: successData?.lastName,
    gender: successData?.gender,
    dob: successData?.dob,
    address: successData?.address,
    state: successData?.state,
    city: successData?.city,
    mobile: successData?.mobile,
    email: successData?.email,
    zip: successData?.zip,
  });

  const navigate = useNavigate();
  let regex;

  const handleFirstAndLastName = (key, value) => {
    regex = new RegExp("^[a-zA-Z\\s]+$");

    if (value === "") {
      setCustomer({ ...customer, [key]: "" });
    } else if (value.length > 40) {
      return;
    } else if (regex.test(value)) {
      setCustomer({ ...customer, [key]: value });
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

  const handlezip = (value) => {
    const regex = new RegExp("^[0-9]+$");

    if (value === "") {
      setCustomer({ ...customer, zip: "" });
    } else if (value.length > 4) {
      return;
    } else if (regex.test(value)) {
      setCustomer({ ...customer, zip: value });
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

  const handleState = (e) => {
    let value = e.target.value;
    regex = new RegExp("^[a-zA-Z\\s]+$");

    if (value === "") {
      setCustomer({
        ...customer,
        state: "",
      });
    } else if (regex.test(value)) {
      setCustomer({
        ...customer,
        state: value,
      });
    }
  };

  const handleCity = (e) => {
    let value = e.target.value;
    regex = new RegExp("^[a-zA-Z\\s]+$");

    if (value === "") {
      setCustomer({ ...customer, city: "" });
    } else if (regex.test(value)) {
      setCustomer({ ...customer, city: value });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (!customer.firstName) {
        setPopupMessage("Please enter your first name.");
        setHandleSHow(true);
      } else if (!customer.lastName) {
        setPopupMessage("Please enter your last name.");
        setHandleSHow(true);
      } else if (!customer.email || !validateEmail(customer.email)) {
        setPopupMessage("Please enter a valid email address.");
        setHandleSHow(true);
      } else if (
        !customer.mobile ||
        customer.mobile.length < 11 ||
        customer.mobile.length > 13
      ) {
        setPopupMessage(
          "Please enter a contact number between 11-13 digits."
        );
        setHandleSHow(true);
      } else if (!customer.address) {
        setPopupMessage("Please provide your address to proceed.");
        setHandleSHow(true);
      } else if (!customer.state) {
        setPopupMessage("Please provide your state to proceed.");
        setHandleSHow(true);
      } else if (!customer.city) {
        setPopupMessage("Please enter your city to proceed.");
        setHandleSHow(true);
      } else if (!customer.dob) {
        setPopupMessage("Please input your date of birth to proceed.");
        setHandleSHow(true);
      } else if (!customer.zip) {
        setPopupMessage("Please enter zip or postal code");
        setHandleSHow(true);
      } else if (!customer.gender) {
        setPopupMessage("Please choose your gender to proceed.");
        setHandleSHow(true);
      } else {
        try {
          const response = await axios.post(
            `${process.env.REACT_APP_BASE_URL}/customer/update-customer`,
            {
              id: userId,
              address: customer?.address.trim(),
              city: customer?.city.trim(),
              email: customer?.email.trim(),
              firstName: customer?.firstName.trim(),
              lastName: customer?.lastName.trim(),
              gender: customer?.gender.trim(),
              mobile: customer?.mobile.trim(),
              state: customer?.state.trim(),
              dob: customer.dob,
              zip: customer?.zip,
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
          setHandleSHow(true);
        } catch (error) {
          console.log(error);
          if (
            error?.response?.data?.err ||
            error?.response?.status === 400 ||
            error?.response?.status === 500 ||
            error?.response?.status === 401
          ) {
            setPopupMessage(error?.response?.data?.message);
            setHandleSHow(true);
            return;
          } else if (
            error?.response?.data?.err ||
            error?.response?.status === 404 ||
            error?.response?.status === 403
          )
            if (error?.request) {
              setPopupMessage(
                "No response from the server or Request failed with status code 404"
              );
              setHandleSHow(true);
            } else {
              setPopupMessage("An error occurred while making the request");
              setHandleSHow(true);
            }
        }
      }
    } catch (err) {
      setPopupMessage("Error processing this request");
      setHandleSHow(true);
    }
  };

  useEffect(() => {
    if (userId) {
      dispatch(customerDetailGlobal({ userId, token }));
    } else {
      navigate("/CustomerRequest");
    }
    // const fetchState = async () => {
    //   try {
    //     const response = await axios.get(
    //       "https://pkgstore.datahub.io/core/world-cities/world-cities_json/data/5b3dd46ad10990bca47b04b4739a02ba/world-cities_json.json"
    //     );
    //     if (response?.data) {
    //       let allCities = response.data;
    //       let austCities = allCities.filter((item) => {
    //         return item?.country === "Australia"; // return all cities of australia
    //       });
    //       setAustraliaCities(austCities);
    //       setCities(austCities);

    //       let austState = austCities.map((item) => {
    //         return item?.subcountry;
    //       });

    //       austState = [...new Set(austState)];
    //       setAustraliaState(austState);
    //     }
    //   } catch (err) {}
    // };
    // fetchState();
  }, []); // get cities

  useEffect(() => {
    setCustomer({
      ...customer,
      id: successData?.id,
      firstName: successData?.firstName,
      lastName: successData?.lastName,
      gender: successData?.gender,
      dob: successData?.dob,
      address: successData?.address,
      state: successData?.state,
      city: successData?.city,
      mobile: successData?.mobile,
      email: successData?.email,
      zip: successData?.zip,
    });
  }, [successData]);

  // useEffect(() => {
  //   if (customer.state == "") {
  //     setCustomer({
  //       ...customer,
  //       state: "",
  //       city: "",
  //     });
  //   } else if (customer.state) {
  //     const selectedState = customer.state;
  //     let filteredCities = australiaCities.filter((item) => {
  //       return item.subcountry === selectedState;
  //     });
  //     setCities(filteredCities);
  //   }
  // }, [customer.state, australiaCities]); // city depends on state

  return (
    <div className="dashboards">
      <div className="container-1600">
        <div className="left-right-bar">
          <Sidebar />

          <section className="admin-side-side equal-height
 table-boxes">
            <h1 className="mean-admin-title" style={{ fontWeight: "600" }}>
              {" "}
              <Link to="/CustomerRequest">
                <i className="fa-solid fa-chevron-left"></i>
              </Link>{" "}
              Customer Details
            </h1>
            <form onSubmit={handleSubmit}>
              <div className="detail-page-test">
                <h1>Profile</h1>
                <div className="test-field">
                  <label htmlFor="">First Name</label>
                  <input
                    type="text"
                    value={customer?.firstName}
                    // onChange={(e) =>
                    //   handleFirstAndLastName("firstName", e.target.value)
                    // }
                  />
                </div>

                <div className="test-field">
                  <label htmlFor="">Last Name</label>
                  <input
                    type="text"
                    placeholder=""
                    value={customer?.lastName}
                    // onChange={(e) =>
                    //   handleFirstAndLastName("lastName", e.target.value)
                    // }
                  />
                </div>

                <div className="test-field">
                  <label htmlFor="">Email</label>
                  <input
                    type="email"
                    value={customer?.email}
                    // onCanPlay={(e) => handleEmail(e.target.value)}
                  />
                </div>
                <div className="test-field m-0">
                  <label htmlFor="">Gender</label>
                </div>
                <div className="d-flex gap-3 mb-2 radio-btn-tb">
                  {["Male", "Female"].map((option, index) => (
                    <div
                      className="d-flex align-baseline flex-column"
                      key={index}
                      id={`referralSourceOption112${index}`}
                    >
                      <input
                        type="radio"
                        name="gender1"
                        value={option} // Set the value to the option text
                        // onChange={handleGender} // Attach the event handler
                        checked={customer.gender === option}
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

                <div className="test-field">
                  <label htmlFor="">Mobile</label>
                  <input
                    type="text"
                    value={customer?.mobile}
                    // onChange={(e) => handleContact(e.target.value)}
                  />
                </div>
                <div className="test-field">
                  <label htmlFor="">Date of Birth (DD/MM/YYYY) </label>
                  <input
                    type="date"
                    value={customer?.dob?.split("T")[0]}
                    // onChange={handleDOB}
                  />
                </div>

                <div className="test-field">
                  <label htmlFor="">Address</label>
                  <input
                    type="text"
                    value={customer?.address}
                    onChange={(e) => handleAddress(e.target.value)}
                  />
                </div>

                <div className="test-field">
                  <label htmlFor="">Postal Code</label>
                  <input
                    type="text"
                    value={customer?.zip}
                    onChange={(e) => handlezip(e.target.value)}
                  />
                </div>

                <div className="test-field cit-st">
                  <div>
                    <label htmlFor="">City</label>
                    <input
                      type="text"
                      value={customer?.city}
                      onChange={handleCity}
                    />
                    {/* <select
                      name="city"
                      id="city"
                      value={customer?.city}
                      onChange={(e) => handleCity(e)}
                      // disabled={role?.role === "5"}
                    >
                      <option value="" selected disabled>
                        Select City
                      </option>
                      {cities?.map((city, index) => (
                        <option key={index} value={city.name}>
                          {city.name}
                        </option>
                      ))}
                    </select> */}
                  </div>
                  <div>
                    <label htmlFor="">State</label>
                    <input
                      type="text"
                      value={customer?.state}
                      onChange={handleState}
                    />
                    {/* <select
                      name="State"
                      id="State"
                      value={customer?.state}
                      onChange={handleState}
                      // disabled={role?.role === "5"}
                    >
                      <option value={""} selected disabled>
                        Select State
                      </option>
                      {australiaCities.length > 0
                        ? australisState?.map((state, index) => (
                            <option key={index} value={state}>
                              {state}
                            </option>
                          ))
                        : []}
                    </select> */}
                  </div>
                </div>
              </div>
              <div
                className="test-btn"
                style={{ marginTop: "10px", marginBottom: "100px" }}
              >
                <button type="submit">Update</button>
              </div>
            </form>
          </section>
        </div>
      </div>
      {handleShow && (
        <ErrorPopup
          text={popUpMessage}
          setText={setPopupMessage}
          status={true}
          handleShow={setHandleSHow}
        />
      )}
    </div>
  );
}

export default CustomerDetial;
