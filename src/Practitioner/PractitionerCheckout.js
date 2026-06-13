import React, { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
// import plusSheild from '../../assets/images/Icon ionic-ios-arrow-round-forward.png'
import { Link } from "react-router-dom";
import Header from "../Components/Header/Header";
import Footer from "../Components/Footer/Footer";
import Modal from "react-bootstrap/Modal";
import Optimalogo from "../assets/images/optimalogo.png";

function PractitionerCheckout() {
  // const navigate = useNavigate();

  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  const [show, setShow] = useState(false);

  const handleClose = () => setShow(false);
  // const handleShow = () => setShow(true);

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
              <div className="details-pathlogy">
                <div className="define-pathlogy-heading">
                  <h3>Details for pathology referral</h3>
                </div>
                <div className="inputs-pathlogy-express">
                  <div className="frst-checkbox-path">
                    <input type="checkbox" name="" id="ref-practitioner" />
                    <label htmlFor="ref-practitioner">
                      The referring practitioner may view my result
                    </label>
                  </div>
                  <div className="name-email-inpt">
                    <input type="text" name="" placeholder="First Name" />
                    <input type="text" name="" placeholder="Last Name" />
                    <input type="email" name="" placeholder="Email Address" />
                  </div>
                  <div className="age-inpt-1">
                    <span>
                      {" "}
                      <input
                        type="checkbox"
                        name=""
                        id="ref-practitioner"
                      />{" "}
                      You must be over 18 to use the service
                    </span>
                    <div className="age-inpt">
                      <div className="age-date">
                        <p>DD/MM/YYYY</p>
                        <input
                          className="textbox-n"
                          type="date"
                          id="date"
                          placeholder="Date of birth"
                        />
                      </div>
                      <div className="age-inpt-main">
                        <p className="gender-sex">Sex</p>
                        <div className="age-inpt-radio">
                          <input
                            className="radio-gender-express"
                            type="radio"
                            name="select"
                            id="option-1"
                          />
                          <input
                            className="radio-gender-express"
                            type="radio"
                            name="select"
                            id="option-2"
                          />
                          <label htmlFor="option-1" className="option option-1">
                            <span>M</span>
                          </label>
                          <label htmlFor="option-2" className="option option-2">
                            <span>F</span>
                          </label>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="address-inpt">
                    <input type="text" name="" placeholder="City" />
                    <input type="text" name="" placeholder="Post Code" />
                    <input type="text" name="" placeholder="Region / State" />
                    <input type="text" name="" placeholder="Address" />
                    <input type="number" name="" placeholder="Phone Number" />
                  </div>
                </div>
                <div >
                  <a className="view-more-btn" href="">Back</a>
                </div>
              </div>

              <div className="order-side">
                <div className="cnfrm-order-main">
                  <div className="order">
                    <div className="cnfrm-heading">
                      <h2>Confirm Order</h2>
                    </div>
                    <div className="hrmone-qty-price" style={{ width: "100%" }}>
                      <div
                        className="putnum"
                        style={{ borderBottom: "2px solid #087bca" }}
                      >
                        <div>
                          <p>Sports Hormones</p>
                        </div>
                        <div>
                          <p>1</p>
                        </div>
                        <div>
                          <p>
                            5 x $1000 <br />{" "}
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="sub-total">
                      <span className="total-order">Sub Total:</span>
                      <span className="total-price">
                        $5000
                      </span>
                    </div>
                    <div className="sub-total">
                      <span className="total-order">Total:</span>
                      <span className="total-price">
                        $5,000
                      </span>
                    </div>
                    <div className="add-cmnts">
                      <div className="pay-meth">
                        {/* <input type="radio" id="checkbox2" />
                        <label className="first-check" onChange={(e)=>{handlePractitioner(true)}} htmlFor="checkbox2" />
                        <label>
                          Already have a practitioner
                        </label> */}

                        <input
                          type="radio"
                          id="html"
                          name="fav_language"
                          value="HTML"
                        />
                        <label htmlFor="html">
                          Add comments about your order
                        </label>
                      </div>
                    </div>
                    {/* <div className="add-cmnts use-copn">
                      <div className="pay-meth">

                        <input
                          type="radio"
                          id="css"
                          name="fav_language"
                          value="CSS"
                        />
                        <label htmlFor="css">Use coupon code </label>
                      </div>
                    </div> */}

                    <div className="age-date">
                      <p>Use coupon code</p>
                      <input type="text" placeholder="Enter Code" />
                    </div>

                    <div className="by-cmplting">
                      <p>
                        by completing this order you agree to the{" "}
                        <span>Terms &amp; Conditions</span>
                      </p>
                    </div>
                    <div className="pay-meth ab">
                      <h1>Payment Method</h1>
                      <input type="checkbox" id="checkbox" />
                      <label className="first-check" htmlFor="checkbox" />
                      <label htmlFor="checkbox">Pay with SecurePay</label>
                    </div>
                    <div className="order-btn">
                      <Link to="">Order Now</Link>
                    </div>
                  </div>
                </div>
                <div className="returndash m-5 text-center">
                  <h4>Return to dashboard</h4>
                  <Link to="/PractitionerDashboard">
                    <i className="fa-solid fa-arrow-left"></i>
                  </Link>
                </div>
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

export default PractitionerCheckout;
