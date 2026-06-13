import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import Accordion from "react-bootstrap/Accordion";
import { getCookie } from "../../assets/helpers/Helpers";
import ErrorPopup from "../../Components/Popups/ErrorPopup";
import { useSelector, useDispatch } from "react-redux";
import { customerProfileUpdated } from "../../assets/Store/reducers/CurrentUser";
function CustomerProfiletab() {
  const token = getCookie();
  const dispatch = useDispatch();
  const { currentUser } = useSelector((state) => state.currentUser);

  const [dateOfBirth, setDateOfBirth] = useState("");
  const [australiaCities, setAustraliaCities] = useState([]);
  const [australisState, setAustraliaState] = useState([]);

  const [popUpMessage, setPopUpMessage] = useState("");
  const [handleShow, setHandleSHow] = useState(false);

  const [cities, setCities] = useState([]);
  const [state, setState] = useState({
    id: currentUser?.id,
    firstName: currentUser?.firstName,
    lastName: currentUser?.lastName,
    gender: currentUser?.gender,
    dob: currentUser?.dob,
    address: currentUser?.address,
    state: currentUser?.state,
    city: currentUser?.city,
    mobile: currentUser?.mobile,
    email: currentUser?.email,
    zip: currentUser?.zip,
  });

  const handleEmail = (event) => {
    let text = event.target.value;
    if (text === "") {
      setState({ ...state, email: "" });
    } else if (text.length > 60) {
      return;
    } else {
      setState({ ...state, email: text.toLowerCase() });
    }
  };
  const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  let regex;

  const handleNameState = (key, text) => {
    regex = new RegExp("^[a-zA-Z\\s]+$");
    if (text === "") {
      setState({ ...state, [key]: "" });
    } else if (text.length > 40) {
      return;
    } else if (regex.test(text)) {
      setState({ ...state, [key]: text });
    }
  };

  const handleGender = (e) => {
    setState({
      ...state,
      gender: e.target.value,
    });
  };

  const handleDOB = (e) => {
    setState({
      ...state,
      dob: e.target.value,
    });
  };

  const handleAddress = (e) => {
    let text = e.target.value;
    if (text === "") {
      setState({ ...state, address: "" });
    } else if (text.length > 200) {
      return;
    } else {
      setState({ ...state, address: text });
    }
  };

  const handleState = (e) => {
    let value = e.target.value;
    regex = new RegExp("^[a-zA-Z\\s]+$");

    if (value === "") {
      setState({
        ...state,
        state: "",
      });
    } else if (regex.test(value)) {
      setState({
        ...state,
        state: e.target.value,
      });
    }
  };
  const handlezip = (value) => {
    const regex = new RegExp("^[0-9]+$");

    if (value === "") {
      setState({ ...state, zip: "" });
    } else if (value.length > 4) {
      return;
    } else if (regex.test(value)) {
      setState({ ...state, zip: value });
    }
  };
  const handleCity = (e) => {
    let value = e.target.value;
    regex = new RegExp("^[a-zA-Z\\s]+$");

    if (value === "") {
      setState({
        ...state,
        city: "",
      });
    } else if (regex.test(value)) {
      setState({
        ...state,
        city: e.target.value,
      });
    }
  };

  const handlePhoneNumber = (e) => {
    let text = e.target.value;
    regex = new RegExp("^\\+61\\d*$");
    if (text.length < 3) {
      return;
    } else if (text.length > 13) {
      return;
    } else if (regex.test(text)) {
      setState({ ...state, mobile: text });
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    try {
      if (!state.email || !validateEmail(state.email)) {
        setPopUpMessage("Please enter valid email");
        setHandleSHow(true);
      } else if (!state.firstName) {
        setPopUpMessage("Please enter your first name.");
        setHandleSHow(true);
      } else if (!state.lastName) {
        setPopUpMessage("Please enter Last name.");
        setHandleSHow(true);
      } else if (!state.dob) {
        setPopUpMessage("Please input your date of birth to proceed.");
        setHandleSHow(true);
      } else if (!state.address) {
        setPopUpMessage("Please provide your address to proceed.");
        setHandleSHow(true);
      } else if (!state.state) {
        setPopUpMessage("Please provide your state to proceed.");
        setHandleSHow(true);
      } else if (!state.city) {
        setPopUpMessage("Please enter your city to proceed.");
        setHandleSHow(true);
      } else if (
        !state.mobile ||
        state.mobile.length < 11 ||
        state.mobile.length > 13
      ) {
        setPopUpMessage(
          "Please enter a contact number between 11-13 digits."
        );
        setHandleSHow(true);
      } else {
        let config = {
          headers: {
            Authorization: `${token}`,
            "Content-Type": "application/json",
          },
        };
        const response = await axios.post(
          `${process.env.REACT_APP_BASE_URL}/customer/update-customer`,
          state,
          config
        );
        dispatch(customerProfileUpdated());
        setPopUpMessage(response?.data?.message);
        setHandleSHow(true);
      }
    } catch (err) {
      setPopUpMessage(err?.response?.data?.message);
      setHandleSHow(true);
    }
  };

  // useEffect(() => {
  //   const fetchState = async () => {
  //     try {
  //       const response = await axios.get(
  //         "https://pkgstore.datahub.io/core/world-cities/world-cities_json/data/5b3dd46ad10990bca47b04b4739a02ba/world-cities_json.json"
  //       );
  //       if (response?.data) {
  //         let allCities = response.data;
  //         let austCities = allCities.filter((item) => {
  //           return item?.country === "Australia"; // return all cities of australia
  //         });
  //         setAustraliaCities(austCities);
  //         setCities(austCities);

  //         let austState = austCities.map((item) => {
  //           return item?.subcountry;
  //         });

  //         austState = [...new Set(austState)];
  //         setAustraliaState(austState);
  //       }
  //     } catch (err) {}
  //   };
  //   fetchState();
  // }, []); // get cities

  useEffect(() => {
    setState({
      ...state,
      id: currentUser?.id,
      firstName: currentUser?.firstName,
      lastName: currentUser?.lastName,
      gender: currentUser?.gender,
      dob: currentUser?.dob,
      address: currentUser?.address,
      state: currentUser?.state,
      city: currentUser?.city,
      mobile: currentUser?.mobile,
      email: currentUser?.email,
      zip: currentUser?.zip,
    });
  }, [currentUser]);

  // useEffect(() => {
  //   if (state.state == "") {
  //     setState({
  //       ...state,
  //       state: "",
  //       city: "",
  //     });
  //   } else if (state.state) {
  //     const selectedState = state.state;
  //     let filteredCities = australiaCities.filter((item) => {
  //       return item.subcountry === selectedState;
  //     });
  //     setCities(filteredCities);
  //   }
  // }, [state.state, australiaCities]); // city depends on state

  return (
    <div className="tabprofile">
      <div className="detail-page-test">
        <h1>Profile</h1>
        <form onSubmit={handleSubmit}>
          <div className="test-field">
            <label htmlFor="">Email </label>
            <input type="email" value={state?.email} />
          </div>
          <div className="test-field">
            <label htmlFor="">First Name</label>
            <input
              type="text"
              value={state?.firstName}
              onChange={(text) =>
                handleNameState("firstName", text.target.value)
              }
            />
          </div>
          <div className="test-field">
            <label htmlFor="">Last Name</label>
            <input
              type="text"
              value={state?.lastName}
              onChange={(text) =>
                handleNameState("lastName", text.target.value)
              }
            />
          </div>
          <div className="test-field m-0">
            <label htmlFor="">Sex</label>
          </div>
          <div className="d-flex gap-3 mb-2 radio-btn-tb">
            <div className="d-flex align-baseline flex-column">
              <input
                type="radio"
                id="html"
                name="fav_language"
                value="Male"
                checked={state?.gender == "Male"}
                onChange={handleGender}
              />
              <label htmlFor="">Male</label>
            </div>
            <div className="d-flex align-baseline flex-column">
              <input
                type="radio"
                id="html2"
                name="fav_language"
                value="Female"
                checked={state?.gender == "Female"}
                onChange={handleGender}
              />
              <label htmlFor="">Female</label>
            </div>
          </div>
          <div className="test-field">
            <label htmlFor="">Date of Birth (DD/MM/YYYY) </label>
            {/* <input
              type="date"
              value={state?.dob?.split("T")[0]}
              onChange={handleDOB}
            /> */}

            <input
              type="date"
              placeholder="Date of Birth (DD/MM/YYYY)"
              className="pas date-in"
              value={state?.dob?.split("T")[0]}
              max={new Date(Date.now() - 86400000).toISOString().split("T")[0]} // 86400000 milliseconds = 1 day
              onChange={handleDOB}
            />
          </div>
          <div className="test-field">
            <label htmlFor="">Address </label>
            <input
              type="text"
              value={state?.address}
              onChange={handleAddress}
            />
          </div>

          <div className="test-field">
            <label htmlFor="">Postal Code</label>
            <input
              type="text"
              value={state?.zip}
              onChange={(e) => handlezip(e.target.value)}
            />
          </div>

          <div className="test-field cit-st">
            <div>
              <label htmlFor="">City</label>
              <input type="text" value={state?.city} onChange={handleCity} />
              {/* <select value={state?.city} onChange={handleCity}>
                <option value="">Select City</option>
                {cities.length > 0
                  ? cities.map((item, index) => (
                      <option key={index} value={item.name}>
                        {item.name}
                      </option>
                    ))
                  : []}
              </select> */}
            </div>
            <div>
              <label htmlFor="">State</label>
              <input type="text" value={state?.state} onChange={handleState} />
              {/* <select value={state?.state} onChange={handleState}>
                <option value="">Select states</option>
                {australisState.length > 0
                  ? australisState.map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))
                  : []}
              </select> */}
            </div>
          </div>

          <div className="test-field">
            <label htmlFor="">Phone Number</label>
            <input
              type="text"
              value={state?.mobile}
              onChange={handlePhoneNumber}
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

          <div className="test-btn d-flex justify-content-end">
            <button type="submit">Update</button>
          </div>
        </form>
        {handleShow && (
          <ErrorPopup
            text={popUpMessage}
            setText={setPopUpMessage}
            status={true}
            handleShow={setHandleSHow}
          />
        )}
      </div>
    </div>
  );
}

export default CustomerProfiletab;
