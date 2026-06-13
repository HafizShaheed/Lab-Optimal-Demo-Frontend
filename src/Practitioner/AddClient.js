import React, { useState, useEffect } from "react";
import PractitionerSIdebar from "./Component/PractitionerSIdebar";
import Select from 'react-select';
import { useSelector } from "react-redux";
import ErrorPopup from "../Components/Popups/ErrorPopup";
import axios from "axios";
import { CircularProgress } from "@mui/material";
import { getCookie } from "../assets/helpers/Helpers";
import socketIO from "socket.io-client";

const AddClient = () => {
  const customStyles = {
    control: (styles) => ({
      ...styles,
      backgroundColor: 'white', // Change background color of control
    }),
    option: (provided, state) => ({
      ...provided,
      backgroundColor: state.isSelected ? '#4f6367' : 'white', // Change background color of selected option
    }),
  };

  const token = getCookie();
  const [allCustomers, setAllCustomers] = useState([]);
  const [filteredCustomers, setFilteredCustomers] = useState([]);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  console.log("allCustomers>>>", allCustomers)

  const [upd, setUpd] = useState(false); // for refresh api

  // popup states
  const [show, handleShow] = useState(false);
  const [popUpText, setPopUpText] = useState('');
  const [isSuccess, setIsSuccess] = useState(false);
  // popup states

  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [selectedCustomer, setSelectedCustomer] = useState({
    value: '',
    label: '',
    id: ''
  });

  const resetState = () => {
    setSelectedCustomer({
      value: '',
      label: '',
      id: ''
    })
  }

  let config = {
    headers: {
      Authorization: `${token}`,
      "Content-Type": "application/json",
    },
  };

  const [isLoader, setIsloader] = useState(false);

  const { currentUser } = useSelector(store => store.currentUser); // practitioner information
  let { firstName, id } = currentUser; // practitioner

  let socket;
  useEffect(() => {
    (async () => {
      try {
        socket = await socketIO.connect(process.env.REACT_APP_BASE_URL);
        socket.on("connect_error", (error) => {
          console.error("WebSocket connection error:", error);
          socket.disconnect();
        });

        // Handle socket disconnect
        socket.on("disconnect", () => {
          console.log("WebSocket disconnected");
        });
      }
      catch (err) {
        console.error("ERROR", err);
        socket = null;
      }
    })()


    return () => {
      try {
        if (socketIO) {
          socketIO.off("notification");
          socketIO.off("storeUserInfo");
          socketIO.disconnect(); // Disconnect socket on component unmount
        }
      } catch (err) {
        console.error("Cleanup error:", err);
      }
    };
  }, []);

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const phoneRegex = /^[\d+\s]+$/;

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!selectedCustomer.value) {
      handleShow(true);
      setPopUpText('Please choose a customer.');
      setIsSuccess(false);
    } else if (!email) {
      handleShow(true);
      setPopUpText('Please type customer email.');
      setIsSuccess(false);
    }
    else if (!emailRegex.test(email)) {
      handleShow(true);
      setPopUpText('Please type valid customer email.');
      setIsSuccess(false);
    }
    else if (!phone) {
      handleShow(true);
      setPopUpText('Please type customer phone number.');
      setIsSuccess(false);
    }
    else {
      setIsloader(true);
      try {
        const res = await axios.post(`${process.env.REACT_APP_BASE_URL}/practitioner/build-connection/`,
          {
            customerName: selectedCustomer.label,
            practitionerId: id,
            practitionerName: firstName,
            customerEmail: email,
            phoneNumber: phone
          },
          config);
        if (res.data?.success) {
          if (socket) {
            socket.emit('practitionerClientRelation', { status: "REQUESTED", userId: selectedCustomer.id, practitionerName: firstName });
          }
          handleShow(true);
          setPopUpText('Request has been sent.');
          setIsSuccess(true);
          resetState();
          setEmail('');
          setPhone('');
          setUpd(!upd);
        }
      }
      catch (err) {
        handleShow(true);
        setPopUpText(err?.response?.data?.message);
      }
      setIsloader(false);
    }
  };

  const handleNameChange = (e) => {
    if (!e) {
      setFilteredCustomers([]);
      setIsDropdownOpen(false);
    }
    else {
      const filteredOptions = allCustomers.filter(option =>
        option?.label?.toLowerCase().includes(e ? e.toLowerCase() : "")
      );
      setFilteredCustomers(filteredOptions);
      setIsDropdownOpen(true);
    }
  };

  const handleChange = event => {
    if (!event) {
      resetState();
      setIsDropdownOpen(false);
    }
    else {
      setSelectedCustomer(event);
      setIsDropdownOpen(false);
    }
  };

  // const handlePhoneChange = (e) => {
  //   const inputPhone = e.target.value;
  //   if (phoneRegex.test(inputPhone) || inputPhone === '') {
  //     setPhone(inputPhone);
  //   }
  // };
   
  const handlePhoneChange = (e) => {
    console.log(e.target.value,"valuevaluevaluevalue");
    const value =e.target.value;
    let regex = new RegExp("^\\+61\\d*$");
    if (value.length < 3) {
      return;
    } else if (value.length > 13) {
      return;
    } else if (regex.test(value)) {
      setPhone(value);
    }
  };


  useEffect(() => {
    (async () => {
      try {
        const res = await axios.get(`${process.env.REACT_APP_BASE_URL}/customer/get-customers-for-practitioner/${id}`, config);
        let data = await res.data?.data;
        data = data.map((item) => (
          {
            value: item.id,
            label: item.firstName + ' ' + item.lastName,
            id: item.id
          }
        ));
        setAllCustomers(data);
      } catch (error) {
        console.error("ERROR", error);
      }
    })();
  }, [upd]);
  return (
    <div>
      {show &&
        <ErrorPopup handleShow={handleShow} text={popUpText} setText={setPopUpText} status={isSuccess} />
      }
      <div className="dashboards">
        <div className="container-1600">
          <div className="left-right-bar">
            <PractitionerSIdebar />

            <section className="admin-side-side mt-4">
              <div className="namecart">
                <div>
                  <h1 className="text-white mb-0">
                    Hi <b> {firstName || ''}!</b>
                  </h1>
                  <h4 className="text-white">
                    Welcome to Practitioner Dashboard
                  </h4>
                </div>
              </div>

              <div className="serum-steve-order2">
                <h1 >Add Clients information</h1>
                <form onSubmit={handleSubmit}>
                  <div>
                    <label htmlFor="">Customer Name</label>
                    <Select
                      placeholder="Customer Name"
                      value={selectedCustomer}
                      onInputChange={handleNameChange}
                      onChange={handleChange}
                      options={filteredCustomers}
                      isClearable
                      styles={customStyles}
                      menuIsOpen={isDropdownOpen}
                    />
                  </div>
                  <div>
                    <label htmlFor="">Email Address</label>
                    <input type="text" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="email" />
                  </div>
                  <div>
                    <label htmlFor="">Phone Number</label>
                    {/* <input type="text" value={phone} onChange={handlePhoneChange} placeholder="Phone Number"
                      style={{ marginBottom: "60px" }}
                    /> */}
                    <input
                      type="text"
                      value={phone}
                      onChange={handlePhoneChange}
                      placeholder="Phone Number"
                      onFocus={() => {
                        if (!phone) {
                          setPhone('+61');
                        }
                      }}
                      onBlur={() => {
                        if (phone === '+61') {
                          setPhone('');
                        }
                      }}
                      style={{ marginBottom: "60px" }}
                    />
                  </div>
                  <div className="w-50">

                    <button
                      className="biomarkeraddbtn blue text-white mob-biormarker-btn"
                      style={{ marginInlineStart: "auto" }}
                      type="submit"
                      disabled={isLoader}
                    >
                      {isLoader
                        ?
                        <CircularProgress className="me-2" size={20} style={{ color: 'white' }} />
                        : ''
                      }
                      Add Client
                    </button>
                  </div>
                </form>
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddClient;
