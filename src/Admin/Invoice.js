import React, { useState } from "react";

import Modal from "react-bootstrap/Modal";
import optimalogo from "../assets/images/optimalogo.png";
function Invoice() {
  const [showModal4, setShowModal4] = useState(true);
  const handleCloseModal4 = () => setShowModal4(true);

  return (
    <div>
      {/* Order Invoice modal */}
      <Modal
        aria-labelledby="contained-modal-title-vcenter"
        centered
        className="orderinvoicemodal"
        show={showModal4}
        onHide={handleCloseModal4}
      >
        <Modal.Header>
          <i
            className="fa-solid fa-xmark close-mod"
            onClick={handleCloseModal4}
          ></i>
        </Modal.Header>
        <Modal.Body>
          <img src={optimalogo} alt="" />

          <div className="invoiceorder">
            <h1>Invoice #2000</h1>
            <div className="row">
              <div className="col-lg-3 p-4">
                <div className="invoice-detail">
                  <p>Client Name</p>
                  <span>Mark Allen</span>
                </div>
              </div>
              <div className="col-lg-3 p-4">
                <div className="invoice-detail">
                  <p>Order ID</p>
                  <span>2000</span>
                </div>
              </div>
              <div className="col-lg-3 p-4">
                <div className="invoice-detail">
                  <p>Date Added</p>
                  <span>23-05-2023</span>
                </div>
              </div>
              <div className="col-lg-3 p-4">
                <div className="invoice-detail">
                  <p>Status</p>
                  <span>Pending</span>
                </div>
              </div>

              <div className="col-lg-3 p-4">
                <div className="invoice-detail">
                  <p>Shipping Method</p>
                  <span>Flat Shipping rate</span>
                </div>
              </div>
              <div className="col-lg-3 p-4">
                <div className="invoice-detail">
                  <p>Payment Method</p>
                  <span>Credit Card</span>
                </div>
              </div>
              <div className="col-lg-3 p-4">
                <div className="invoice-detail">
                  <p>Phone Number</p>
                  <span>00000000000</span>
                </div>
              </div>
              <div className="col-lg-3 p-4">
                <div className="invoice-detail">
                  <p>Email Address</p>
                  <span>Dummy@gmail.com</span>
                </div>
              </div>
            </div>
            <div className="row  mt-3">
              <div className="col-lg-6">
                <div className="py-box-sale-parent">
                  <div className="py-box-content position-relative">
                    <h5 className="py-box-content-head">Payment Address</h5>
                    <p className="py-box-content-para">Mark Allen</p>
                    <p className="py-box-content-para">1234 567 890</p>
                    <p className="py-box-content-para">
                      Lorem ipsum dolor sit amet, consectetur adipiscing <br />
                      elit, sed do eiusmod tempor incididunt magna aliqua.
                    </p>
                    <p className="py-box-content-para">Sydney</p>
                    <p className="py-box-content-para">521105</p>
                    <p className="py-box-content-para">Australia</p>
                  </div>
                </div>
              </div>
              <div className="col-lg-6">
                <div className="py-box-sale-parent">
                  <div className="py-box-content position-relative">
                    <h5 className="py-box-content-head">Shipping Address</h5>
                    <p className="py-box-content-para">Mark Allen</p>
                    <p className="py-box-content-para">1234 567 890</p>
                    <p className="py-box-content-para">
                      Lorem ipsum dolor sit amet, consectetur adipiscing
                      <br />
                      elit, sed do eiusmod tempor incididunt magna aliqua.
                    </p>
                    <p className="py-box-content-para">Sydney</p>
                    <p className="py-box-content-para">521105</p>
                    <p className="py-box-content-para">Australia</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="productinvoice mt-5 mb-5">
              <div className="tabhead">
                <ul>
                  <li>Product Name</li>
                  <li>Quantity</li>
                  <li>Unit Price</li>
                  <li>Total</li>
                </ul>
              </div>
              <div className="tabbody">
                <ul>
                  <li>Male Hormones</li>
                  <li>01</li>
                  <li>$200.00</li>
                  <li>$200.00</li>
                </ul>
              </div>
              <div className="tabbody">
                <ul>
                  <li></li>
                  <li></li>
                  <li>
                    {" "}
                    <b>Sub-Total</b>{" "}
                  </li>
                  <li>$200.00</li>
                </ul>
              </div>
              <div className="tabbody">
                <ul>
                  <li></li>
                  <li></li>
                  <li>
                    {" "}
                    <b>Flat shipping Rate</b>{" "}
                  </li>
                  <li>$5.00</li>
                </ul>
              </div>
              <div className="tabbody">
                <ul>
                  <li></li>
                  <li></li>
                  <li>
                    {" "}
                    <b>Total</b>{" "}
                  </li>
                  <li>$250.00</li>
                </ul>
              </div>
            </div>
          </div>
        </Modal.Body>
      </Modal>
    </div>
  );
}

export default Invoice;
