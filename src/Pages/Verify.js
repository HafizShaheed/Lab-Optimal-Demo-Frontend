import React, {  useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Header from "../Components/Header/Header";
import Footer from "../Components/Footer/Footer";
import backarrow from "../assets/images/backarrow.png";
import emailicons from "../assets/images/emailicons.png";
import axios from "axios";
import bannersideiconround from "../assets/images/bannersideiconround.png";
import ErrorPopup from "../Components/Popups/ErrorPopup";
import CircularProgress from '@mui/material/CircularProgress';
import Box from '@mui/material/Box';
function Verify() {
  const [email, setEmail] = useState({
    email: "",
  });
  const navigate = useNavigate();
  const [updateLoading, setUpdateLoading] = useState(false);
  const [popupMessage, setPopupMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState(false);
  const VrfyEmail = (value) => {
    if (value.length > 49) {
      return;
    }
    setEmail({ ...email, email: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setUpdateLoading(true);
      if (!email?.email) {
        setPopupMessage("Please enter email.");
        setLoading(false);
        setStatus(true);
        setUpdateLoading(false);  
      
      }  else {
        try {
          const response = await axios.post(
            `${process.env.REACT_APP_BASE_URL}/practitioner/forget-password`,
            { 
              email :  email?.email.trim(),
            },
            {
              headers: {
                "Content-Type": "application/json",
              },
            }
          );

          // Show success popup upon successful submission
          setPopupMessage("Verification email sent. Please check your inbox or spam.");
          setLoading(true);
          setStatus(true);

          // Reset the form and redirect after a delay
          setTimeout(() => {
            navigate("/VerificationCode", {
              state: email?.email,
            });
            setEmail({
             email: "",
            });
           
            
          }, 1000);
        } catch (error) {

          if (
            error?.response?.data?.err ||
            error?.response?.status === 400 ||
            error?.response?.status === 401 || error?.response?.status === 404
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
        }finally {
          setUpdateLoading(false); // Set loading to false after the request is completed
        }
      }
    } catch (err) {
    
      setPopupMessage("Error processing this request");
      setLoading(true);
    }
  };
  return (
    <main>
      <Header />
      <section className="login-sect Login-one-screen">
      <span className="sidebannericon">
          <img src={bannersideiconround} alt="" />
        </span>
      <section className="form-sect-log verify">
        <div className="container">
          <div className="parent-box">
            <div className="parent-form-box">
              <div className="form-login-txt-parent">
                <div className="form-login-txt">
                  <h1>Verify Your Account</h1>
                  <p>we will send a code to your email.</p>
                </div>
                <form onSubmit={handleSubmit}>

                <div className="input-form">
                  <label className="email" htmlFor="">
                    Enter Email ID
                  </label>
                  <input
                    type="email"
                    value={email.email}
                    onChange={(e) => VrfyEmail(e.target.value)}
                  />
                </div>
                <div className="form-grid">
                  <div className="form-txt">
                    <Link to="/login">
                      <img src={backarrow} alt="" />
                    </Link>
                    {/* <Link to="/VerificationCode">Submit</Link> */}
                    <div  className="d-flex justify-content-center">
                            <button type="submit"  className="viewdemo viewtest" 
                             disabled={updateLoading} 
                            >                            
                               
                               {updateLoading ? (
                                  <Box sx={{ display: 'flex' }}>
                                    <CircularProgress className="verify-loader" />
                                  </Box>
                                ) : (
                                  <span className="">
                                    Submit
                                  </span>
                                )}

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
      </section>


      {/* <Footer /> */}
    </main>
  );
}

export default Verify;
