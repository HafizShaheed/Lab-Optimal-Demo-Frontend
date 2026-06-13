import React, { useEffect, useState, useContext } from "react";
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
import { CardElement, useStripe, useElements } from '@stripe/react-stripe-js';

import { loadStripe } from '@stripe/stripe-js';
import { useSelector } from "react-redux";


const Payment = () => {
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

  const refPractitioner =
    localStorage.getItem("referringPractitioner") === "true";


  const [show, setShow] = useState(false);
  const [popupMessage, setPopupMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState(false);

  const handleClose = () => setShow(false);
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
        regex = new RegExp("^\\d{1,4}(-\\d{1,4}){0,3}$");
        if (value.length > 19) {
          return;
        }
  
        // Remove existing hyphens before setting the state
        const sanitizedValue = value.replace(/-/g, '');
        const formattedValue = sanitizedValue.replace(/(\d{4})/g, '$1-').slice(0, 19);
        
        setCardInformations({ ...cardInformations, [fieldName]: formattedValue });
        return; 
        
        break;
  
        case "expiryDate":
          // Additional validation for date format
      
          // Validate expiry date against the current date
    
          break;
      
      
      
        
  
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

  // const handleOnClickSave = async (e) => {
  //   e.preventDefault();
  //   try {
  //     const res = await axios.post(
  //       `${process.env.REACT_APP_BASE_URL}/order/add`,
     
  //       {      
  //         customerId: orderInfo.customerId,
  //         total: parseFloat(orderInfo.total),
  //         products: orderInfo.products,
  //         practitionerView: orderInfo.practitionerView,
  //         specialInstructions: orderInfo.specialInstructions.trim(),
  //       },
  //       {
  //         headers: {
  //           Authorization: `${token}`,
  //           "Content-Type": "application/json",
  //         },
  //       }
     
  //     );

    
      
  //     if (res.status === 201) {
  //        setTimeout(() => {
  //         localStorage.removeItem("referringPractitioner");
  //         emptyCart();
  //         setOrderInfo({
  //           specialInstructions: ""
  //         });
  //         handleClose();
  //           navigate("/Products");
  //         }, 800);
  //       handleShow();
     

    
  //     }
  //   } catch (error) {
  //     if (
  //          error?.response?.data?.err ||
  //       error?.response?.status === 400 ||
  //       error?.response?.status === 404 ||
  //       error?.response?.status === 403 ||
  //       error?.response?.status === 401 
  //     ) {

  //       let message = error.response?.data.error ? error.response?.data.error : error?.response?.data?.message
  //       setPopupMessage(message);
  //       setLoading(true);
  //       setStatus(true);

  //       return;
  //     } else if (
  //       error?.response?.data?.err ||
  //       error?.response?.status === 403
        
  //     )
  //       if (error?.request) {
    

  //         setPopupMessage("No response from the server");
  //         setLoading(true);
  //         setStatus(true);
  //       } else {
  //         setPopupMessage("An error occurred while making the request");
  //         setLoading(true);
  //         setStatus(true);
  //       }
  //   }
   
  // };

  // stripe payment method  start
const stripePromise = loadStripe("pk_test_51NXgnpLOeeIlTonLjIIhkuE44Tnhn5u2fQdZS5F4r79fqQdsKpUIqVtvwH81QdzTqdDGpXSKFxWkc3XdvdyojxvT002lt8FCvi");







  const handleOnClickSave = async (e) => {
    e.preventDefault();

    try {

      if (!cardInformations.firstName) {
        setPopupMessage("Please enter your first name.");
        setLoading(true);
        setStatus(true);
      } else if (!cardInformations.lastName) {
        setPopupMessage("Please enter your last name.");
        setLoading(true);
        setStatus(true);
      } else if (!cardInformations?.cardNumber) {
        setPopupMessage("Please enter a card number.");
        setLoading(true);
        setStatus(true);
      }  else if (!cardInformations?.expiryDate) {
        setPopupMessage("Please enter a  expiry date.");
        setLoading(true);
        setStatus(true);
      }  else if (!cardInformations?.cvc) {
        setPopupMessage("Please enter a  CVC.");
        setLoading(true);
        setStatus(true);
      } else {
      // Step 1: Create a payment intent on your backend
      const intentResponse = await axios.post(
        `${process.env.REACT_APP_BASE_URL}/order/payment`,
        { total: parseFloat(orderInfo.total) * 100,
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
const stripe = await stripePromise;
    const { paymentIntent, error } = await stripe.confirmCardPayment(clientSecret, {
      payment_method: {
        card: {
          number: cardInformations.cardNumber,
          exp_month: cardInformations.expiryDate.slice(5, 7),
          exp_year: cardInformations.expiryDate.slice(0, 4),
          cvc: cardInformations.cvc,
        },
        billing_details: {
          name: `${cardInformations.firstName} ${cardInformations.lastName}`,
          email: email,
        },
      },
    });


    if (error) {
      console.error(error.message);
    } else if (paymentIntent.status === 'succeeded') {
    }

      // Step 3: If payment is successful, complete the order on your backend
      if (paymentIntent.status === 'succeeded') {
        try {
          const res = await axios.post(
            `${process.env.REACT_APP_BASE_URL}/order/add`,
        
            {      
              customerId: orderInfo.customerId,
              total: parseFloat(orderInfo.total),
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
    
        
          
          if (res.status === 201) {
            setTimeout(() => {
              localStorage.removeItem("referringPractitioner");
              emptyCart();
              setOrderInfo({
                specialInstructions: ""
              });
              handleClose();
                navigate("/Products");
              }, 800);
            handleShow();
        
    
        
          }
        } catch (error) {
          if (
              error?.response?.data?.err ||
            error?.response?.status === 400 ||
            error?.response?.status === 404 ||
            error?.response?.status === 403 ||
            error?.response?.status === 401 
          ) {
    
            let message = error.response?.data.error ? error.response?.data.error : error?.response?.data?.message
            setPopupMessage(message);
            setLoading(true);
            setStatus(true);
    
            return;
          } else if (
            error?.response?.data?.err ||
            error?.response?.status === 403
            
          )
            if (error?.request) {
        
    
              setPopupMessage("No response from the server");
              setLoading(true);
              setStatus(true);
            } else {
              setPopupMessage("An error occurred while making the request");
              setLoading(true);
              setStatus(true);
            }
        }
      }
    }
    } catch (error) {
      console.error(error.message);

      setPopupMessage("An error occurred while processing the payment.");
      setLoading(true);
      setStatus(true);
    }
  };
  
  const gotoProduct =() =>{
    navigate("/Products");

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
                  <form action="" className="payform">
                    <div className="pay-type">
                      <img src={visa} alt="" />
                      <img src={mastercard} alt="" />
                      <img src={paypal} alt="" />
                    </div>
                    <div className="oncredit">
                      <div className="pay-meth ab">
                        <input type="checkbox" id="checkbox" />
                        <label className="first-check" htmlFor="checkbox" />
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
                        <div className="formgroup">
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
                        <div className="formgroup">
                          <label htmlFor="">Expiry Date</label>
                         
                             <input type="date" placeholder="Date of Birth (DD/MM/YYYY)"  className="pas" min={new Date().toISOString().split('T')[0]}
          value={cardInformations.expiryDate}
          onChange={(e) =>
            handleInputChange("expiryDate", e.target.value)
          }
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
                  </form>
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
                          className="putnum" key={index}
                          style={{ borderBottom: "2px solid var(--Slate)" }}
                        >
                          <div>
                            <p>{item?.name}</p>
                          </div>
                          <div>
                            <p>
                              {item.quantity} x{" "}
                              {item.salePrice > 0
                                ? item.salePrice.toFixed(2)
                                : item.regularPrice.toFixed(2)}{" "}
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
                      <span className="total-order">Total:</span>
                      <span className="total-price">${orderInfo.total}</span>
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
                        onChange={(e) =>
                          setOrderInfo((prevOrderInfo) => ({
                            ...prevOrderInfo,
                            specialInstructions: e.target.value,
                          }))
                        }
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
                      <Link className="viewdemo viewtest " onClick={handleOnClickSave}>
                        {" "}
                        <span> Purchase</span>
                      </Link>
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
              <img src={Optimalogo} alt="" />
              <h1>Thank you for the Purchase</h1>
              <button onChange={gotoProduct}>Back To Home</button>
            </div>
          </Modal.Body>
        </Modal>
      </div>
    </main>
  );
};

export default Payment;
