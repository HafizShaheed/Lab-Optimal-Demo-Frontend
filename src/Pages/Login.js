import React, { useEffect, useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";

import Header from "../Components/Header/Header";
import Footer from "../Components/Footer/Footer";
import ErrorPopup from "../Components/Popups/ErrorPopup";
import axios from "axios";
import { storeCookie, getCookie } from "../assets/helpers/Helpers";

function Login({ setToken }) {
  const [login, setLogin] = useState({
    email: "",
    password: "",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [popupMessage, setPopupMessage] = useState("");

  const [error, setError] = useState(false);
  const [loading, setLoading] = useState(false);

  const [text, setText] = useState("");
  const [status, setStatus] = useState(false);
  const [remember, setRemember] = useState(false);
  const [customerAddress, setCustomerAddress] = useState("/CustomerDashboard");


  const navigate = useNavigate();
  const location = useLocation();

  const loginEmail = (values) => {

    setLogin({ ...login, email: values });
  };
  const loginPassword = (values) => {
    setLogin({ ...login, password: values });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(false);

    if (!login.email || !login.password) {
      setError(true);
      setText("Kindly Fill all the fields");
      return;
    } else {
      try {
        const res = await axios.post(
          `${process.env.REACT_APP_BASE_URL}/user/login`,
          {
            email: login.email,
            password: login.password,
          }
        );

        if (res.status === 200) {
          if (remember) {
            localStorage.setItem("email", login.email);
          }

          storeCookie(res.data.token);
          setToken(res.data.token);
        }

        const value = getCookie();

        setTimeout(() => {
          if (value) {
            const payload = value.split(".");
            const payloadValue = JSON.parse(atob(payload[1]));
            console.log("payloadValue>>>", payloadValue)
            if (
              payloadValue.role === "1" ||
              payloadValue.role === "4" ||
              payloadValue.role === "5" ||
              payloadValue.role === "12"
            ) {
              console.log("one>>>")
              navigate("/AdminPanel");
            } else if (payloadValue.role === "2") {
              navigate("/PractitionerDashboard");
            } else if (payloadValue.role === "3") {
              navigate(customerAddress);
            } else {
              console.log("two>>>")
              navigate("/login");
            }
          }
        }, 1000);
      } catch (err) {
        console.log("err>>>", err)
        if (err?.response?.status === 401 || err?.response?.status === 403) {
          setText("Invalid email or password.");
          setError(true);
        } else if (err?.response?.status === 400) {
          setText("Kindly fill all the fields");
          setError(true);
        } else if (err?.response?.status === 408) {
          setText("Your Account Has Been Deactivated");
          setError(true);
        } else if (err?.response?.status === 409) {
          setPopupMessage("Please verify your account to login");
          setLoading(true);
          setStatus(true);

          // Reset the form and redirect after a delay
          setTimeout(() => {
            const state = { email: login.email, createdAt: err?.response?.data?.createdAt };
            navigate("/verify-email", { state });
          }, 3000);
        } else {
          setText("Something went wrong, please try again later.");
          setError(true);
        }
      }
    }
  };

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  // useEffect(() => {

  //   const token = getCookie()

  //   if(token)
  //   {
  //     navigate("/adminPanel")
  //     return
  //   }

  //   const email = localStorage.getItem("email");
  //   if (email) {
  //     setLogin({ ...login, email: email });
  //   }
  // }, []);

  useEffect(() => {
    if (location?.state?.fromProduct) {

      setCustomerAddress("/checkout")
    }
  }, []);

  return (
    <main>
      <Header />
      <section className="login-sect Login-one-screen">
        <span className="sidebannericon">
          {" "}
          <img
            src="https://generalwebdevelopment.s3.ap-southeast-2.amazonaws.com/images/bannersideiconround.png"
            alt=""
          />
        </span>
        <div className="container-1600">
          <div className="log-txt">
            <a className="login-click">
              <h1>Login</h1>
            </a>
            <Link to="/Register">
              <h1 className="reg">Register</h1>
            </Link>
          </div>
          <section className="form-sect-log">
            <div className="container">
              <div className="parent-box">
                <div className="parent-form-box">
                  <div className="form-login-txt-parent">
                    <div className="form-login-txt">
                      <h4>
                        <i>WELCOME BACK</i>
                      </h4>
                      <h1>Please  Login </h1>
                    </div>
                    <div className="form-align-parent">
                      {/* radio-check-direct  className */}
                      {/* <div className="align-items-start pb-2">
                      <input
                        type="radio"
                        name="customer"
                        id="customer"
                      />
                      <label
                        className="partici-character register align"
                        htmlFor="customer"
                      >
                        Customer
                      </label>

                      <input
                        type="radio"
                        name="practitioner"
                        id="practitioner"
                      />
                      <label
                        className="partici-character register align"
                        htmlFor="practitioner"
                      >
                        Practitioner
                      </label>
                      <input
                        type="radio"
                        name="practitioner"
                        id="admin"
                      />
                      <label
                        className="partici-character register align"
                        htmlFor="practitioner"
                      >
                        Admin
                      </label>
                    </div> */}
                    </div>
                    <form onSubmit={handleSubmit}>
                      <div className="input-form">
                        <label className="email" htmlFor="">
                          Email ID
                        </label>
                        <input
                          type="email"
                          required
                          value={login.email}
                          onChange={(e) => loginEmail(e.target.value)}
                        />

                        <div className="pass-forget">
                          <label className="password" htmlFor="">
                            Password
                          </label>
                          <label className="sec-pass" htmlFor="">
                            <Link to="/verify"> Forgot Password?</Link>
                          </label>
                        </div>
                        <div className="password-input">
                          <input
                            type={showPassword ? "text" : "password"}
                            required
                            placeholder=""
                            value={login.password}
                            onChange={(e) => loginPassword(e.target.value)}
                          />
                          <span
                            className="password-toggle mob-password-toggle"
                            onClick={togglePasswordVisibility}
                          >
                            <i
                              className={`fa ${showPassword ? "fa-eye " : " fa-eye-slash"
                                }`}
                              aria-hidden="true"
                            ></i>
                          </span>
                        </div>
                        <div className="prnt-error-txt py-2 m-0">
                          {error && text}
                        </div>
                      </div>

                      <div className="form-grid">
                        <div className="form-txt">
                          <input
                            id="remember"
                            type="checkbox"
                            checked={remember}
                            onChange={() => setRemember(!remember)}
                          />
                          <label htmlFor="remember">Remember me</label>
                        </div>
                      </div>
                      {/* <div className="form-btn">
              
                    <button to="">Login</button>
                  </div> */}

                      <div className="d-flex justify-content-center login-btn-main-1">
                        <button className="viewdemo viewtest">
                          <span className="">Login</span>
                        </button>
                      </div>
                    </form>
                  </div>
                  <div className="form-box-icn">
                    <img
                      src="https://generalwebdevelopment.s3.ap-southeast-2.amazonaws.com/images/pluslogin.png"
                      alt=""
                    />
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>

        {loading && (
          <ErrorPopup
            text={popupMessage}
            setText={setPopupMessage}
            status={status}
            handleShow={setLoading}
          />
        )}
      </section>
    </main>
  );
}

export default Login;
