import React, { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
// import plusSheild from '../../assets/images/Icon ionic-ios-arrow-round-forward.png'
import { Link } from "react-router-dom";
import Header from "../Components/Header/Header";
import Footer from "../Components/Footer/Footer";
import Modal from "react-bootstrap/Modal";
import cartarrow from "../assets/images/cartarrow.png";
function ProductOrder() {
  // const navigate = useNavigate();

  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  const [show, setShow] = useState(false);

  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

  return (
    <main>
      <div className="main express-checkout">
        <Header />
        <section className="productOrdersec mt-5">
          <div className="container-1600">
            <div className="title-po mb-5">
              <h1 className="light-blue">Hi, Rubin!</h1>
              <div className="define-pathlogy-heading">
                <h3>
                  You are signed in with rubinstyne@gmail.com. <br /> Not you?{" "}
                  <Link to="/Lo"> Log out.</Link>
                </h3>
              </div>
            </div>
            <div className="row">
              <div className="col-lg-5">
                <div className="btn-text d-flex justify-content-between">
                  <h5>What would you like to do</h5>
                  <h5 className="isntrutionpopup" onClick={handleShow}>
                    Instruction <i className="fa-solid fa-question"></i>
                  </h5>
                </div>

                <div className="orderpaybtn d-flex justify-content-between">
                  <Link to="" className="orderpaybtn1">
                    Forward Order
                  </Link>
                  <Link
                    to="/PractitionerCheckout"
                    className="orderpaybtn1"
                    style={{ backgroundColor: "#F5FAFD", color: "#087BCA" }}
                  >
                    Complete and pay
                  </Link>
                </div>
                <form action="" className="patientform my-4">
                  <div className="name-email-inpt">
                    <input
                      type="text"
                      name=""
                      placeholder="Patient First Name"
                    />
                    <input
                      type="text"
                      name=""
                      placeholder="Patient Last Name"
                    />
                    <input type="email" name="" placeholder="Patient Email" />
                  </div>
                  <div
                    className="frst-checkbox-path "
                    style={{ border: "none" }}
                  >
                    <input type="checkbox" name="" id="ref-practitioner" />
                    <label htmlFor="ref-practitioner">
                      The referring practitioner may view my result
                    </label>
                  </div>
                  <div className="order-btn">
                    <Link to="">Send link to client</Link>
                  </div>
                </form>
              </div>
              <div className="col-lg-1"></div>
              <div className="col-lg-5 m-auto">
                <div className="yourorder">
                  <h2 className="mb-4">Your Order</h2>
                  <div className="cartbox">
                    <span>
                      <img src={cartarrow} alt="" />
                    </span>

                    <div
                      className="putnum"
                      style={{ borderBottom: "2px solid #087bca" }}
                    >
                      <div>
                        <p
                          className="m-0"
                          style={{ color: "#797F82", fontWeight: "400" }}
                        >
                          Order Details
                        </p>
                        <p>Sports Hormones</p>
                      </div>
                      <div>
                        <p>
                          10 x 1500 <br />{" "}
                        </p>
                      </div>
                    </div>

                    <div className="putnum">
                      <div>
                        <p>
                          Total
                          <br /> $15000 <br />
                        </p>
                      </div>
                      <div>
                        <Link to="">Continue Shopping</Link>
                      </div>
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

        {/* Optima work modal */}

        <Modal
          className="modaloptimawork"
          show={show}
          onHide={handleClose}
          size="xl"
          aria-labelledby="contained-modal-title-vcenter"
          centered
        >
          <Modal.Body>
            <div className="">
              <h1 className="mean-admin-title">How Optima Works</h1>
              <div className="row">
                <div className="col-lg-6">
                  <h2>Step 01</h2>
                  <p>
                    Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed
                    diam nonumy eirmod
                  </p>
                </div>
                <div className="col-lg-6">
                  <h2>Step 02</h2>
                  <p>
                    Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed
                    diam nonumy eirmod
                  </p>
                </div>
                <div className="col-lg-6">
                  <h2>Step 03</h2>
                  <p>
                    Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed
                    diam nonumy eirmod
                  </p>
                </div>
                <div className="col-lg-6">
                  <h2>Step 04</h2>
                  <p>
                    Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed
                    diam nonumy eirmod
                  </p>
                </div>
              </div>
            </div>
          </Modal.Body>
        </Modal>
      </div>
    </main>
  );
}

export default ProductOrder;
