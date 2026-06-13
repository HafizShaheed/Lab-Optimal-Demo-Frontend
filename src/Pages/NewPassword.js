import React from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import Header from "../Components/Header/Header";
import Footer from "../Components/Footer/Footer";
import bannersideiconround from "../assets/images/bannersideiconround.png";
import { useEffect, useState } from "react";
import backarrow from "../assets/images/backarrow.png";
import emailicons from "../assets/images/lockpassword.png";
import axios from "axios";
import ErrorPopup from "../Components/Popups/ErrorPopup";


function NewPassword() {

  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [confirmpassword, setconfirmPassword] = useState("");
  const location = useLocation();
const navigate = useNavigate();
const [popupMessage, setPopupMessage] = useState("");
const [loading, setLoading] = useState(false);
const [status, setStatus] = useState(false);
  const [showconfirmPassword, setShowconfirmPassword] = useState(false);
  const [email,setEmail] = useState({
    email: ""
  })


  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  const toggleconfirmPasswordVisibility = () => {
    setShowconfirmPassword(!showconfirmPassword);
  };
 let regex;
  const validatePassword = (password) => {
    regex = new RegExp(
      "^(?=.*[a-z])(?=.*[A-Z])(?=.*\\d)(?=.*[@$+!%*?&])[A-Za-z\\d@$+!%*?&]{8,32}$"
    );

    return regex.test(password);
  };

  const validatePasswordMatch = () => {
    return password === confirmpassword;
  };

  const handleSubmitPassword = async (e) => {
    e.preventDefault();
    try {
      if (!password || !validatePassword(password)) {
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
          const response = await axios.post(
            `${process.env.REACT_APP_BASE_URL}/practitioner/new-password`,
            {
              email : email?.email.trim(),
              password: password.trim(),
             
            },
            {
              headers: {
                "Content-Type": "application/json",
              },
            }
          );

          // Show success popup upon successful submission
          setPopupMessage("Password updated successfully. You may now log in.");
          setLoading(true);
          setStatus(true);

          // Reset the form and redirect after a delay
          setTimeout(() => {
            setPassword("");
            setconfirmPassword("");
            setEmail("");
            navigate("/login");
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
    if (location.state) {
      const value = location.state;
      if (!value == "") {
  
        setEmail({ ...email, email: value });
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
          <img src={bannersideiconround} alt="" />
        </span>
        <div className="container-1600">
        <section className="form-sect-log verify">
        <div className="container">
          <div className="parent-box">
            <div className="parent-form-box">
              <div className="form-login-txt-parent">
                <div className="form-login-txt">
                  <h1>New Password</h1>
                </div>
                <form onSubmit={handleSubmitPassword}>

                <div className="input-form" style={{marginBottom:"20px"}}>
                  <label className="email" htmlFor="">
                    New Password
                  </label>
                  <div className="password-input">
        <input
          className="password"

          type={showPassword ? "text" : "password"}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <span className="password-toggle" onClick={togglePasswordVisibility}>
          <i
            className={`fa ${showPassword ? "fa-eye " : " fa-eye-slash"}`}
            aria-hidden="true"
          ></i>
        </span>
      </div>
                </div>

                <div className="input-form" style={{marginBottom:"20px"}}>
                  <label className="email" htmlFor="">
                    Confirm Password
                  </label>
                  <div className="password-input ">
        <input
          className="pas"
          type={showconfirmPassword ? "text" : "password"}
          value={confirmpassword}
          onChange={(e) => setconfirmPassword(e.target.value)}

        />
        <span
          className="password-toggle"
          onClick={toggleconfirmPasswordVisibility}
        >
          <i
            className={`fa ${
              showconfirmPassword ? "fa-eye " : " fa-eye-slash"
            }`}
            aria-hidden="true"
          ></i>
        </span>
      </div>
                  
                </div>

                <div className="form-grid">
                  <div className="form-txt">
                    <Link to="/VerificationCode">
                      {" "}
                      <img src={backarrow} alt="" />
                    </Link>
                    {/* <Link to="/Login">Change Password</Link> */}
                    <div  className="">
                            <button type="submit"  className="viewdemo viewtest">                            
                                <span className="">Change Password</span>
                            </button>
                   </div>
                  </div>
                </div>

                </form>
              </div>
              <div className="form-box-icn">
                <img src={emailicons} alt="" />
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
        </div>
      </section>



    </main>
  );
}

export default NewPassword;
