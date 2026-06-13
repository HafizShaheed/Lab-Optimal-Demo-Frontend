import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Sidebarcustomer from "./Components/Sidebarcustomer";
import axios from "axios";
import Header from "../Components/Header/Header";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faX } from '@fortawesome/fontawesome-free';
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';

function BioMarker() {
  const [show, setShow] = useState(false);

  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);



  
  return (
    <div className="dashboards customer-dashboard">
      
     <Header/>
     <div className="container-1600">
        <div className="left-right-bar">
          <Sidebarcustomer />
          <section className="admin-side-side ">
              <h1 className="cust-head" style={{ color: "var(--Slate)" }}>
                Biomarker
              </h1>
      
          </section>
        </div>
      </div>
      <button onClick={handleShow}>Open Modal</button>
      <div className="Modal-Main">
        <Modal   aria-labelledby="contained-modal-title-vcenter" centered className="cust-modal-main" show={show} onHide={handleClose}   >
          <div className="close-icon">
          <i className="fa-solid fa-xmark closehandlebtndelet"></i>
          </div>
          <div className="cust-head-modal">
            <h3>Heart Score:<span> 08</span></h3>
                  <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt
                      ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation
                      ullamco laboris nisi ut aliquip ex ea commodo consequat.
                  </p>
          </div>
          <div className="modal-detail">
            <div className="left-detail">
              <div className="left-inner-details">
                <h2>Vitals</h2>
                <div className="first-inner">
                  <span >Markers</span>
                  <span >Weightage</span>
                </div>
                <div className="rest-inner">
                  <span >Resting Heart Rate</span>
                  <span >0.5555</span>
                </div>
                <div className="rest-inner">
                  <span >Blood Pressure</span>
                  <span >0.5555</span>
                </div>
                <div className="rest-inner">
                  <span >Smoker</span>
                  <span >0.5555</span>
                </div>
                <div className="rest-inner">
                  <span >Exercise</span>
                  <span >0.5555</span>
                </div>
                <div className="rest-inner">
                  <span >BF% </span>
                  <span >0.5555</span>
                </div>
                <div className="rest-inner">
                  <span >Alcohol Consumption </span>
                  <span >0.5555</span>
                </div>
                <div className="rest-inner">
                  <span >Diet </span>
                  <span >0.5555</span>
                </div>
                
              </div>  
            </div>
            <div className="right-detail">
            <h2>Biomarkers</h2>

            <div className="first-inner">
                  <span >Markers</span>
                  <span >Weightage</span>
                </div>
                <div className="rest-inner">
                  <span >Total Cholesterol</span>
                  <span >0.5555</span>
                </div>
                <div className="rest-inner">
                  <span >LDL</span>
                  <span >0.5555</span>
                </div>
                <div className="rest-inner">
                  <span >HDL</span>
                  <span >0.5555</span>
                </div>
                <div className="rest-inner">
                  <span >Triglycerides</span>
                  <span >0.5555</span>
                </div>
                <div className="rest-inner">
                  <span >Apolopprotein B (ApoB) </span>
                  <span >0.5555</span>
                </div>
                <div className="rest-inner">
                  <span >Sodium </span>
                  <span >0.5555</span>
                </div>
                <div className="rest-inner">
                  <span >Potassium</span>
                  <span >0.5555</span>
                </div>
                <div className="rest-inner">
                  <span >Albumin</span>
                  <span >0.5555</span>
                </div>
                <div className="rest-inner">
                  <span >Creatinine</span>
                  <span >0.5555</span>
                </div>
                <div className="rest-inner">
                  <span >Fasting Glucose</span>
                  <span >0.5555</span>
                </div>
                <div className="rest-inner">
                  <span >HbA1C</span>
                  <span >0.5555</span>
                </div>
               
            </div>
          </div>
        </Modal>
      </div>
    </div>

  )
}

export default BioMarker
