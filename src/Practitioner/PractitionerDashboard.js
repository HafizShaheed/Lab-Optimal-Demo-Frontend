import React, { useState, useEffect } from "react";
import PractitionerSIdebar from "./Component/PractitionerSIdebar";
import { Link } from "react-router-dom";
import testicon from "../assets/images/testiconpr.png";
import ThreeDummyImg from "../assets/images/three-user.png";
import SendImg from "../assets/images/feather-send.png";
import PracNotiGirlImgOne from "../assets/images/girl-two.png";
import PracNotiGirlImgTwo from "../assets/images/girl-one.png";
import Box from "@mui/material/Box";
import TextField from "@mui/material/TextField";
import Modal from "react-bootstrap/Modal";
import backicon from "../assets/images/backicon.svg";
import axios from "axios";
import formatDate, { notificationTimeFormatter, getRole, getCookie } from "../assets/helpers/Helpers";
import { useSelector } from "react-redux";
import { CircularProgress } from "@mui/material";

function PractitionerDashboard() {
  const { currentUser } = useSelector(store => store.currentUser);
  const token = getCookie();
  const payloads = token.split(".");
  const payloadValue = JSON.parse(atob(payloads[1]));
  const userId = payloadValue?.id;
  const [practitioner, setPractitioner] = useState({
    firstName: "",
    lastName: "",
    ahpraNumber: "",
    clinicalName: "",
    email: "",
    emergencyContactNumber: "+61",
    postalAddressLine1: "",
    state: "",
    city: "",
    zipOrPostalCode: "",
    receiveNotification: ""
  });
  const [notifications, setNotifications] = useState([]);


  const [showForm, setShowForm] = useState(false);

  const [show, setShow] = useState(false);

  const [getLatestResult, setGetLatestResult] = useState([]);
  const [latestResultLoader, setLatestResultLoader] = useState(false);

  const [practitionerCount, setPractitionerCount] = useState([]);

  const payload = getRole()

  const toggleForm = () => {
    setShowForm(!showForm);
  };


  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

  useEffect(() => {
    const getNotification = async () => {
      try {
        const notifcationsRes = await axios.post(
          `${process.env.REACT_APP_BASE_URL}/practitioner/notifications`,

          {
            email: payload?.email
          }
        );

        if (notifcationsRes.status === 200) {
          setNotifications(notifcationsRes?.data?.notifications);
        }

      } catch (err) {
      }
    };
    getNotification();
  }, []);

  useEffect(() => {

    axios.get(`${process.env.REACT_APP_BASE_URL}/practitioner/get/${userId}`, {
      headers: {
        Authorization: `${token}`,
        "Content-Type": "application/json",

      },
    })
      .then((response) => {
        const res = response?.data?.data[0];
        setPractitioner({
          firstName: res?.firstName,
          lastName: res?.lastName,
          ahpraNumber: res?.ahrpa,
          clinicalName: res?.clinicalName,
          email: res?.email,
          postalAddressLine1: res?.postalAddress1,
          state: res?.state,
          city: res?.city,
          zipOrPostalCode: res?.zip,
          receiveNotification: res?.receiveNotification,
        });

      })
      .catch((error) => {
        console.error("There was a problem with the Axios request:", error);
      });

    (async () => {
      setLatestResultLoader(true);
      try {
        let config = {
          headers: {
            Authorization: `${token}`,
            "Content-Type": "application/json",
          }
        }

        const response1 = axios.get(`${process.env.REACT_APP_BASE_URL}/practitioner/get-connected-latest-test/${userId}`, config);
        const response2 = axios.get(`${process.env.REACT_APP_BASE_URL}/practitioner/count/${userId}`, config);

        const [result1, result2] = await Promise.all([response1, response2]);

        setGetLatestResult(result1.data?.data);
        setPractitionerCount(result2.data);
      }
      catch (err) {
        console.error("ERROR", err);
      }
      setLatestResultLoader(false);
    })();

  }, []);

  return (
    <div >
      <div className="mob-pract-dashboard" >
        <div className="container-1600">
          <div className="left-right-bar">
            <PractitionerSIdebar />

            <section className="admin-side-side mt-4">
              <div className="namecart">
                <div>
                  <h1 className="text-white mb-0">
                    Hi <b> {currentUser?.firstName}!</b>
                  </h1>
                  <h4 className="text-white">
                    Welcome to Practitioner Dashboard
                  </h4>
                </div>
              </div>
              <div className="practitionerHomepage mt-5">
                <div className="resultcartside p-4">
                  <h4 className="text-uppercase semibold mt-2 mb-4 ">
                    Latest Test Results
                  </h4>
                  <div className="mob-test-reult-practitioner">
                    {latestResultLoader ?
                      <div className="text-center">
                        <CircularProgress style={{ color: '#7b9fa1' }} />
                      </div>
                      : null}
                    {getLatestResult && getLatestResult.length > 0 ?
                      getLatestResult.map((item, index) => (
                        <div key={index} className="test-result-practitioner-list d-flex justify-content-between mb-3 ">
                          <span className="d-flex justify-content-between flex-column justify-content-between mob-date-test-result">
                            <h2>{item.buildProduct ? item.buildProduct?.name || '' : item.mainProduct?.name || ''}</h2>
                            <p className="d-flex flex-column">
                              Date Sent <span>{item?.createdAt ? formatDate(item?.createdAt) : ''}</span>
                            </p>
                          </span>

                          <span className="d-flex justify-content-between flex-column justify-content-between">
                            <h2>Emailed To</h2>
                            <p>{item?.customer?.email || ''}</p>
                          </span>

                          <span className="d-flex justify-content-between flex-column justify-content-between">
                            <h2>First Name</h2>
                            <p>{item?.customer?.firstName || ''}</p>
                          </span>

                          <span className="d-flex justify-content-between flex-column justify-content-between">
                            <h2>Last Name</h2>
                            <p>{item?.customer?.lastName || ''}</p>
                          </span>

                          <span className="d-flex justify-content-between flex-column justify-content-between">
                            <h2>Tests</h2>
                            <Link to="/PractitionerResult">
                              <img src={testicon} alt="" />
                            </Link >
                          </span>
                        </div>
                      ))
                      :
                      <p className="text-center">No test</p>
                    }
                  </div>
                </div>


                <div className="practitioner-dash-main-right">
                  <div className="mb-3 bg-gradient-aqua radius-10 practitioner-dash-main-right-inner py-2 px-4">
                    <div className="bg-white rounded-img-parent p-3 rounded-circle">
                      <img className="dummy-img" src={ThreeDummyImg} alt="" />
                    </div>
                    <div className="d-flex flex-column align-items-center ps-5 mob-heading-client">
                      <h6 className="text-white fw-medium mb-0 right-practitioner-heading-one mob-heading-client">
                        Clients
                      </h6>
                      <h3 className="text-white fw-medium mb-0 right-practitioner-heading-two">
                        {practitionerCount?.totalConnections || 0}
                      </h3>
                    </div>
                  </div>
                  <div className="mb-3 bg-gradient-aqua radius-10 practitioner-dash-main-right-inner py-2 px-4">
                    <div className="bg-white p-3 rounded-circle rounded-img-parent">
                      <img className="send-img" src={SendImg} alt="" />
                    </div>
                    <div className="d-flex flex-column align-items-center ps-5 mob-heading-client">
                      <h6 className="text-white fw-medium mb-0 right-practitioner-heading-one mob-heading-client">
                        Total Tests Sent
                      </h6>
                      <h3 className="text-white fw-medium mb-0 right-practitioner-heading-two">
                        {practitionerCount?.testSent || 0}
                      </h3>
                    </div>
                  </div>
                  <div className="practitioner-dash-main-notification py-4 px-3">
                    <h3 className="pract-Notifications-heading fw-semibold text-center mb-0">
                      Notifications
                    </h3>
                    <div className="notification-box-parent d-flex flex-column gap-3 mt-4">
                      {notifications?.map((notification, index) => {
                        return (
                          <div
                            className="notifications-box bg-white d-flex align-items-center py-2 px-3 position-relative"
                            key={index}
                          >
                            <span className="notification-dot position-absolute end-0 top-0 rounded-circle me-2 mt-1"></span>
                            <div>
                              <img src={PracNotiGirlImgOne} alt="" />
                            </div>
                            <div className="notifications-box-text-content d-flex flex-column">
                              <h4 className="notification-box-heading fw-medium mb-0 aaa">
                                {/* {notification.title} */}
                                {notification?.activity === "ACTIVE" ? "YOUR ACCOUNT HAS BEEN ACTIVATED" : notification?.activity === "INACTIVE" ? "YOUR ACCOUNT HAS BEEN DEACTIVATED" : notification?.activity === "PENDING" ? "YOUR ACCOUNT IS SUBJECT TO APPROVAL" : notification?.activity === "DECLINED" ? "YOUR REQUEST HAS BEEN DECLINED BY THE OPTIMA" : notification.activity}
                              </h4>
                              {/* <p className="notification-box-para fw-medium mb-0">
                                {notification?.activity === "ACTIVE" ? "YOUR ACCOUNT HAS BEEN ACTIVATED" : notification?.activity === "INACTIVE" ? "YOUR ACCOUNT HAS BEEN DEACTIVATED" : notification?.activity === "PENDING" ? "YOUR ACCOUNT IS SUBJECT TO APPROVAL" : notification?.activity === "DECLINED" ? "YOUR REQUEST HAS BEEN DECLINED BY THE OPTIMA" : notification.activity}
                              </p> */}
                              <span className="notification-box-sm fw-regular">
                                {/* {notification.createdAt} */}
                                {notificationTimeFormatter(notification.createdAt)}
                              </span>
                            </div>
                          </div>
                        );
                      })}

                      <div
                        className="notifications-box bg-white d-flex align-items-center py-2 px-3 position-relative"

                      >
                        <span className="notification-dot position-absolute end-0 top-0 rounded-circle me-2 mt-1"></span>
                        <div>
                          <img src={PracNotiGirlImgOne} alt="" />
                        </div>
                        <div className="notifications-box-text-content d-flex flex-column">
                          <h4 className="notification-box-heading fw-medium mb-0 aaa">
                            Welcome
                          </h4>
                          <p className="notification-box-heading fw-medium mb-0 aaa">
                            Your account has been registered
                          </p>
                          <span className="notification-box-sm fw-regular">

                          </span>
                        </div>
                      </div>

                      {/* <div className="notifications-box bg-white d-flex align-items-center py-2 px-3 position-relative">
                        <span className="notification-dot position-absolute end-0 top-0 rounded-circle me-2 mt-1"></span>
                        <div>
                          <img src={PracNotiGirlImgOne} alt="" />
                        </div>
                        <div className="notifications-box-text-content d-flex flex-column">
                          <h4 className="notification-box-heading fw-medium mb-0">
                            Lorem ipsum dolor sit amet
                          </h4>
                          <p className="notification-box-para fw-medium mb-0">
                            Lorem ipsum dolor sit amet, consectetur adipiscing
                            elit, sed doincididunt ut labore et dolore magna
                            aliqua...
                          </p>
                          <span className="notification-box-sm fw-regular">
                            3 hours ago
                          </span>
                        </div>
                      </div>
                      <div className="notifications-box bg-white d-flex align-items-center py-2 px-3 position-relative">
                        <span className="notification-dot position-absolute end-0 top-0 rounded-circle me-2 mt-1"></span>
                        <div>
                          <img src={PracNotiGirlImgTwo} alt="" />
                        </div>
                        <div className="notifications-box-text-content d-flex flex-column">
                          <h4 className="notification-box-heading fw-medium mb-0">
                            Lorem ipsum dolor sit amet
                          </h4>
                          <p className="notification-box-para fw-medium mb-0">
                            Lorem ipsum dolor sit amet, consectetur adipiscing
                            elit, sed doincididunt ut labore et dolore magna
                            aliqua...
                          </p>
                          <span className="notification-box-sm fw-regular">
                            3 hours ago
                          </span>
                        </div>
                      </div>
                      <div className="notifications-box bg-white d-flex align-items-center py-2 px-3 position-relative">
                        <span className="notification-dot position-absolute end-0 top-0 rounded-circle me-2 mt-1"></span>
                        <div>
                          <img src={PracNotiGirlImgOne} alt="" />
                        </div>
                        <div className="notifications-box-text-content d-flex flex-column">
                          <h4 className="notification-box-heading fw-medium mb-0">
                            Lorem ipsum dolor sit amet
                          </h4>
                          <p className="notification-box-para fw-medium mb-0">
                            Lorem ipsum dolor sit amet, consectetur adipiscing
                            elit, sed doincididunt ut labore et dolore magna
                            aliqua...
                          </p>
                          <span className="notification-box-sm fw-regular">
                            3 hours ago
                          </span>
                        </div>
                      </div>
                      <div className="notifications-box bg-white d-flex align-items-center py-2 px-3 position-relative">
                        <span className="notification-dot position-absolute end-0 top-0 rounded-circle me-2 mt-1"></span>
                        <div>
                          <img src={PracNotiGirlImgTwo} alt="" />
                        </div>
                        <div className="notifications-box-text-content d-flex flex-column">
                          <h4 className="notification-box-heading fw-medium mb-0">
                            Lorem ipsum dolor sit amet
                          </h4>
                          <p className="notification-box-para fw-medium mb-0">
                            Lorem ipsum dolor sit amet, consectetur adipiscing
                            elit, sed doincididunt ut labore et dolore magna
                            aliqua...
                          </p>
                          <span className="notification-box-sm fw-regular">
                            3 hours ago
                          </span>
                        </div>
                      </div>
                      <div className="notifications-box bg-white d-flex align-items-center py-2 px-3 position-relative">
                        <span className="notification-dot position-absolute end-0 top-0 rounded-circle me-2 mt-1"></span>
                        <div>
                          <img src={PracNotiGirlImgOne} alt="" />
                        </div>
                        <div className="notifications-box-text-content d-flex flex-column">
                          <h4 className="notification-box-heading fw-medium mb-0">
                            Lorem ipsum dolor sit amet
                          </h4>
                          <p className="notification-box-para fw-medium mb-0">
                            Lorem ipsum dolor sit amet, consectetur adipiscing
                            elit, sed doincididunt ut labore et dolore magna
                            aliqua...
                          </p>
                          <span className="notification-box-sm fw-regular">
                            3 hours ago
                          </span>
                        </div>
                      </div>
                      <div className="notifications-box bg-white d-flex align-items-center py-2 px-3 position-relative">
                        <span className="notification-dot position-absolute end-0 top-0 rounded-circle me-2 mt-1"></span>
                        <div>
                          <img src={PracNotiGirlImgTwo} alt="" />
                        </div>
                        <div className="notifications-box-text-content d-flex flex-column">
                          <h4 className="notification-box-heading fw-medium mb-0">
                            Lorem ipsum dolor sit amet
                          </h4>
                          <p className="notification-box-para fw-medium mb-0">
                            Lorem ipsum dolor sit amet, consectetur adipiscing
                            elit, sed doincididunt ut labore et dolore magna
                            aliqua...
                          </p>
                          <span className="notification-box-sm fw-regular">
                            3 hours ago
                          </span>
                        </div>
                      </div> */}
                    </div>
                  </div>
                </div>
              </div>
            </section>
          </div>
        </div>
      </div>

      {/* back to dashboard */}
      <Modal
        className="backtohome"
        show={show}
        onHide={handleClose}
        centered
        size="lg"
      >
        <Modal.Body>
          <img src={backicon} alt="" />
        </Modal.Body>
        <Modal.Footer className="d-block py-4">
          <p className="mb-4" style={{ textAlign: "center", color: "#C5C5C5" }}>
            Your request has been sent to your customer
          </p>
          <Link onClick={handleClose} to="" className="backtodashboard">
            <i className="fa-regular fa-circle-left"></i> Back to dashboard
          </Link>
        </Modal.Footer>
      </Modal>
    </div>
  );
}

export default PractitionerDashboard;
