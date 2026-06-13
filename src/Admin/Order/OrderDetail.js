import React, { useState, useEffect } from "react";
import Sidebar from "../../Components/Sidebar";
import Header from "../../Components/Header/Header";
import printicon from "../../assets/images/printicon.png";
import forwardicon from "../../assets/images/forwardicon.png";
import deleteicon from "../../assets/images/deleteicon.png";
import deliverytruck from "../../assets/images/deliverytruck.png";
import PlusSale from "../../assets/images/plus-sale.png";
import MinusSale from "../../assets/images/minus-sale.png";
import { Link, useLocation, useNavigate } from "react-router-dom";
import axios from "axios";
import Modal from "react-bootstrap/Modal";
import deletimg from "../../assets/images/delet-img-icon.png";
import tickicon from "../../assets/images/tickicon.png";

import optimalogo from "../../assets/images/optimalogo.png";
import ErrorPopup from "../../Components/Popups/ErrorPopup";
import { getCookie } from "../../assets/helpers/Helpers";
import socketIO from "socket.io-client";

function OrderDetail() {
  const location = useLocation();
  const navigate = useNavigate();
  const token = getCookie();
  let socket;
  useEffect(() => {
    (async () => {
      try {
        socket =await socketIO.connect(process.env.REACT_APP_BASE_URL);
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

  let orderId = location.state; // order id
  const [orderDetailData, setOrderDetailData] = useState(null);
  console.log("orderDetailData>>>", orderDetailData);
  const [show, setShow] = useState(false);
  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

  const [popupMessage, setPopupMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState(false);

  /* Success modal */

  const [showModal1, setShowModal1] = useState(false);
  const handleCloseModal1 = () => setShowModal1(false);
  const handleShowModal1 = () => setShowModal1(true);

  /* Success modal */

  const [showModal2, setShowModal2] = useState(false);
  const handleCloseModal2 = () => setShowModal2(false);
  const handleShowModal2 = () => setShowModal2(true);

  /* Add products modal */

  const [showModal3, setShowModal3] = useState(false);
  const handleCloseModal3 = () => setShowModal3(false);
  const handleShowModal3 = () => setShowModal3(true);

  const [showModal4, setShowModal4] = useState(false);
  const handleCloseModal4 = () => setShowModal4(false);
  const handleShowModal4 = () => setShowModal4(true);

  // date formate
  const dateFormate = (date) => {
    if (date) {
      const options = { day: "numeric", month: "long", year: "numeric" };
      const formattedDate = new Date(date).toLocaleDateString("en-GB", options);

      // Convert the formatted date to the desired style
      const [day, month, year] = formattedDate.split(" ");
      const monthAbbreviation = month.slice(0, 3); // Get the first three letters of the month

      return `${day}-${monthAbbreviation}-${year}`;
    } else {
      return "dd-month-yyyy";
    }
  };

  const getOrderDetail = async () => {
    try {
      const response = await axios.get(
        `${process.env.REACT_APP_BASE_URL}/order/getOrderById/${orderId}`,
      );
      setOrderDetailData(response?.data?.order);
    } catch (err) { }
  };

  function countBiomarkers(product) {
    let biomarkerCount = 0;

    if (product.testPanels && Array.isArray(product.testPanels)) {
      product.testPanels.forEach((panel) => {
        if (panel.biomarkers && Array.isArray(panel.biomarkers)) {
          biomarkerCount += panel.biomarkers.length;
        }
      });
    }
    return biomarkerCount;
  }

  const handleBuildStateChage = async (e, Productname, productId) => {
    const value = e.target.value;

    try {
      const res = await axios.post(
        `${process.env.REACT_APP_BASE_URL}/order/changeStatus`,

        {
          orderId: orderDetailData?.id,
          productId: productId,
          status: value.trim(),
          productName: Productname.trim(),
          customerId: orderDetailData?.customer.id
        },
        {
          headers: {
            Authorization: `${token}`,
            "Content-Type": "application/json",
          },
        }
      );

      if (res.status === 200) {
        setPopupMessage(res?.data?.message);
        setLoading(true);
        setStatus(true);
        getOrderDetail();

        if (socket) {
          socket.emit("OrderStatusChange", {
            status: value.trim(),
            userId: orderDetailData?.customer.id,
            name: Productname.trim(),
          });
        }
      }
    } catch (error) {
      if (
        error?.response?.data?.err?.email ||
        error?.response?.data?.err ||
        error?.response?.status === 400
      ) {
        setPopupMessage(error?.response?.data?.message);
        setLoading(true);
        setStatus(true);

        return;
      } else if (error?.response?.data?.err || error?.response?.status === 403)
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
  };

  useEffect(() => {
    if (orderId) {
      getOrderDetail();
    } else {
      navigate("/orderList");
    }
  }, []);

  useEffect(() => { }, [orderDetailData]);

  return (
    <div>
      <div className="dashboards">
        <div className="container-1600">
          <div className="left-right-bar">
            <Sidebar />

            <section className="admin-side-side equal-height
 table-boxes">
              <div className="d-flex justify-content-between mb-3">
                <h1
                  className="mean-admin-title"
                  style={{ color: "var(--Slate)", fontWeight: "600" }}
                >
                  Order Detail
                </h1>
                <div className="icon-pr-fr">
                  <button onClick={() => navigate(-1)}>
                    <img src={forwardicon} alt="" />
                  </button>
                </div>
              </div>
              <div className="order-detail-main p-4">
                <div className="row">
                  <div className="col-lg-4">
                    <div className="order-invoice">
                      <span>
                        Invoice <br />
                        <p>{orderDetailData?.invoiceNumber}</p>
                      </span>
                      {/* <i
                        className="fa-solid fa-gear"
                        onClick={handleShowModal4}
                      ></i> */}
                    </div>
                  </div>
                  <div className="col-lg-4">
                    <div className="order-invoice">
                      <span>
                        Customer <br />
                        <p>{orderDetailData?.customer?.firstName}</p>
                      </span>
                    </div>
                  </div>
                  <div className="col-lg-4">
                    <div className="order-invoice">
                      <span>
                        Date Added <br />
                        <p>{dateFormate(orderDetailData?.createdAt)}</p>
                      </span>
                    </div>
                  </div>
                </div>
                <div className="grid-sales-parent mt-3">
                  <div className="grid-sales-inner-parent">
                    <div className="grid-sales-inner">
                      <p className="grid-sales-inner-cont">Product</p>
                    </div>
                    {/* <div className="grid-sales-inner">
                      <p className="grid-sales-inner-cont">Category</p>
                    </div> */}
                    <div className="grid-sales-inner">
                      <p className="grid-sales-inner-cont">No. of Biomarkers</p>
                    </div>
                    <div className="grid-sales-inner">
                      <p className="grid-sales-inner-cont">Kit Included</p>
                    </div>
                    <div className="grid-sales-inner">
                      <p className="grid-sales-inner-cont">Quantity</p>
                    </div>

                    <div className="grid-sales-inner">
                      <p className="grid-sales-inner-cont">Unit Price</p>
                    </div>
                    <div className="grid-sales-inner">
                      <p className="grid-sales-inner-cont">Total</p>
                    </div>
                    <div className="grid-sales-inner">
                      <p className="grid-sales-inner-cont">Status</p>
                    </div>
                  </div>

                  {orderDetailData?.buildProducts &&
                    orderDetailData?.buildProducts?.map(
                      (itemBuildProducts, indeBuildProducts) => (
                        <div className="grid-sales-inner-parent grid-sales-inner-parent-two">
                          <div
                            className="grid-sales-inner brdre-right-para-sale"
                            key={indeBuildProducts}
                          >
                            <p className="grid-sales-inner-cont">
                              {itemBuildProducts?.name}
                            </p>
                          </div>
                          <div className="grid-sales-inner brdre-right-para-sale">
                            <p className="grid-sales-inner-cont">
                              {itemBuildProducts?.biomarkers?.length}
                            </p>
                          </div>
                          <div className="grid-sales-inner brdre-right-para-sale">
                            <p className="grid-sales-inner-cont">
                              {itemBuildProducts?.testKit ? "YES" : "NO"}
                            </p>
                          </div>
                          <div className="grid-sales-inner brdre-right-para-sale">
                            <p className="grid-sales-inner-cont">
                              {itemBuildProducts?.BuildProductOrders?.quantity}
                            </p>
                          </div>
                          <div className="grid-sales-inner brdre-right-para-sale">
                            <p className="grid-sales-inner-cont">
                              $
                              {itemBuildProducts?.BuildProductOrders?.itemPrice}
                            </p>
                          </div>
                          <div className="grid-sales-inner brdre-right-para-sale">
                            <p className="grid-sales-inner-cont">
                              $
                              {itemBuildProducts?.BuildProductOrders?.quantity *
                                itemBuildProducts?.BuildProductOrders
                                  ?.itemPrice}
                            </p>
                          </div>
                          <div className="grid-sales-inner brdre-right-para-sale px-1">
                            <p className="grid-sales-inner-cont">
                              {itemBuildProducts?.BuildProductOrders?.status !==
                                "DELIVERED" ? (
                                <select
                                  className="orderdetail-dropdown"
                                  value={
                                    itemBuildProducts?.BuildProductOrders
                                      ?.status
                                  }
                                  onChange={(e) =>
                                    handleBuildStateChage(
                                      e,
                                      itemBuildProducts?.name,
                                      itemBuildProducts?.id
                                    )
                                  }
                                >
                                  {["IN PROGRESS", "PENDING"].map(
                                    (option, index) => (
                                      <option
                                        key={index}
                                        value={option}
                                        selected={
                                          option ===
                                          itemBuildProducts?.BuildProductOrders
                                            ?.status
                                        }
                                      >
                                        {option}
                                      </option>
                                    )
                                  )}
                                </select>
                              ) : (
                                "DELIVERED"
                              )}
                            </p>
                          </div>
                        </div>
                      )
                    )}

                  {orderDetailData?.mainProducts &&
                    orderDetailData?.mainProducts?.map(
                      (itemMainProducts, indexMainProducts) => (
                        <div
                          className="grid-sales-inner-parent grid-sales-inner-parent-two"
                          key={indexMainProducts}
                        >
                          <div className="grid-sales-inner brdre-right-para-sale">
                            <p className="grid-sales-inner-cont">
                              {itemMainProducts?.name}{" "}
                            </p>
                          </div>
                          <div className="grid-sales-inner brdre-right-para-sale">
                            <p className="grid-sales-inner-cont">
                              {countBiomarkers(itemMainProducts)}
                            </p>
                          </div>
                          <div className="grid-sales-inner brdre-right-para-sale">
                            <p className="grid-sales-inner-cont">
                              {itemMainProducts?.testKit ? "YES" : "NO"}
                            </p>
                          </div>
                          <div className="grid-sales-inner brdre-right-para-sale">
                            <p className="grid-sales-inner-cont">
                              {itemMainProducts?.MainProductOrders?.quantity}
                            </p>
                          </div>
                          <div className="grid-sales-inner brdre-right-para-sale">
                            <p className="grid-sales-inner-cont">
                              ${itemMainProducts?.MainProductOrders?.itemPrice}
                            </p>
                          </div>
                          <div className="grid-sales-inner brdre-right-para-sale">
                            <p className="grid-sales-inner-cont">
                              $
                              {itemMainProducts?.MainProductOrders?.itemPrice *
                                itemMainProducts?.MainProductOrders?.quantity}
                            </p>
                          </div>
                          <div className="grid-sales-inner brdre-right-para-sale px-1">
                            <p className="grid-sales-inner-cont">
                              {itemMainProducts?.MainProductOrders?.status !==
                                "DELIVERED" ? (
                                <select
                                  className="orderdetail-dropdown"
                                  value={
                                    itemMainProducts?.MainProductOrders?.status
                                  }
                                  onChange={(e) =>
                                    handleBuildStateChage(
                                      e,
                                      itemMainProducts?.name,
                                      itemMainProducts?.id
                                    )
                                  }
                                >
                                  {["IN PROGRESS", "PENDING"].map(
                                    (option, index) => (
                                      <option
                                        key={index}
                                        value={option}
                                        selected={
                                          option ===
                                          itemMainProducts?.MainProductOrders
                                            ?.status
                                        }
                                      >
                                        {option}
                                      </option>
                                    )
                                  )}
                                </select>
                              ) : (
                                "DELIVERED"
                              )}
                            </p>
                          </div>
                        </div>
                      )
                    )}

                  {/* <div className="plus-img-sale">
                    <img src={PlusSale} alt="" onClick={handleShowModal3} />
                  </div> */}
                </div>
                <div className="row  mt-3">
                  <div className="col-lg-12">
                    <div className="py-box-sale-parent">
                      <div className="py-box-content position-relative">
                        <h5 className="py-box-content-head">Payment Address</h5>
                        <p className="py-box-content-para">
                          {orderDetailData?.customer?.firstName +
                            " " +
                            orderDetailData?.customer?.lastName}
                        </p>
                        <p className="py-box-content-para">
                          {orderDetailData?.customer?.mobile}
                        </p>
                        <p className="py-box-content-para">
                          {orderDetailData?.customer?.address}
                        </p>
                        <p className="py-box-content-para">
                          {orderDetailData?.customer?.city}
                        </p>
                        <p className="py-box-content-para">
                          {orderDetailData?.customer?.state}
                        </p>
                        <p className="py-box-content-para">
                          {orderDetailData?.customer?.zip}
                        </p>
                        <p className="py-box-content-para">Australia</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="row mt-3 ">
                  <div className="order-price-detail mt-3">
                    <ul>
                      <li>
                        <p>
                          Sub-Total
                          <span>{`$${((orderDetailData?.totalPrice) / 1.1).toFixed(2)}`}</span>
                        </p>
                      </li>
                      <li>
                        <p>
                          GST
                          <span>{`$${(orderDetailData?.totalPrice - (orderDetailData?.totalPrice) / 1.1).toFixed(2)}`}</span>
                        </p>
                      </li>
                      <li>
                        <p>
                          Total<span>{`$${Number(orderDetailData?.totalPrice).toFixed(2)}`}</span>
                        </p>
                      </li>
                    </ul>
                  </div>
                  {/* <div className="assign-btn d-flex justify-content-end mt-4">
                    {orderDetailData?.status === "IN PROGRESS" ? (
                      <Link to="">
                        <i className="fa-solid fa-xmark"></i> Cancel
                      </Link>
                    ) : orderDetailData?.status === "CANCELLED" ? (
                      <Link to="" onClick={handleShowModal1}>
                        <i className="fa-solid fa-clipboard-check"></i> Confirm
                      </Link>
                    ) : (
                      <></>
                    )}
                  </div> */}
                </div>
                <div className="prnt-order-detail-tble-me">
                  <div className="prnt-fi-row-detail-me">
                    <div className="prnt-fi-row-txt-me text-center">
                      <h4>S.No</h4>
                    </div>
                    <div className="prnt-fi-row-txt-me text-center">
                      <h4>Activity</h4>
                    </div>
                    <div className="prnt-fi-row-txt-me text-center">
                      <h4>Updated At</h4>
                    </div>
                  </div>
                  {orderDetailData?.orderLogs &&
                    orderDetailData?.orderLogs?.map((logItem, logIndex) => (
                      <div className="prnt-sec-row-detail-me">
                        <div className="prnt-sec-row-txt-me text-center">
                          <p>{++logIndex}</p>
                        </div>
                        <div className="prnt-sec-row-txt-me text-center">
                          <p>{logItem?.activity}</p>
                        </div>
                        <div className="prnt-sec-row-txt-me text-center">
                          <p>{dateFormate(logItem?.updatedAt)}</p>
                        </div>
                      </div>
                    ))}
                </div>
              </div>
            </section>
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
      {/* delete modal */}
      <Modal
        className="logoutmodal delet-modale"
        show={show}
        onHide={handleClose}
      >
        <Modal.Body>
          <img src={deletimg} alt="" className="pb-2" />
          <h1>You are about to cancel this order</h1>
        </Modal.Body>
        <Modal.Footer>
          <Link to="" onClick={handleClose}>
            Go Back
          </Link>
          <Link to="" onClick={handleClose}>
            Cancel Anyway
          </Link>
        </Modal.Footer>
      </Modal>

      {/* Success modal */}

      <Modal
        className="logoutmodal delet-modale"
        show={showModal1}
        onHide={handleCloseModal1}
      >
        <Modal.Body>
          <img src={tickicon} alt="" className="pb-2" />
          <h1>You are about to cancel this order</h1>
        </Modal.Body>
        <Modal.Footer>
          <Link to="" onClick={handleCloseModal1}>
            Go Back
          </Link>
          <Link to="" onClick={handleCloseModal1}>
            Complete
          </Link>
        </Modal.Footer>
      </Modal>

      {/* Payment Address modal */}
      <Modal
        className="logoutmodal pay-address-modal"
        show={showModal2}
        onHide={handleCloseModal2}
      >
        <Modal.Header>
          <Modal.Title>Payment Address</Modal.Title>
          <i
            className="fa-solid fa-xmark close-mod"
            onClick={handleCloseModal2}
          ></i>
        </Modal.Header>
        <Modal.Body>
          <form action="">
            <div className="form-group">
              <label>Full Name</label>
              <input type="text" className="form-control" placeholder="" />
            </div>
            <div className="form-group">
              <label>Contact #</label>
              <input type="text" className="form-control" placeholder="" />
            </div>

            <div className="form-group">
              <label>Billing Address</label>
              <input type="text" className="form-control" placeholder="" />
            </div>

            <div className="form-group">
              <label>Shipping Address</label>
              <input type="text" className="form-control" placeholder="" />
            </div>

            <div className="form-group">
              <label>Country</label>
              <input type="text" className="form-control" placeholder="" />
            </div>

            <div className="form-group mb-1">
              <label>City</label>
              <input type="text" className="form-control" placeholder="" />
            </div>
            <div className="form-group">
              <label>Post Code</label>
              <input type="text" className="form-control" placeholder="" />
            </div>
            <div className="form-group mb-2">
              <label>Special Instruction</label>
              <textarea name="" className="form-control"></textarea>
            </div>
            <div className="biomarkerbtn mt-3 mb-0">
              <Link to="">Save</Link>
            </div>
          </form>
        </Modal.Body>
      </Modal>

      {/* Add Product modal */}
      <Modal
        className="logoutmodal pay-address-modal"
        show={showModal3}
        onHide={handleCloseModal3}
      >
        <Modal.Header>
          <Modal.Title>Add Product</Modal.Title>
          <i
            className="fa-solid fa-xmark close-mod"
            onClick={handleCloseModal3}
          ></i>
        </Modal.Header>
        <Modal.Body>
          <form action="">
            <div className="form-group mt-4">
              <select className="form-control">
                <option value="" disabled selected>
                  Choose Product
                </option>
                <option>Harmones</option>
                <option>Cholestrol</option>
                <option>Saliva Test</option>
                <option>Metal</option>
                <option>Thyriod</option>
              </select>
            </div>
            <div className="form-group mt-4">
              <input type="Number" className="form-control" placeholder="" />
            </div>

            <div className="biomarkerbtn mt-3 mb-0">
              <Link to="">Save</Link>
            </div>
          </form>
        </Modal.Body>
      </Modal>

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

export default OrderDetail;
