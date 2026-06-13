import React, { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Modal } from "react-bootstrap";
import CircularProgress from "@mui/material/CircularProgress";
import VerificationInput from "react-verification-input";
import Header from "../Header/Header";
import bannersideiconround from "../../assets/images/bannersideiconround.png";
import backarrow from "../../assets/images/backarrow.png";
import rocketicon from "../../assets/images/rocketicon.png";
import axios from "axios";
import ErrorPopup from "../Popups/ErrorPopup";

function VerifyEmail() {
  const [verfyCode, seteVerfyCode] = useState({
    code: "",
    email: "",
  });

  const [dynamicEndpoint, setDynamicEndpoint] = useState("");

  const location = useLocation();
  // console.log("location>>>", location)
  const navigate = useNavigate();

  // const [sessionModal, setSessionModal] = useState(false);
  // const [sessionModalMsg, setSessionModalMsg] = useState(false);
  const [isLoadingExist, setIsLoadingExist] = useState(false);
  const [sessionEnd, setSessionEnd] = useState(false);
  const [resendOTPTimer, setResendOTPTimer] = useState(false);
  const [popupMessage, setPopupMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState(false);
  const [remainingTime, setRemainingTime] = useState(600);
  const [otpVerifiedModal, setOtpVerifiedModal] = useState(false);
  const code = (value) => {
    if (value.length > 4) {
      return;
    }
    seteVerfyCode({ ...verfyCode, code: value });
  };

  console.log("remainingTime>>>", remainingTime)


  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!sessionEnd) {
      try {
        if (!verfyCode?.code) {
          setPopupMessage("Please enter code.");
          setLoading(true);
          setStatus(true);
        } else {
          setIsLoadingExist(true);
          try {
            const response = await axios.post(
              `${process.env.REACT_APP_BASE_URL}/${dynamicEndpoint}`,
              {
                email: verfyCode?.email.trim(),
                otp: verfyCode?.code,
              },
              {
                headers: {
                  "Content-Type": "application/json",
                },
              }
            );

            // Show success popup upon successful submission
            setOtpVerifiedModal("Email verified. Please log in to continue.");
          } catch (error) {
            console.log(error);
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
          setIsLoadingExist(false);
        }
      } catch (err) {
        setPopupMessage("Error processing this request");
        setLoading(true);
      }
    }
  };

  // const closeSessionModal = () => {
  //   setSessionModal(false);
  //   setSessionModalMsg(true);
  //   navigate("/Register");
  // };

  // formate time minute and second
  const formatTime = (seconds) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = Math.floor(seconds % 60);
    return `${minutes}:${remainingSeconds < 10 ? "0" : ""}${remainingSeconds}`;
  };

  // resend otp and timer restart
  const resendOTP = async () => {
    setIsLoadingExist(true);
    try {
      const config = {
        headers: {
          "Content-Type": "application/json",
        },
      };
      const response = await axios.post(
        `${process.env.REACT_APP_BASE_URL}/customer/otp-resend`,
        {
          email: verfyCode?.email,
        },
        config
      );
      if (response.status) {
        setSessionEnd(false);
        setResendOTPTimer(new Date());
      }
    } catch (err) {
      console.error("ERROR", err);
    }
    setIsLoadingExist(false);
  };

  useEffect(() => {
    if (location.state) {
      if (location?.state?.user == "customer") {
        setDynamicEndpoint("customer/verify-email");
      } else if (location?.state?.user == "practitioner") {
        setDynamicEndpoint("practitioner/verify-email");
      }
      const value = location?.state?.email;
      if (!value == "") {
        seteVerfyCode({ ...verfyCode, email: value });
      }
    } else {
      navigate("/Register");
    }
  }, []);

  useEffect(() => {
    let createdAt = location.state?.createdAt;

    if (!createdAt) {
      return;
    } else {
      createdAt = new Date(createdAt)
      console.log("abc>>>", createdAt, createdAt.getMinutes(), resendOTPTimer)

    }
    const endTime = new Date(resendOTPTimer ? resendOTPTimer : createdAt);
    if (resendOTPTimer) {
      endTime.setMinutes(resendOTPTimer.getMinutes() + 10);
    } else {
      endTime.setMinutes(createdAt.getMinutes() + 10);
    }

    const calculateRemainingTime = () => {
      const differenceTime = (endTime - new Date()) / 1000;
      if (differenceTime > 0) {
        setRemainingTime(differenceTime);
      } else {
        setRemainingTime(0);
        setSessionEnd(true);
        // setSessionModalMsg("Session Expired kindly register again");
        // setSessionModal(true);
      }
      console.log("calculateRemainingTime>>>", differenceTime)
    };

    // Initial calculation
    calculateRemainingTime();

    // Update every second
    const interval = setInterval(calculateRemainingTime, 1000);

    // Cleanup the interval when the component unmounts
    return () => clearInterval(interval);
  }, [resendOTPTimer]);

  const handleNavigateLogin = () => {
    setOtpVerifiedModal(false);
    navigate("/login");
  }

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
                    <p>
                      Please enter code sent to your <br />
                      <Link >{verfyCode?.email}</Link>
                    </p>
                    <h1>{formatTime(remainingTime)}</h1>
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
                        onChange={(value) => (sessionEnd ? null : code(value))} // Change here
                        disabled={sessionEnd}
                      />
                    </div>
                    <div className="form-grid">
                      <div className="form-txt">
                        {/* <Link to="/Register"> <img src={backarrow} alt="" /></Link> */}
                        {/* <Link to="/NewPassword">Confirm</Link> */}
                        {sessionEnd ? (
                          <div>
                            <p style={{ marginBottom: 10 }}>
                              Session expired. Please resend the OTP.
                            </p>
                            {isLoadingExist ? (
                              <CircularProgress style={{ color: "#4f6367" }} />
                            ) : (
                              <button
                                type="button"
                                onClick={resendOTP}
                                className="viewdemo viewtest"
                              >
                                <span className="">Resend OTP</span>
                              </button>
                            )}
                          </div>
                        ) : (
                          <div className="d-flex justify-content-center">
                            <button type="submit" className="viewdemo viewtest">
                              <span className="">Submit</span>
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  </form>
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
            {otpVerifiedModal &&
              <Modal
                className="logoutmodal delet-modale error-dynamic-modal"
                show={true}
              >
                <Modal.Body className="p-2">
                  <h1>{otpVerifiedModal}</h1>
                </Modal.Body>
                <Modal.Footer>
                  <button
                    style={{ backgroundColor: "#4f6367" }}
                    onClick={handleNavigateLogin}
                  >
                    Proceed
                  </button>
                </Modal.Footer>
              </Modal>
            }
          </div>
        </section>
      </section>
    </main>
  );
}

export default VerifyEmail;
