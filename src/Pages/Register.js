import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { Link } from "react-router-dom";
import Acc_Register_Practitioner from "../Components/Acc_Register/Acc_Register_Practitioner";
import Acc_Register_Cust from "../Components/Acc_Register/Acc_Register_Cust";
import Header from "../Components/Header/Header";
import Alert from "@mui/material/Alert";
import * as React from "react";
import Snackbar from "@mui/material/Snackbar";
import Slide, { SlideProps } from "@mui/material/Slide";
import { Modal } from "react-bootstrap";
import Footer from "../Components/Footer/Footer";

function TransitionLeft(props) {
  return <Slide {...props} direction="up" />;
}

function Register() {
  const [userType, setUserType] = useState(0);

  const [showThanks, setShowThanks] = useState(false);
  const showThanksModal = () => setShowThanks(true);

  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  const [open, setOpen] = React.useState(false);
  const handleClick = () => {
    setOpen(true);
  };
  const handleClose = (event, reason) => {
    if (reason === "clickaway") {
      return;
    }
    setOpen(false);
  };

  return (
    <main>
      <Header />
      <section className="login-sect">
        <span className="sidebannericon">
          {" "}
          <img
            src="https://generalwebdevelopment.s3.ap-southeast-2.amazonaws.com/images/bannersideiconround.png"
            alt=""
          />
        </span>
        <h1 className="mean-title">
          {userType === 0 ? "Customer Program" : "Practitioner Program"}
        </h1>
        {/* {userType === 1 && (
          <p>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua
          </p>
        )} */}
        <div className="container-1600">
          <div className="log-txt">
            <Link to="/Login">
              <h1 className="reg">Login</h1>
            </Link>
            <a className="login-click">
              <h1>Register</h1>
            </a>
          </div>
        </div>
      </section>

      <section className="register-sec-sect">
        <div className="container-1600">
          <div className="register-form-box-parent">
            <div className="form-box-register">
              <div className="form-box-grid">
                <div className="form-box-side1">
                  <div className="form-box-side-txt">
                    <h1>Create new account as</h1>
                  </div>
                  {/* <form> */}
                  <div className="form-align-parent">
                    <div className="radio-check-direct">
                      <input
                        type="radio"
                        name="customer"
                        id="customer"
                        value={"0"}
                        checked={userType === 0}
                        onChange={() => setUserType(0)}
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
                        value={"1"}
                        checked={userType === 1}
                        onChange={() => setUserType(1)}
                      />
                      <label
                        className="partici-character register align"
                        htmlFor="practitioner"
                      >
                        Practitioner
                      </label>
                    </div>

                    {userType === 0 ? (
                      <Acc_Register_Cust
                        handleClick={handleClick}
                        showThanksModal={showThanksModal}
                      />
                    ) : (
                      <Acc_Register_Practitioner />
                    )}
                  </div>
                  {/* </form> */}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Snackbar
        anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
        TransitionComponent={TransitionLeft}
        open={open}
        autoHideDuration={6000}
        onClose={handleClose}
      >
        <Alert severity="error">This is an error message!</Alert>
      </Snackbar>

      <Modal
        className="thanksmodal"
        show={showThanks}
        onHide={() => setShowThanks(false)}
      >
        <Modal.Header closeButton></Modal.Header>
        <Modal.Body>
          <img
            src="https://generalwebdevelopment.s3.ap-southeast-2.amazonaws.com/images/optimalogo.png"
            alt=""
          />
          <h1>Thank You for Registration</h1>
          <p>
            An email has been sent to your registered email with your Login
            Credentials
          </p>
          <Link className="cr-acc" to="/Login">
            Continue
          </Link>
        </Modal.Body>
      </Modal>
    </main>
  );
}

export default Register;
