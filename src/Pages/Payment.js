import React, { useEffect, useState, useContext, useRef } from "react";
import { useLocation, useNavigate } from "react-router-dom";
// import { DesktopDatePicker } from '@mui/x-date-pickers/DesktopDatePicker';

// import plusSheild from '../../assets/images/Icon ionic-ios-arrow-round-forward.png'
import { Link } from "react-router-dom";
import Header from "../Components/Header/Header";
import Footer from "../Components/Footer/Footer";
import Modal from "react-bootstrap/Modal";
import Optimalogo from "../assets/images/optimalogo.png";
import visa from "../assets/images/visa.png";
import mastercard from "../assets/images/mastercard.png";
import paypal from "../assets/images/paypal.png";
import { CartContext } from "../assets/context/Cart";
import { getCookie } from "../assets/helpers/Helpers";
import ErrorPopup from "../Components/Popups/ErrorPopup";
import axios from "axios";
import { CardElement, useStripe, useElements } from "@stripe/react-stripe-js";

import { loadStripe } from "@stripe/stripe-js";
import { useSelector } from "react-redux";
import { CircularProgress } from "@mui/material";
import socketIO from "socket.io-client";

const Payment = () => {
  const [loader, setLoader] = useState(false);
  const { getCartTotal, emptyCart } = useContext(CartContext);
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
  const navigate = useNavigate();
  const { pathname } = useLocation();

  // const refPractitioner = location.state === null ? false : true;
  const token = getCookie();
  const payload = token.split(".");
  const payloadValue = JSON.parse(atob(payload[1]));
  const userId = payloadValue?.id;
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

  const refPractitioner =
    localStorage.getItem("referringPractitioner") === "true";

  const [show, setShow] = useState(false);
  const [popupMessage, setPopupMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState(false);
  const dateRef = useRef(null);

  const handleClose = () => {
    setShow(false)
    navigate("/Products");
  };
  const handleShow = () => setShow(true);

  const [orderInfo, setOrderInfo] = useState({
    customerId: "",
    total: parseFloat(getCartTotal()).toFixed(2),
    products: JSON.parse(localStorage.getItem("cartItems")),
    practitionerView: refPractitioner,
    specialInstructions: "",
  });

  const [cardInformations, setCardInformations] = useState({
    firstName: "",
    lastName: "",
    cardNumber: "",
    expiryDate: "",
    cvc: "",
  });

  console.log(cardInformations, "cardInformationscardInformationscardInformations");
  const handleInputChange = (fieldName, value) => {
    let regex;

    switch (fieldName) {
      case "firstName":
      case "lastName":
        regex = new RegExp("^[a-zA-Z\\s]+$");
        if (value.length > 15) {
          return;
        }
        break;
      case "cardNumber":
        regex = new RegExp("^[0-9 -]*$");
        if (value.length > 19) {
          return;
        }

        // Remove any non-numeric characters
        const sanitizedCardNumber = value.replace(/\D/g, "");

        // Format the card number with spaces for better readability
        const formattedCardNumber = sanitizedCardNumber
          .replace(/(\d{4})/g, "$1 ")
          .trim();

        setCardInformations({
          ...cardInformations,
          [fieldName]: formattedCardNumber,
        });
        return;

      case "expiryDate":
        regex = new RegExp("^(0[1-9]|1[0-2])\/?([0-9]{2})?$");
        if (value.length > 5) {
          return;
        }

        // Remove any non-numeric characters and slashes
        const sanitizedExpiryDate = value.replace(/[^\d]/g, "");

        // Split the sanitized value into month and year parts
        const monthPart = sanitizedExpiryDate.slice(0, 2);
        const yearPart = sanitizedExpiryDate.slice(2, 4);

        // Validate month and year
        const isValidMonth = monthPart.length === 0 || (monthPart.length <= 2 && parseInt(monthPart, 10) <= 12);
        const isValidYear = yearPart.length === 0 || (yearPart.length <= 2 && parseInt(yearPart, 10) <= 99);

        // Format the expiry date with a slash if both month and year are valid
        let formattedExpiryDate = "";
        if (isValidMonth && isValidYear) {
          formattedExpiryDate = sanitizedExpiryDate
            .replace(/(\d{2})(\d{2})/, "$1/$2")
            .trim();
        }

        // Update the state with the formatted value
        setCardInformations({
          ...cardInformations,
          [fieldName]: formattedExpiryDate,
        });
        return;




      case "cvc":
        // Validation logic for the CVC field
        regex = new RegExp("^[0-9]+$");
        if (value.length > 3) {
          return;
        }
        break;

      default:
        break;
    }

    if (value === "" || (regex && !regex.test(value))) {

      setCardInformations({ ...cardInformations, [fieldName]: "" });
    } else {
      setCardInformations({ ...cardInformations, [fieldName]: value });
    }
  };

  // const openDatePicker = () => {
  //   dateRef.current.type = "month";
  //   dateRef.current.focus(); // Focus on the input field
  //   console.log("openDatePicker")
  // };

  const minLength = 19;
  // const cardExpiryDate = new Date(cardInformations.expiryDate);
  // cardExpiryDate.setHours(0, 0, 0, 0);

  // Get current date and set time to midnight
  // const currentDate = new Date();
  // currentDate.setHours(0, 0, 0, 0);

  const isFutureExpiryDate = (expiryDate) => {
    const currentDate = new Date();
    const currentYear = currentDate.getFullYear() % 100; // Get last two digits of the year
    const currentMonth = currentDate.getMonth() + 1; // Month is 0-indexed, so add 1

    const [expiryMonth, expiryYear] = expiryDate.split('/').map(Number);

    if (expiryYear > currentYear || (expiryYear === currentYear && expiryMonth >= currentMonth)) {
      return true; // Expiry date is in the future
    }
    return false; // Expiry date is not in the future
  };

  // Example usage
  console.log(isFutureExpiryDate('12/34')); // true
  console.log(isFutureExpiryDate('01/23')); // Depends on the current date



  // stripe payment method  start
  const stripePromise = loadStripe(
    "pk_test_51NXgnpLOeeIlTonLjIIhkuE44Tnhn5u2fQdZS5F4r79fqQdsKpUIqVtvwH81QdzTqdDGpXSKFxWkc3XdvdyojxvT002lt8FCvi"
  );

  const handleOnClickSave = async (e) => {
    setLoader(true);
    e.preventDefault();

    try {
      if (!cardInformations.firstName) {
        setPopupMessage("Please enter your first name.");
        setLoading(true);
        setStatus(true);
        setLoader(false);
      } else if (!cardInformations.lastName) {
        setPopupMessage("Please enter your last name.");
        setLoading(true);
        setLoader(false);
        setStatus(true);
      } else if (!cardInformations?.cardNumber) {
        setPopupMessage("Please enter your card number.");
        setLoading(true);
        setLoader(false);
        setStatus(true);
      } else if (cardInformations.cardNumber.length < minLength) {
        setPopupMessage("Card number must be at least 16 characters long.");
        setLoading(true);
        setLoader(false);
        setStatus(true);
      } else if (!cardInformations?.expiryDate) {
        setPopupMessage("Please enter your cards expiry date.");
        setLoading(true);
        setLoader(false);
        setStatus(true);
      }
      else if (!isFutureExpiryDate(cardInformations?.expiryDate)) {
        setPopupMessage("Card expiry date cannot be in the past.");
        setLoading(true);
        setLoader(false);
        setStatus(true);
      }
      else if (!cardInformations?.cvc) {
        setPopupMessage("Please enter your CVC number");
        setLoading(true);
        setLoader(false);
        setStatus(true);
      } else if (cardInformations?.cvc.length < 3) {
        setPopupMessage("Invalid CVC");
        setLoading(true);
        setLoader(false);
        setStatus(true);
      } else {
        // Step 1: Create a payment intent on your backend
        const totalBeforeTax = parseFloat(orderInfo.total)
        const totalAfterTax = (orderInfo.total * 1.1).toFixed(2);
        console.log("check gst", totalBeforeTax, totalAfterTax)
        const intentResponse = await axios.post(
          `${process.env.REACT_APP_BASE_URL}/order/payment`,
          // `https://optimaapi.webdevelopmentsolution.com.au/order/payment`,
          {
            total: parseFloat(totalAfterTax),

            products: orderInfo.products,
          }, // Amount should be in cents
          {
            headers: {
              Authorization: `${token}`,
              "Content-Type": "application/json",
            },
          }
        );

        const clientSecret = intentResponse?.data?.clientSecret;

        // Step 2: Confirm the payment on the client side with customer details
        // Assuming stripe is an instance of Stripe.js
        try {
          const stripe = await stripePromise;

          const paymentIntent = await stripe.confirmCardPayment(clientSecret, {
            payment_method: {
              card: {
                number: cardInformations.cardNumber,
                exp_month: cardInformations.expiryDate.slice(0, 2),
                exp_year: cardInformations.expiryDate.slice(3, 5),
                cvc: cardInformations.cvc,
              },
              billing_details: {
                name: `${cardInformations.firstName} ${cardInformations.lastName}`,
                email: email,
                // Add any other relevant billing details
              },
            },
            // Add any other parameters your integration requires
            // For example, you can add a description or metadata
          });

          if (
            paymentIntent &&
            paymentIntent?.error?.code === "payment_intent_unexpected_state"
          ) {

            try {
              try {
                const res = await axios.post(
                  `${process.env.REACT_APP_BASE_URL}/order/add`,

                  {
                    customerId: orderInfo.customerId,
                    total: totalAfterTax,
                    products: orderInfo.products,
                    practitionerView: orderInfo.practitionerView,
                    specialInstructions: orderInfo.specialInstructions.trim(),
                  },
                  {
                    headers: {
                      Authorization: `${token}`,
                      "Content-Type": "application/json",
                    },
                  }
                );
                console.log("iorder add res", res)



                if (res.status === 201) {
                  console.log("in success modal")
                  handleShow();
                  setTimeout(() => {
                    localStorage.removeItem("referringPractitioner");
                    emptyCart();
                    setOrderInfo({
                      specialInstructions: "",
                    });
                    // handleClose();
                    // navigate("/ProducFts");
                  }, 1000);
                  setLoader(false);

                  // Socket Notification
                  if (socket) {
                    socket.emit('OrderStatusChange', { status: "CREATED", userId, name: res?.data?.invoiceNumber });
                  }

                }
              } catch (error) {
                console.log("error>>>", error)

                setLoader(false);

                if (
                  error?.response?.data?.err ||
                  error?.response?.status === 400 ||
                  error?.response?.status === 404 ||
                  error?.response?.status === 403 ||
                  error?.response?.status === 401
                ) {
                  let message = error.response?.data.error
                    ? error.response?.data.error
                    : error?.response?.data?.message;
                  setPopupMessage(message);
                  setLoading(true);
                  setStatus(true);
                  setLoader(false);

                  return;
                } else if (
                  error?.response?.data?.err ||
                  error?.response?.status === 403
                )
                  if (error?.request) {
                    setPopupMessage("No response from the server");
                    setLoading(true);
                    setStatus(true);
                    setLoader(false);
                  } else {
                    setPopupMessage(
                      "An error occurred while making the request"
                    );
                    setLoading(true);
                    setStatus(true);
                    setLoader(false);
                  }
              }
            } catch (error) {
              setLoader(false);
              console.log("error>>>", error)

            }
          } else {
            setLoader(false);

            // Handle other cases
          }
        } catch (error) {
          setLoader(false);
          console.log("error>>>", error)


        }

        // Step 3: If payment is successful, complete the order on your backend
      }
    } catch (error) {
      console.error(error.message);
      setLoader(false);

      if (error?.response?.status === 403) {
        setPopupMessage(error?.response?.data?.error);
        setLoading(true);
        setStatus(true);
        setLoader(false);

        return;
      }

      setPopupMessage("An error occurred while processing the payment.");
      setLoading(true);
      setStatus(true);
      setLoader(false);
    }
  };

  const gotoProduct = () => {
    navigate("/Products");
  };

  const handleSpecialInstructions = (e) => {
    let value = e.target.value;
    if (value.length < 251) {
      setOrderInfo((prevOrderInfo) => ({
        ...prevOrderInfo,
        specialInstructions: value,
      }));
    }
  };
  function getCurrentMonth() {
    const today = new Date();
    const month = today.getMonth() + 1; // JavaScript months are 0-based
    const year = today.getFullYear();
    return `${year}-${month < 10 ? `0${month}` : month}`;
  }

  useEffect(() => {
    if (userId) {
      setOrderInfo((prevOrderInfo) => ({
        ...prevOrderInfo,
        customerId: userId,
      }));
    }
  }, [userId]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <main>
      <div className="main express-checkout payments-pg">
        <Header />
        <section className="express-checkout-sec ">
          <div className="container-1600">
            <div className="express-heading" style={{ opacity: "0" }}>
              <h2 style={{ color: "#DBDBDB" }}>Payment Method</h2>
              <p style={{ color: "#959595" }}>
                Please enter your details below to complete your purchase
              </p>
            </div>
            <div className="express-heading" style={{ padding: "0" }}>
              <h2>Payment Method</h2>
              <p>Please enter your details below to complete your purchase</p>
            </div>
            <div className="details-cart-grid">
              <div className="pay-method">
                <div className="innerpaymentdv">
                  <div className="payform">
                    <div className="pay-type">
                      <img src={visa} alt="" />
                      <img src={mastercard} alt="" />
                      <img src={paypal} alt="" />
                    </div>
                    <div className="oncredit">
                      <div className="pay-meth ab">
                        <input type="checkbox" id="checkbox" />

                        <label
                          htmlFor="checkbox"
                          checked={true}
                          style={{ color: "black" }}
                        >
                          Credit Card
                        </label>
                        <br />
                      </div>
                      <p>
                        Safe money transfer using your bank account, vis,
                        Maestro, Discover, American Express., etc
                      </p>
                      <hr />
                    </div>

                    <div className="row">
                      <div className="col-lg-6">
                        <div className="formgroup ">
                          <label htmlFor="">First Name</label>
                          <input
                            type="text"
                            placeholder="First Name"
                            value={cardInformations?.firstName}
                            onChange={(e) =>
                              handleInputChange("firstName", e.target.value)
                            }
                            required
                          />
                        </div>
                      </div>
                      <div className="col-lg-6">
                        <div className="formgroup">
                          <label htmlFor="">Last Name</label>
                          <input
                            type="text"
                            placeholder="Last Name"
                            value={cardInformations?.lastName}
                            onChange={(e) =>
                              handleInputChange("lastName", e.target.value)
                            }
                            required
                          />
                        </div>
                      </div>
                      <div className="col-lg-6 mt-3">
                        <div className="formgroup">
                          <label htmlFor="">Card Number</label>
                          <input
                            type="text"
                            placeholder=""
                            value={cardInformations?.cardNumber}
                            onChange={(e) =>
                              handleInputChange("cardNumber", e.target.value)
                            }
                          />
                        </div>
                      </div>
                      <div className="col-lg-3 mt-3">
                        <div className="formgroup expiry-dt">
                          <label htmlFor="">Expiry Date</label>

                          {/* <input
                            ref={dateRef}
                            type="text"
                            placeholder="mms/yy"
                            className="pas"
                            min={new Date().toISOString().slice(0, 7)} // Set minimum value to current month
                            value={cardInformations.expiryDate}
                            onChange={(e) =>
                              handleInputChange("expiryDate", e.target.value)
                            }
                            // onClick={openDatePicker}
                            onFocus={() => { (dateRef.current.type = "month"); openDatePicker() }}
                            onBlur={() => (dateRef.current.type = "text")}
                            required
                          /> */}
                          <input
                            type="text"
                            className="pas"
                            value={cardInformations.expiryDate}
                            onChange={(e) => handleInputChange("expiryDate", e.target.value)}
                            placeholder="MM/YY"
                            required
                          />



                        </div>
                      </div>
                      <div className="col-lg-3 mt-3">
                        <div className="formgroup">
                          <label htmlFor="">CVV</label>
                          <input
                            type="text"
                            placeholder=""
                            value={cardInformations?.cvc}
                            onChange={(e) =>
                              handleInputChange("cvc", e.target.value)
                            }
                            required
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                {/* <div className="method-paypal d-flex jus">
                  <div className="oncredit">
                    <div className="pay-meth ab">
                      <input type="checkbox" id="checkbox" />
                      <label className="first-check" htmlFor="checkbox" />
                      <label htmlFor="checkbox" style={{ color: "black" }}>
                        PayPal
                      </label>
                      <br />
                    </div>
                    <p>
                      Safe money transfer using your bank account, vis, Maestro,
                      Discover, American Express, etc
                    </p>
                  </div>
                  <div className="pay-type">
                    <img src={paypal} alt="" />
                  </div>
                </div> */}
                <div>
                  {/* <button
                    onClick={() => navigate(-1)}
                    className="view-more-btn"
                  >
                    Back
                  </button> */}
                  <button
                    onClick={() => navigate(-1)}
                    className="view-more-btn"
                  >
                    Back
                  </button>
                </div>
              </div>

              <div className="order-side">
                <div className="cnfrm-order-main">
                  <div className="order">
                    <div className="cnfrm-heading">
                      <h2>Confirm Order</h2>
                    </div>
                    <div className="hrmone-qty-price">
                      {orderInfo?.products?.map((item, index) => (
                        <div
                          className="putnum"
                          key={index}
                          style={{ borderBottom: "2px solid var(--Slate)" }}
                        >
                          <div>
                            <p>{item?.name}</p>
                          </div>
                          <div>
                            <p>
                              {item.quantity} x{" "}
                              {item.salePrice > 0
                                ? item?.salePrice?.toFixed(2)
                                : item?.regularPrice?.toFixed(2)}{" "}
                              <br />{" "}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="sub-total">
                      <span className="total-order">Sub Total:</span>
                      <span className="total-price">${orderInfo.total}</span>
                    </div>
                    <div className="sub-total">
                      <span className="total-order">GST:</span>
                      <span className="total-price">${((orderInfo.total) * 0.1).toFixed(2)}</span>
                    </div>
                    <div className="sub-total">
                      <span className="total-order">Total:</span>
                      <span className="total-price">${((orderInfo.total) * 1.1).toFixed(2)}</span>
                    </div>

                    <div className="add-cmnts use-copn">
                      <div className="pay-meth">
                        {/* <input type="radio" id="checkbox1"  onChange={(e)=>{handlePractitioner(false)}} />
                        <label className="first-check" htmlFor="checkbox1" />
                        <label >I need a practitioner</label> */}
                        {/* <input
                          type="radio"
                          id="css"
                          name="fav_language"
                          value="CSS"
                        />
                        <label htmlFor="css">
                          Add comments about your order
                        </label> */}
                      </div>
                    </div>

                    <div className="age-date">
                      <p>Special Instructions</p>
                      <input
                        type="text"
                        placeholder="Enter Instructions"
                        value={orderInfo.specialInstructions}
                        onChange={handleSpecialInstructions}
                      />
                    </div>

                    <div className="by-cmplting">
                      <p>
                        by completing this order you agree to the{" "}
                        <span>Terms &amp; Conditions</span>
                      </p>
                    </div>
                    {/* <div className="pay-meth ab">
                      <h1>Payment Method</h1>
                      <input type="checkbox" id="checkbox" />
                      <label className="first-check" htmlFor="checkbox" />
                      <label htmlFor="checkbox">Pay with SecurePay</label>
                    </div> */}

                    <div className="d-flex justify-content-center mt-4">
                      <button
                        className="viewdemo viewtest "
                        onClick={handleOnClickSave}
                        disabled={loader}
                      >
                        {" "}
                        {loader ? (
                          <CircularProgress size={20} />
                        ) : (
                          <span> Purchase</span>
                        )}
                      </button>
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
              <img className="modal-optima-logo" src={Optimalogo} alt="" />
              <h1>Thank you for the Purchase</h1>
              <button onClick={handleClose}>Back To Home</button>
            </div>
          </Modal.Body>
        </Modal>
      </div>
    </main>
  );
};

export default Payment;
