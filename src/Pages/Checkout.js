import React, { useEffect, useState, useContext } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import axios from "axios";
import { Link } from "react-router-dom";
import Header from "../Components/Header/Header";
import Footer from "../Components/Footer/Footer";
import Modal from "react-bootstrap/Modal";
import Optimalogo from "../assets/images/optimalogo.png";
import { CartContext } from "../assets/context/Cart";
import { useSelector } from "react-redux";

function Checkout() {
  const { cartItems, getCartTotal, getGST, decrementQuantity, incrementQuantity } =
    useContext(CartContext);
  const navigate = useNavigate();
  const { pathname } = useLocation();

  const [show, setShow] = useState(false);
  // const refPractitioner = localStorage.getItem("referringPractitioner") === 'true';
  // const [dateOfBirth, setDateOfBirth] = useState("");
  const [referringPractitioner, setReferringPractitioner] = useState(true);




  const { currentUser } = useSelector((state) => state.currentUser);
  let {
    firstName = "",
    lastName = "",
    email = "",
    dob = "",
    gender = "",
    city = "",
    zip = "",
    state = "",
    address = "",
    mobile = "",
  } = currentUser;

  // useEffect(() => {
  //   if (dob != "") {
  //     setDateOfBirth(dob.split("T")[0]);
  //   }
  // }, [dob]);

  const handleClose = () => setShow(false);

  // useEffect(() => {
  //   window.scrollTo(0, 0);
  //   setReferringPractitioner(refPractitioner)
  // }, [pathname]);

  const handlePaymentNavigate = () => {
    // Save the referringPractitioner state to localStorage
    localStorage.setItem("referringPractitioner", referringPractitioner);

    navigate("/Payment");
  };





  return (
    <main>
      <div className="main express-checkout">
        <Header />
        <section className="express-checkout-sec">
          <div className="container-1600">
            <div className="express-heading">
              <h2>Express Checkout</h2>
              <p>Please enter your details below to complete your purchase</p>
            </div>
            <div className="details-cart-grid">
              <div className="mb-detail-pathlogy">
                <div className="details-pathlogy">
                  <div className="define-pathlogy-heading">
                    <h3>Details for pathology referral</h3>
                  </div>
                  <div className="inputs-pathlogy-express">
                    <div className="frst-checkbox-path custom-check-box mt-0">
                      <input
                        type="checkbox"
                        key="ref-practitioner"
                        // checked
                        checked={referringPractitioner}
                        onChange={() => setReferringPractitioner((prevState) => !prevState)}
                        name=""
                        id="ref-practitioner"
                      />
                      <label htmlFor="ref-practitioner">
                        The referring practitioner may view my result
                      </label>
                    </div>
                    <div className="name-email-inpt">
                      <input
                        type="text"
                        name=""
                        defaultValue={firstName}
                        placeholder="First Name"
                        readOnly
                      />
                      <input
                        type="text"
                        name=""
                        defaultValue={lastName}
                        placeholder="Last Name"
                        readOnly
                      />
                      <input
                        type="email"
                        name=""
                        defaultValue={email}
                        placeholder="Email Address"
                        readOnly
                      />
                    </div>
                    <div className="age-inpt-1">
                      {/* <span>You must be over 18 to use the service</span> */}
                      <div className="age-inpt">
                        {/* <div className="age-date">
                          <p>DD/MM/YYYY</p>
                          <input
                            className="textbox-n"
                            type="date"
                            id="date"
                            placeholder="Date of birth"
                            defaultValue={dateOfBirth}
                          />
                        </div> */}
                        <div className="age-inpt-main">
                          <p className="gender-sex">Sex</p>
                          <div className="age-inpt-radio">
                            <input
                              className="radio-gender-express"
                              type="radio"
                              name="select"
                              id="option-1"
                              checked={gender == "Male"}
                              readOnly
                            />
                            <input
                              className="radio-gender-express"
                              type="radio"
                              name="select"
                              id="option-2"
                              checked={gender == "Female"}
                              readOnly
                            />
                            <label
                              htmlFor="option-1"
                              className="option option-1"
                            >
                              <span>M</span>
                            </label>
                            <label
                              htmlFor="option-2"
                              className="option option-2"
                            >
                              <span>F</span>
                            </label>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="address-inpt">
                      <input
                        type="text"
                        defaultValue={city}
                        name=""
                        placeholder="City"
                        readOnly
                      />
                      <input
                        type="text"
                        defaultValue={zip}
                        name=""
                        placeholder="Post Code"
                        readOnly
                      />
                      <input
                        type="text"
                        defaultValue={state}
                        name=""
                        placeholder="Region / State"
                        readOnly
                      />
                      <input
                        type="text"
                        defaultValue={address}
                        name=""
                        placeholder="Address"
                        readOnly
                      />
                      <input
                        type="text"
                        defaultValue={mobile}
                        name=""
                        placeholder="Phone Number"
                        readOnly
                      />
                    </div>
                  </div>
                </div>
                <div className="express-back-main">
                  <a className="view-more-btn" href="/">
                    Back
                  </a>
                </div>
              </div>
              <div className="order-side">
                <div className="cnfrm-order-main">
                  <div className="order">
                    <div className="cnfrm-heading">
                      <h2>Confirm Order</h2>
                    </div>
                    <div className="hrmone-qty-price">
                      {cartItems?.map((item) => (
                        <div
                          key={item?.id}
                          className="putnum"
                          style={{ borderBottom: "2px solid var(--Slate)" }}
                        >
                          <div>
                            <p>{item?.name}</p>
                            <div className="v-counter">
                              {/* <input
                                type="button"
                                className="minusBtn"
                                value="-"
                                onClick={() => decrementQuantity(item)}
                              /> */}
                              <input
                                type="text"
                                className="count"
                                value={item?.quantity}
                                readOnly
                              />{" "}
                              {/* <input
                                type="button"
                                className="plusBtn"
                                value="+"
                                onClick={() => incrementQuantity(item)}
                              /> */}
                            </div>
                          </div>
                          <div>
                            <p>
                              {item?.quantity} x{" "}
                              {parseFloat(item?.salePrice) > 0
                                ? parseFloat(item?.salePrice).toFixed(2)
                                : parseFloat(item?.regularPrice).toFixed(
                                  2
                                )}{" "}
                              <br />{" "}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                    <div className="sub-total">
                      <span className="total-order">Sub Total:</span>
                      <span className="total-price">
                        ${parseFloat(getCartTotal()).toFixed(2)}
                      </span>
                    </div>
                    <div className="sub-total">
                      <span className="total-order">GST:</span>
                      <span className="total-price">
                        ${parseFloat(getGST()).toFixed(2)}
                      </span>
                    </div>
                    <div className="sub-total">
                      <span className="total-order">Total:</span>
                      <span className="total-price">
                        ${parseFloat(getCartTotal() + getGST()).toFixed(2)}
                      </span>
                    </div>

                    <div className="by-cmplting mt-2">
                      <p>
                        By completing this order you agree to the{" "}
                        <span>Terms &amp; Conditions</span>
                      </p>
                    </div>
                    {/* <div className="pay-meth ab">
                      <h1>Payment Method</h1>
                      <input type="checkbox" id="checkbox" />
                      <label className="first-check" htmlFor="checkbox" />
                      <label htmlFor="checkbox">Pay with SecurePay</label>
                    </div> */}
                    {/* <div className="order-btn">
                      <Link to="/Payment">Order Now</Link>
                    </div> */}
                    <div className="d-flex justify-content-center mt-4">
                      <button style={cartItems?.length === 0 ? { cursor: "not-allowed" } : {}}
                        disabled={!cartItems?.length > 0}

                        onClick={handlePaymentNavigate}
                        className="viewdemo viewtest "
                      >
                        <span> {cartItems?.length === 0 ? "Empty Cart" : "Order Now"} </span>
                      </button>
                    </div>
                  </div>
                </div>
                {/* <div className="return-dash">
                  <Link to="/dashboard">
                    Return to dashboard{" "}
                    <div>
                      <img
                  src={plusSheild}
                  alt=""
                />
                    </div>
                  </Link>
                </div> */}
              </div>
            </div>
          </div>
        </section>
        <Footer />

        {/* thanks you modal */}

        <Modal
          className="thank-purchase"
          show={show}
          onHide={handleClose}
          size="xl"
          aria-labelledby="contained-modal-title-vcenter"
          centered
        >
          <Modal.Body>
            <div className="">
              <img src={Optimalogo} alt="" />
              <h1>Thank you for the Purchase</h1>
              <Link to="/">Back To Home</Link>
            </div>
          </Modal.Body>
        </Modal>
      </div>
    </main>
  );
}

export default Checkout;
