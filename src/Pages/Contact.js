import React from "react";

import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { motion } from "framer-motion";
import Header from "../Components/Header/Header";
import Footer from "../Components/Footer/Footer";
import deliversecicon from "../assets/images/deliversecicon.png";
import userimg from "../assets/images/userimg.png";
import testtube from "../assets/images/testtube.png";
import HowWork from "../Components/HowWork";
import TestimonialSlider from "../Components/TestimonialSlider";

function Contact() {


  return (
    <>
      <div className="overflow-contact">
        <header className="main-haeder">
          <Header />
          <section className="contact-top-sec">
            <div className="container-1600">
              <div className="top-grid-contact">
                <motion.div
                  initial={{ x: "-1000", opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.6, duration: 1 }}
                  className="left-top-grid"
                >
                  <h1>
                    We&lsquo;re happy to
                    <br />
                    help
                  </h1>
                  <p className="top-left-para">
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit,
                    <br />
                    magna aliqua
                  </p>
                </motion.div>
                <div className="parent-right-top-grid">
                  <div className="right-top-grid">
                    <motion.div
                      initial={{ x: "1000", opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      transition={{ delay: 0.6, duration: 1 }}
                      className="box-form"
                    >
                      <form className="contact-top-form">
                        <div className="grid-form-one">
                          <div className="name-input">
                            <label htmlFor="name">Name</label>
                            <input type="text" placeholder="Full Name" />
                          </div>
                          <div className="number-input-contact">
                            <label htmlFor="phone">Phone Number</label>
                            <input
                              type="number"
                              placeholder="Phone Number"
                            />
                          </div>
                        </div>
                        <div className="grid-form-two">
                          <div className="email-input">
                            <label htmlFor="email">Email</label>
                            <input
                              type="email"
                              placeholder="contact@rubin.com"
                            />
                          </div>
                        </div>
                        <div className="grid-form-two">
                          <div className="msg-input">
                            <label htmlFor="message">Message</label>
                            <textarea placeholder="Please describe what service you are interested in..."></textarea>
                          </div>
                        </div>
                        <div className="grid-form-three">
                          {/* <button  onClick={handleSubmit}  type='button' style={{backgroundColor:"red", height:"20px"}}> submit </button> */}
                          <input type="submit" />
                        </div>
                      </form>
                      {/* <div className="inputBox-contact">
                        <i className="fa-solid fa-magnifying-glass"></i>
                        <input type="text" placeholder="Search for a Test" />
                      </div> */}
                    </motion.div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </header>

        {/* third section  */}

        <HowWork />
      </div>

      <section className="Deliver-sec">
        <span className="sideicondeliver">
          {" "}
          <img src={deliversecicon} alt="" />{" "}
        </span>
        <span className="sideicondeliver rightside">
          {" "}
          <img src={deliversecicon} alt="" />{" "}
        </span>
        <div className="container">
          <div className="row">
            <div className="col-lg-6">
              <div className="deliverbox ind">
                {" "}
                <img src={userimg} alt="" />
                <h1>1987+</h1>
                <p>
                  We’ve delivered over 1000+ <br /> scientific tests
                </p>
              </div>
            </div>

            <div className="col-lg-6">
              <div className="deliverbox">
                {" "}
                <img src={testtube} alt="" />
                <h1>1000+</h1>
                <p>
                  We’ve delivered over 1000+
                  <br /> scientific tests
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <TestimonialSlider />
      <Footer />
    </>
  );
}

export default Contact;
