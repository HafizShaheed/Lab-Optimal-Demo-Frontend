
import React, { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from "react-router-dom";

import VerificationInput from "react-verification-input";
import Header from "../Components/Header/Header";
import bannersideiconround from "../assets/images/bannersideiconround.png";
import backarrow from "../assets/images/backarrow.png";
import rocketicon from "../assets/images/rocketicon.png";
import axios from 'axios';
import ErrorPopup from '../Components/Popups/ErrorPopup';
function VerificationCode() {
const [verfyCode, seteVerfyCode] = useState({
  code: "",
  email: ""
});
const location = useLocation();
const navigate = useNavigate();
const [popupMessage, setPopupMessage] = useState("");
const [loading, setLoading] = useState(false);
const [status, setStatus] = useState(false);
const code = (value) => {
  if (value.length > 4) {
    return;
  }
  seteVerfyCode({ ...verfyCode, code: value });
};

const handleSubmit = async (e) => {
  e.preventDefault();
  try {
    if (!verfyCode?.code) {
      setPopupMessage("Please enter code.");
      setLoading(true);
      setStatus(true);

    
    }  else {
      try {
        const response = await axios.post(
          `${process.env.REACT_APP_BASE_URL}/practitioner/verify-otp`,
          { 
            email :  verfyCode?.email.trim(),
            otp :  verfyCode?.code,
          },
          {
            headers: {
              "Content-Type": "application/json",
            },
          }
        );

        // Show success popup upon successful submission
        setPopupMessage("Code has been verified. You can now reset your password.");
        setLoading(true);
        setStatus(true);

        // Reset the form and redirect after a delay
        setTimeout(() => {
          seteVerfyCode({
           code: "",
          });
          navigate("/NewPassword", {
            state: verfyCode?.email,
          });
          
        }, 1000);
      } catch (error) {
        if (
          error?.response?.data?.err ||
          error?.response?.status === 400 ||
          error?.response?.status === 404 ||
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
};

useEffect(() => {
  if (location.state) {
    const value = location.state;
    if (!value == "") {

      seteVerfyCode({ ...verfyCode, email: value });
    }
  }else{
    navigate("/verify")
  }
},[])


  return (
    <main>
    <Header />
<section className="login-sect Login-one-screen">
      <span className="sidebannericon">
          {" "}
          <img src={bannersideiconround} alt="" />
        </span>

        <section className="form-sect-log verify verificode">
        <div className="container">
          <div className="parent-box">
            <div className="parent-form-box">
              <div className="form-login-txt-parent">
                <div className="form-login-txt">
               
                  <h1>Enter Verification Code</h1>
                  <p>Please enter code sent to your <br />
                    <Link >{verfyCode?.email}</Link></p>
                </div>
                <form onSubmit={handleSubmit}>

                <div className="input-form">
                  <label className="email" htmlFor="">
                  Verification Code
                  </label>
                    
                  <VerificationInput
                  placeholder=""
                  length={4}
                  validChars="0-9"
                  value={verfyCode?.code}
                  onChange={(value) => code(value)}  // Change here
                />
          
                </div>
                <div className="form-grid">
                  <div className="form-txt">
                  <Link to="/verify"> <img src={backarrow} alt="" /></Link>
                   {/* <Link to="/NewPassword">Confirm</Link> */}
                   <div  className="d-flex justify-content-center">
                            <button type='submit'  className="viewdemo viewtest">                            
                                <span className="">Submit</span>
                            </button>
                   </div>
                  </div>
                </div>
        
                </ form>
              </div>
              <div className="form-box-icn">
                <img src={rocketicon} alt="" />
              </div>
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
      </section>
      </section>



    </main>
  );
}

export default VerificationCode;
{{  }}