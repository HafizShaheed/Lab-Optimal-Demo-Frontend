import React, { useState } from "react";
import Header from "../../Components/Header/Header";
import { Link, useNavigate } from "react-router-dom";
import Sidebar from "../../Components/Sidebar";
import adminproductimg from "../../assets/images/adminproductimg.png";
import Deletepopup from "../../Components/Popups/Deletepopup";
import Tab from "react-bootstrap/Tab";
import Tabs from "react-bootstrap/Tabs";
import HealthRangeSlider from "../Components/HealthRangeSlider";
import Box from "@mui/material/Box";

import ExternalNew from "./ExternalNew";
import ExternalExisting from "./ExternalExisting";
import ExternalCustomer from "./ExternalCustomer";
import ExternalTest from "./ExternalTest";
import ErrorPopup from "../../Components/Popups/ErrorPopup";
import axios from "axios";
import formatDate, { getCookie, flattenObject } from "../../assets/helpers/Helpers";
import { Modal } from "react-bootstrap";

function ExternalReport() {
  // const [show, setShow] = useState(false);
  // const handleShow = () => setShow(true);
  let token = getCookie();
  let config = {
    headers: {
      Authorization: `${token}`,
      "Content-Type": "application/json",
    },
  };
  const navigate = useNavigate()
  const [loader, setLoader] = useState(false);

  const [confirmedModal, setConfirmedModal] = useState(false);
  const [popupMessage, setPopupMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState(false);


  const [isExistingCustomer, setIsExistingCustomer] = useState(true);
  const [customerData, setcustomerData] = useState({});
  const [testData, setTestData] = useState({});
  // const [dataToSend, setDataToSend] = useState({});
  const requiredKeys = ['address', 'city', 'dob', 'email', 'firstName', 'lastName', 'phone', 'postCode', 'sex', 'state'];


  const changeisExistingCustomer = (index) => {
    setIsExistingCustomer(index === 1 ? true : false);
    setcustomerData({})
  };

  const isObjectFulfilled = (obj) => {
    for (const key of requiredKeys) {
      if (!obj[key] || obj[key].trim() === '') {
        return false; // If any required key is missing or has an empty value, return false
      }
    }
    return true; // If all required keys have non-empty values, return true
  };

  const validateCustomer = (dataToSend) => {

    if (!isExistingCustomer) {
      const isFulfilled = isObjectFulfilled(customerData);
      const emailRegex = /^\w+@[a-zA-Z_]+?\.[a-zA-Z]{2,3}$/
      // console.log("Is Object Fulfilled:", isFulfilled);

      if (!isFulfilled) {
        setPopupMessage("Please provide all necessary cutomer details.");
        setLoading(true);
        setStatus(true);
        return;
      } else if (!emailRegex.test(customerData?.email)) {
        setPopupMessage("Incorrect email format.");
        setLoading(true);
        setStatus(true);
        return;
      }

    }

    validateTest(dataToSend)
  }

  const validateTest = (dataToSend) => {
    try {
      if (isExistingCustomer && !dataToSend?.customerId) {
        setPopupMessage("Please select the existing customer.");
        setLoading(true);
        setStatus(true);
      } else if (!dataToSend.practitionerId) {
        setPopupMessage("Please select a practitioner.");
        setLoading(true);
        setStatus(true);
      }
      else if (dataToSend?.products.length < 1) {
        setPopupMessage("Please select a product.");
        setLoading(true);
        setStatus(true);
      } else if (!dataToSend?.summary) {
        setPopupMessage("Please enter summary.");
        setLoading(true);
        setStatus(true);
      } else if (!dataToSend?.collectionDate) {
        setPopupMessage("Please enter the collection date.");
        setLoading(true);
        setStatus(true);
      } else if (!dataToSend?.results || dataToSend?.results.length < 1) {
        setPopupMessage("Please enter result.");
        setLoading(true);
        setStatus(true);
      } else if (
        !dataToSend.results.every(
          (item) => item.result !== "" && item.result !== undefined
        )
      ) {
        setPopupMessage("Please add the result for all the biomarkers.");
        setLoading(true);
        setStatus(true);
      }
      else if (dataToSend?.results?.some(item => (parseFloat(item?.result) < parseFloat(item?.refMinValue)) || (parseFloat(item?.result) > parseFloat(item?.refMaxValue)))) {
        setPopupMessage("Please enter a result value between reference minimum value and reference maximum value.");
        setLoading(true);
        setStatus(true);
      }

      // else if (customerAddTest.results.some(item => (item.result < item.refMinValue) && (item.result > item.refMaxValue))) {
      //   setPopupMessage("Result value needs to be between reference minimum value and reference maximum value.");
      //   setLoading(true);
      //   setStatus(true);
      // }
      // else if (customerAddTest.results.every((item) => item.)) {
      //   setPopupMessage("Please add the result for all the biomarkers.");
      //   setLoading(true);
      //   setStatus(true);
      // }
      else {
        setTestData({ ...dataToSend })
        setConfirmedModal(true);

      }
    } catch (Error) {
      console.log("error", Error)
      setPopupMessage("Error processing this request");
      setLoading(true);
    }

  }

  const addExternalReport = async () => {
    setLoader(true)
    let externalReportData;

    if (isExistingCustomer) {
      externalReportData = { ...testData }
    } else {
      externalReportData = { ...testData, ...customerData }
      externalReportData.gender = customerData?.sex
      externalReportData.zip = customerData?.postCode
      externalReportData.firstName = customerData?.firstName.trim()
      externalReportData.lastName = customerData?.lastName.trim()
    }

    try {

      const response = await axios.post(
        `${process.env.REACT_APP_BASE_URL}/order/external-report-${isExistingCustomer ? "existing" : "new"}`,
        externalReportData,
        config
      );
      // console.log("response>>>", response)

      if (response.status == 200) {
        // Show success popup upon successful submission
        setPopupMessage("Form submitted successfully!");
        setLoading(true);
        setStatus(true);
      }

      // Redirect after a delay
      setTimeout(() => {
        navigate("/AdminPanel");
      }, 1000);

    } catch (error) {
      console.log("error>>>", error)

      if (
        error?.response?.data?.err ||
        error?.response?.status === 400 ||
        error?.response?.status === 401
      ) {
        setPopupMessage(
          error?.response?.data?.error || error?.response?.data?.message || "Something went wrong"
        );
        setLoading(true);
        setLoader(false)
        return;

      } else if (
        error?.response?.status === 500
      ) {
        setPopupMessage(
          error?.response?.data?.error?.name || error?.response?.data?.error || "Something went wrong"
        );
        setLoading(true);
        setLoader(false)

        return;
      } else {
        setPopupMessage("Something went wrong! Please try again later.");
        setLoading(true);
        setLoader(false)

        return
      }
    }
    setLoader(false)


  }

  return (
    <div className="dashboards product-admin">
      <div className="container-1600">
        <div className="left-right-bar">
          <Sidebar />

          <section className="admin-side-side  
equal-height-2 

 mb-5">


            <div className=" new-cust-report">
              <div className="btn-shifting-tab">
                <button
                  className={`btn-shifting-specific ${isExistingCustomer ? 'active' : ''}`}
                  onClick={() => changeisExistingCustomer(1)}
                  disabled={isExistingCustomer}
                >
                  Existing Customers
                </button>
                <button
                  className={`btn-shifting-specific ${isExistingCustomer ? '' : 'active'}`}
                  onClick={() => changeisExistingCustomer(0)}
                  disabled={!isExistingCustomer}
                >
                  New Customer
                </button>

              </div>

              {!isExistingCustomer && <ExternalCustomer customerData={customerData} setcustomerData={setcustomerData} />}
              <ExternalTest isExistingCustomer={isExistingCustomer} validateCustomer={validateCustomer} customerData={customerData} loader={loader} />

            </div>
          </section>
        </div>
      </div>

      {/* {show && <Deletepopup handleShow={setShow} />} */}

      {loading && (
        <ErrorPopup
          text={popupMessage}
          setText={setPopupMessage}
          status={status}
          handleShow={setLoading}
        />
      )}
      {confirmedModal && (
        <Modal
          className="logoutmodal delet-modale"
          show={true}
          onHide={() => setConfirmedModal(false)}
        >
          <Modal.Body>
            {/* <img src={deletimg} alt="" className="pb-2" /> */}
            <h1>Once result has been uploaded it cannot be changed</h1>
            <i
              className="fa-solid fa-xmark close-mod"
              onClick={() => setConfirmedModal(false)}
            ></i>
          </Modal.Body>
          <Modal.Footer>
            <button
              className="color-set-modal"
              onClick={() => setConfirmedModal(false)}
            >
              Close
            </button>

            <button
              style={{ backgroundColor: "#7a9ea0" }}
              className="delete-modal-btn"
              onClick={() => { setConfirmedModal(false); addExternalReport(); }}
            >
              Save
            </button>
          </Modal.Footer>
        </Modal>
      )}
    </div>



  );
}

export default ExternalReport;
