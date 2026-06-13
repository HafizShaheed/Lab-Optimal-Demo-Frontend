import React, { useEffect, useState } from "react";
import Header from "../Components/Header/Header";
import { Link, useLocation, useNavigate } from "react-router-dom";
import Sidebar from "../Components/Sidebar";
import { getCookie, getRole } from "../assets/helpers/Helpers";
import axios from "axios";
import ErrorPopup from "../Components/Popups/ErrorPopup";

function PractitionerDetail() {
  const [popupMessage, setPopupMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState(false);
  const naivigate = useNavigate();
  const token = getCookie();
  const role = getRole();


  const location = useLocation();
  const [data, setData] = useState([]);
  const userId = location.state;
  const [practitioner, setPractitioner] = useState({
    firstName: "",
    lastName: "",
    ahpraNumber: "",
    clinicalName: "",
    email: "",
    emergencyContactNumber: "+61",
    postalAddressLine1: "",
    postalAddressLine2: "",
    state: "",
    city: "",
    zipOrPostalCode: "",
  });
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
  
  // const handleState = (e) => {
  //   const selectedState = e.target.value;

  //   setPractitioner({ ...practitioner, state: selectedState });

  //   let country = "Australia";

  //   // Filter the cities based on the selected country and state
  //   const filteredCities = data.filter(
  //     (item) => item.country === country && item.subcountry === selectedState
  //   );

  //   // Get unique cities by using a Set to eliminate duplicates
  //   const uniqueCities = Array.from(
  //     new Set(filteredCities.map((item) => item.name))
  //   );

  //   // Map the unique city names to objects containing the name property
  //   const uniqueCityObjects = uniqueCities.map((city) => ({ name: city }));


  //   // Update the 'cities' state with the unique city objects
  //   setCities(uniqueCityObjects);
  // };
  // const handleCity = (e) => {
  //   const value = e.target.value;
  //   setPractitioner({ ...practitioner, city: value });
  // };

  const handleState = (value) => {
    regex = new RegExp("^[a-zA-Z\\s]+$");

    if (value === "") {
      setPractitioner({ ...practitioner, state: "" });
    } else if (value.length > 20) {
      return;
    } else if (regex.test(value)) {
      setPractitioner({ ...practitioner, state: value });
    }
  };

  const handleCity = (value) => {
    regex = new RegExp("^[a-zA-Z\\s]+$");

    if (value === "") {
      setPractitioner({ ...practitioner, city: "" });
    } else if (value.length > 20) {
      return;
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
    if (role?.role!=="5") {
    try {
      if (!practitioner.firstName) {
        setPopupMessage("Please enter your first name.");
        setLoading(true);
      }  else if (!practitioner.lastName) {
        setPopupMessage("Please enter your last name.");
        setLoading(true);
      } else if (!practitioner.email || !validateEmail(practitioner.email)) {
        setPopupMessage("Please enter a valid email address.");
        setLoading(true);
      } else if (!practitioner.postalAddressLine1) {
        setPopupMessage("Please enter a postal address line");
        setLoading(true);
      } else if (!practitioner.state) {
        setPopupMessage("Please provide your state to proceed.");
        setLoading(true);
      }  else if (!practitioner.city) {
        setPopupMessage("Please enter your city to proceed.");
        setLoading(true);
      }
      else if (!practitioner.ahpraNumber) {
        setPopupMessage("Please enter a ahpra number");
        setLoading(true);
      }  
      else if (!practitioner.clinicalName) {
        setPopupMessage("Please enter a clinical name");
        setLoading(true);
      }  
      else if (!practitioner.zipOrPostalCode) {
        setPopupMessage("Please enter zip or postal code");
        setLoading(true);
      }  else {
        try {
          const response = await axios.post(
            `${process.env.REACT_APP_BASE_URL}/practitioner/update`,
            {
              id:`${userId}`,
              firstName :  practitioner.firstName.trim(),
              lastName :  practitioner.lastName.trim(),
              email :  practitioner.email.trim(),
              ahrpa :  practitioner.ahpraNumber.trim(),
              clinicalName :  practitioner.clinicalName.trim(),
              address1 :  practitioner.postalAddressLine1.trim(),
              address2 :  practitioner.postalAddressLine2.trim(),
              state :  practitioner.state.trim(),
              city :  practitioner.city.trim(),
              zip :  practitioner.zipOrPostalCode,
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
              postalAddressLine2: "",
              state: "",
              city: "",
              zipOrPostalCode: "",
               
            });
          
            naivigate('/practitioneradmin')
            
          }, 1000);
        } catch (error) {

          console.log(error);
          if (
            error?.response?.data?.err ||
            error?.response?.status === 400 ||
            error?.response?.status === 401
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
    }else{
      setPopupMessage("Unauthorized");
      setLoading(true);
      setStatus(true);
    }
  };


  useEffect(() => {
    if (location.state) {
      
    if (state.length > 0) {
      axios.get(`${process.env.REACT_APP_BASE_URL}/practitioner/get/${userId}`, {
          headers: {
            Authorization: `${token}`, 
            "Content-Type": "application/json",
            
          },
        })
        .then((response) => {
          const res = response?.data?.data;
          const filteredCities = data.filter(
            (item) => item.country === "Australia" && item.subcountry === res?.state
          );
          const uniqueCities = Array.from(
            new Set(filteredCities.map((item) => item.name))
          );
          const uniqueCityObjects = uniqueCities.map((city) => ({
            name: city,
          }));
          setCities(uniqueCityObjects);
          setPractitioner({
            firstName: res?.firstName,
            lastName: res?.lastName,
            ahpraNumber: res?.ahrpa,
            clinicalName: res?.clinicalName,
            email: res?.email,
            postalAddressLine1: res?.postalAddress1,
            postalAddressLine2: res?.address2,
            state: res?.state,
            city: res?.city,
            zipOrPostalCode: res?.zip,
          });
        })
        .catch((error) => {
          console.error("There was a problem with the Axios request:", error);
        });
    }}
  }, [state]);

  useEffect(() => {
    axios
      .get(
        "https://pkgstore.datahub.io/core/world-cities/world-cities_json/data/5b3dd46ad10990bca47b04b4739a02ba/world-cities_json.json"
      )
      .then((res) => {
        // Filter data for United Kingdom

        setData(res.data);
        const ukData = res.data.filter((item) => item.country === "Australia");

        // Extract unique subcountries from the filtered data
        const uniqueSubcountries = [
          ...new Set(ukData.map((item) => item.subcountry)),
        ];

        // Set the unique subcountries in the state
        setState(uniqueSubcountries);
      })
      .catch((err) => console.log(err, ""));
  }, []);


  return (

 <div className="dashboards">
      <div className="container-1600">
        <div className="left-right-bar">
          <Sidebar />

          <section className="admin-side-side pt-4 table-boxes">
            <h1
              className="mean-admin-title"
              style={{ fontWeight: "600" }}
            >
             
              <Link to="/practitioneradmin">
                <i className="fa-solid fa-chevron-left"></i>
              </Link>
              Practitioner Details
            </h1>
            <div className="detail-page-test">
              <h1>Profile</h1>
              <form onSubmit={handleSubmit}>
                <div className="test-field">
                  <label htmlFor="">Practitioner First Name</label>
                  <input type="text" placeholder="Alex"
                   value={practitioner.firstName}
                   onChange={(e) => handleFirstName(e.target.value)}
                   disabled={role?.role === "5"}

                   />
                </div>
                <div className="test-field">
                  <label htmlFor="">Practitioner Last Name</label>
                  <input type="text" placeholder="Hales" 
                  value={practitioner.lastName}
                  onChange={(e) => handleLastName(e.target.value)}
                  disabled={role?.role === "5"}
                  
                  />
                </div>
                <div className="test-field">
                  <label htmlFor="">AHPRA Number</label>
                  <input type="text" placeholder="03254856"
                      value={practitioner.ahpraNumber}
                      onChange={(e) => handleAhpraNumber(e.target.value)}
                   disabled={role?.role === "5"}
                      
                      />
                </div>

                <div className="test-field">
                  <label htmlFor="">Clinical Name</label>
                  <input type="text" placeholder="Dr. Alex" 
                     value={practitioner.clinicalName}
                     onChange={(e) => handleCliniName(e.target.value)}
                   disabled={role?.role === "5"}

                     />
                </div>

                <div className="test-field">
                  <label htmlFor="">Email Address</label>
                  <input type="email" placeholder="Alex@gmail.com"
                    value={practitioner.email}
                    disabled

                  />
                </div>

                <div className="test-field">
                  <label htmlFor="">Address Line 01</label>
                  <input type="text" placeholder="Dummyaddress,lorem,ipsum"
                   value={practitioner.postalAddressLine1}
                   onChange={(e) => handlePostalAddressLine1(e.target.value)}
                   disabled={role?.role === "5"}
                   
                   />
                </div>

                {/* <div className="test-field">
                  <label htmlFor="">Address Line 02</label>
                  <input type="text" placeholder="Dummyaddress,lorem,ipsum" 
                   value={practitioner.postalAddressLine2}
                   onChange={(e) => handlePostalAddressLine2(e.target.value)}
                   disabled={role?.role === "5"}
                   
                   />
                </div> */}

                <div className="test-field">
                  <label htmlFor="">state</label>
                  <input type="text" placeholder="State" 
                  value={practitioner.state}
                  onChange={(e) => handleState(e.target.value)}
                  disabled={role?.role === "5"}
                  
                  />
                </div>
                <div className="test-field">
                  <label htmlFor="">City</label>
                  <input type="text" placeholder="City" 
                  value={practitioner.city}
                  onChange={(e) => handleCity(e.target.value)}
                  disabled={role?.role === "5"}
                  
                  />
                </div>

                <div className="test-field">
                  <label htmlFor="">Zip Postal Code</label>
                  <input type="number" placeholder="54154165"
                  value={practitioner.zipOrPostalCode} 
                  onChange={(e)=>handleZipOrPostalCode(e.target.value)}
                disabled={role?.role === "5"}

                  />
                </div>

                <div className="test-btn">
                  <button type="submit"
                   >Update</button>
                </div>
              </form>
            </div>

          </section>
        </div>
      </div>
      {loading && (
        <ErrorPopup
          text={popupMessage}
          setText={setPopupMessage}
          status={status}
          handleShow={setLoading}
        />
      )}
    </div>
  );
}

export default PractitionerDetail;
