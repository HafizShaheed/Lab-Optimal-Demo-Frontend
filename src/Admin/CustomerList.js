import React, { useState } from "react";
import Header from "../Components/Header/Header";
import { Link } from "react-router-dom";
import Sidebar from "../Components/Sidebar";
import healthicon from "../assets/images/healthicon.png";

import Modal from "react-bootstrap/Modal";
import deletimg from "../assets/images/delet-img-icon.png";

function CustomerList() {
  const [show, setShow] = useState(false);

  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

  return (
    <div className="dashboards py-5">
      {/* <Header /> */}
      <div className="container-1600">
        <div className="left-right-bar">
          <Sidebar />

          <section className="admin-side-side table-boxes">
            <h1
              className="mean-admin-title"
              style={{ color: "var(--Slate)", fontWeight: "600" }}
            >
              {" "}
              <Link to="/CustomerRequest">
                <i className="fa-solid fa-chevron-left"></i>
              </Link>{" "}
              Customer List
            </h1>
            <div className="practionar-request customerlist">
              <div className="latest-order-box-parent">
                <div className="fi-order-box">
                  <ul className="order-list">
                    <li>
                      <a href="#">Patient Name</a>
                    </li>
                    <li>
                      <a href="#"> DOB</a>
                    </li>
                    <li>
                      <a href="#">Emailed </a>
                    </li>
                    <li>
                      <a href="#">Height</a>
                    </li>
                    <li>
                      <a href="#">Weight</a>
                    </li>
                    <li>
                      <a href="#">Weight</a>
                    </li>
                    <li>
                      <a href="#">Test</a>
                    </li>
                    <li>
                      <a href="#">Action</a>
                    </li>
                  </ul>
                </div>
                <div className="sec-order-box">
                  <ul className="sec-order-list">
                    <li className="underline">
                      <Link
                        to="/CustomerDetial"
                        style={{ textDecoration: "underline !important" }}
                      >
                        Steve
                      </Link>
                    </li>
                    <li>
                      <a href="#">20-03-1995</a>
                    </li>
                    <li className="set-color-icn">
                      <a href="#">steve@gmail.com</a>
                    </li>
                    <li className="set-color-icn">
                      <a href="#">6 feets</a>
                    </li>

                    <li className="set-color-icn">
                      <a href="#">120 lbs</a>
                    </li>

                    <li>
                      <Link to="/Healthprofile">
                        <img src={healthicon} alt="" />
                      </Link>
                    </li>

                    <li>
                      <div className="admin-logout">
                        <Link to="/CustomerTest">View Test</Link>
                      </div>
                    </li>

                    <li className="set-color-icn">
                      <Link to="" onClick={handleShow}>
                        {" "}
                        <i className="fa-solid fa-trash"></i>
                      </Link>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>

      {/* delete modal */}
      <Modal
        className="logoutmodal delet-modale"
        show={show}
        onHide={handleClose}
      >
        <Modal.Body>
          <img src={deletimg} alt="" />
          <h1>Do you want to remove this practitioner?</h1>
        </Modal.Body>
        <Modal.Footer>
          <Link to="" onClick={handleClose}>
            No
          </Link>
          <Link to="" onClick={handleClose}>
            Yes
          </Link>
        </Modal.Footer>
      </Modal>
    </div>
  );
}

export default CustomerList;
