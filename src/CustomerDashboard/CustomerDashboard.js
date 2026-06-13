import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Sidebarcustomer from "./Components/Sidebarcustomer";
import axios from "axios";
import Header from "../Components/Header/Header";
import { useSelector } from "react-redux";
import Modal from "react-bootstrap/Modal";

import formatDate, { getCookie } from "../assets/helpers/Helpers";

function CustomerDashboard() {
  const token = getCookie();
  const payloads = token?.split(".");
  const payloadValue = JSON.parse(atob(payloads[1]));
  const userId = payloadValue?.id;
  const [latestResult, setLatestResult] = useState({});
  const navigate = useNavigate();
  const [show, setShow] = useState(false);

  const [allBioMarkers, setAllBioMarkers] = useState({});
  const [heartScore, setHeartScore] = useState({});
  const [healthScore, setHealthScore] = useState({});

  const handleBiomarkerModalClose = () => setShow(false);
  const handleBiomarkerModalShow = () => setShow(true);
  const sleepOptions = [
    { id: 1, option: "6hrs" },
    { id: 2, option: "6-7hrs" },
    { id: 3, option: "7-8.5hrs" },
    { id: 4, option: "8.5-10hrs" },
    { id: 5, option: "more than 10hrs" },
  ];

  const stepsOption = [
    { id: 1, option: "1.5k>" },
    { id: 2, option: "1.5-3k" },
    { id: 3, option: "10k+" },
  ];

  const { currentUser, customerPercentages } = useSelector(
    (state) => state.currentUser
  );

  const sleepHours = (hoursId) => {
    let sleep = sleepOptions.find((item) => {
      return item.id == hoursId;
    });
    if (sleep?.option) {
      return sleep?.option;
    }
    return "0hrs";
  };

  const stepOptionFind = (stepsId) => {
    let stpOption = stepsOption.find((item) => {
      return item.id == stepsId;
    });
    if (stpOption?.option) {
      return stpOption?.option;
    }
    return "0";
  };

  const handleNavigateDetail = (testId, productId) => {
    navigate("/CustomerTestReport", { state: { testId, productId } });
    // /TestReport
  };

  const totalAbnormal =
    (latestResult?.buildProductTestsForBio &&
      latestResult?.buildProductTestsForBio.length > 0
      ? parseFloat(latestResult?.buildProductTestsForBio[0]?.totalAbnormal)
      : 0) +
    (latestResult?.mainProductTestForBio &&
      latestResult?.mainProductTestForBio.length > 0
      ? parseFloat(latestResult?.mainProductTestForBio[0]?.totalAbnormal)
      : 0);

  const totalImprovement =
    (latestResult?.buildProductTestsForBio &&
      latestResult?.buildProductTestsForBio.length > 0
      ? parseFloat(latestResult?.buildProductTestsForBio[0]?.totalAtRisk)
      : 0) +
    (latestResult?.mainProductTestForBio &&
      latestResult?.mainProductTestForBio.length > 0
      ? parseFloat(latestResult?.mainProductTestForBio[0]?.totalAtRisk)
      : 0);

  const totalDesirable =
    (latestResult?.buildProductTestsForBio &&
      latestResult?.buildProductTestsForBio.length > 0
      ? parseFloat(latestResult?.buildProductTestsForBio[0]?.totalDesirable)
      : 0) +
    (latestResult?.mainProductTestForBio &&
      latestResult?.mainProductTestForBio.length > 0
      ? parseFloat(latestResult?.mainProductTestForBio[0]?.totalDesirable)
      : 0);

  const desirablePercentage =
    (totalDesirable / (totalAbnormal + totalDesirable)) * 100;
  const abnormalPercentage =
    (totalAbnormal / (totalAbnormal + totalDesirable)) * 100;

  const improvementPercentages =
    (totalImprovement / (totalAbnormal + totalDesirable)) * 100;
  const handlelistofBiomarker = () => {
    handleBiomarkerModalShow();
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch(
          `${process.env.REACT_APP_BASE_URL}/order/getLatestResult/${userId}`
        );
        const data = await response.json();

        if (response.ok) {
          setLatestResult(data);
        } else {
        }
      } catch (error) { }
    };

    let config = {
      headers: {
        Authorization: `${token}`,
      },
    };

    const getAllBioMarkers = async () => {
      try {
        const response = await axios.get(
          `${process.env.REACT_APP_BASE_URL}/order/getMatchingByCustomer/${userId}`
        );
        let heartScore = await axios.get(`${process.env.REACT_APP_BASE_URL}/customer/calculate-heart-score/${currentUser?.id}`, config);
        let healthScore = await axios.get(`${process.env.REACT_APP_BASE_URL}/customer/calculate-health-score/${currentUser?.id}`, config);
        setHealthScore(healthScore.data);
        setHeartScore(heartScore.data);

        setAllBioMarkers(response.data);
      } catch (error) {
        console.error("ERROR", error);
      }
    };

    fetchData();
    getAllBioMarkers();
  }, []);


  return (
    <div className="dashboards customer-dashboard">
      <Header />
      <div className="container-1600">
        <div className="left-right-bar">
          <Sidebarcustomer />

          <section className="admin-side-side equal-height-cust
">
            <h1 className=" mb-0" style={{ color: "var(--Slate)" }}>
              Hi
              {currentUser?.firstName && currentUser?.lastName ? (
                <b> {`${currentUser?.firstName} ${currentUser?.lastName}!`}</b>
              ) : (
                <b> User!</b>
              )}
            </h1>
            <div className="row  mt-4">
              <div className="col-lg-6">
                <h3 className="recent-time-head mb-0" style={{ color: "var(--Slate)" }}>
                  Recent Test at a Glance
                </h3>
                <div className="recenttestcustomer mb-4">
                  <div className="recent-glace">
                    <p>Test Name:</p>
                    <p>
                      {latestResult?.sortedTests?.buildProduct
                        ? latestResult?.sortedTests?.buildProduct?.name
                        : latestResult?.sortedTests?.mainProduct
                          ? latestResult?.sortedTests?.mainProduct?.name
                          : ""}
                    </p>
                  </div>
                  <div className="recent-glace">
                    <p>Test Date:</p>
                    <p>
                      {latestResult?.sortedTests?.createdAt
                        ? formatDate(latestResult?.sortedTests?.createdAt)
                        : ""}
                    </p>
                  </div>
                  <div className="recent-glace">
                    <p>Number of Times Tested:</p>
                    <p>{latestResult?.numberOfTotalTested}</p>
                  </div>
                  <div className="recent-glace">
                    <p>Biomarkers</p>
                    <div className="d-flex gap-2">
                      <span style={{ background: "red" }}>
                        {latestResult?.sortedTests?.Abnormal || 0}
                      </span>
                      <span style={{ background: "#FF8D0A" }}>{latestResult?.sortedTests?.AtRisk || 0}</span>
                      <span style={{ background: "#4BB206" }}>
                        {latestResult?.sortedTests?.Desirable || 0}
                      </span>
                    </div>
                  </div>
                  <div className="text-center">
                    <button
                      onClick={() =>
                        handleNavigateDetail(
                          latestResult?.sortedTests?.id,
                          latestResult?.sortedTests?.buildProductId ||
                          latestResult?.sortedTests?.mainProductId
                        )
                      }
                      className={`test-view-btn-customer ${!latestResult.sortedTests ? "cursor-not-allowed" : ""
                        }`}
                      disabled={!latestResult.sortedTests}
                    >
                      View Result
                    </button>
                  </div>
                </div>

                <div className="recenttestcustomer">
                  <h3 className="text-center mb-4" style={{ color: "#FBF7EF" }}>
                    Your Biomarkers at a Glance
                  </h3>

                  <div className="recent-glace glace-2">
                    <div className="w-100">
                      <p>
                        Abnormal :
                        <span
                          style={{
                            background: "red",
                            width: `${abnormalPercentage}%`,
                          }}
                        ></span>
                      </p>
                    </div>
                    <p>
                      {(latestResult?.buildProductTestsForBio &&
                        latestResult?.buildProductTestsForBio.length > 0
                        ? parseFloat(
                          latestResult?.buildProductTestsForBio[0]
                            ?.totalAbnormal
                        )
                        : 0) +
                        (latestResult?.mainProductTestForBio &&
                          latestResult?.mainProductTestForBio.length > 0
                          ? parseFloat(
                            latestResult?.mainProductTestForBio[0]
                              ?.totalAbnormal
                          )
                          : 0)}
                    </p>
                  </div>

                  <div className="recent-glace glace-2">
                    <div className="d-flex gap-2">
                      <p>
                        Need improvement:
                        <span
                          style={{
                            background: "orange",
                            width: `${improvementPercentages}%`,
                          }}
                        ></span>
                      </p>
                    </div>
                    <p>
                      {(latestResult?.buildProductTestsForBio &&
                        latestResult?.buildProductTestsForBio.length > 0
                        ? parseFloat(
                          latestResult?.buildProductTestsForBio[0]
                            ?.totalAtRisk
                        )
                        : 0) +
                        (latestResult?.mainProductTestForBio &&
                          latestResult?.mainProductTestForBio.length > 0
                          ? parseFloat(
                            latestResult?.mainProductTestForBio[0]
                              ?.totalAtRisk
                          )
                          : 0)}
                    </p>
                  </div>

                  <div className="recent-glace glace-2">
                    <div className="w-100">
                      <p>
                        Optimal:
                        <span
                          style={{
                            background: "#31FF00",
                            width: `${desirablePercentage}%`,
                          }}
                        ></span>
                      </p>
                    </div>

                    <p>
                      {(latestResult?.buildProductTestsForBio &&
                        latestResult?.buildProductTestsForBio.length > 0
                        ? parseFloat(
                          latestResult?.buildProductTestsForBio[0]
                            ?.totalDesirable
                        )
                        : 0) +
                        (latestResult?.mainProductTestForBio &&
                          latestResult?.mainProductTestForBio.length > 0
                          ? parseFloat(
                            latestResult?.mainProductTestForBio[0]
                              ?.totalDesirable
                          )
                          : 0)}
                    </p>
                  </div>
                </div>
              </div>
              <div className="col-lg-6">
                <h3
                  className=" mb-0 opacity-0"
                  style={{ color: "var(--Slate)" }}
                >
                  Recent Test at a Glance
                </h3>
                <div className="recenttestcustomer mb-4">
                  <Link to="/HealthprofileCustomer">
                    <div className="recent-glace mb-0">
                      <p>Profile Completion</p>
                      {customerPercentages?.ProfileCompletion
                        ?.CompletedPercentage ? (
                        <p>{`${parseInt(
                          customerPercentages?.ProfileCompletion
                            ?.CompletedPercentage
                        )} %`}</p>
                      ) : (
                        <p>0%</p>
                      )}
                    </div>
                  </Link>
                </div>
                {allBioMarkers?.OverallPercentage >= 75 ? (
                  ""
                ) : (
                  <div class="slide-left">
                    {/* <marquee>
                      <span style={{ fontSize: "14px", color: "red" }}>
                        Health Score & Heart Rate will be functional when all
                        these biomarkers have been tested.
                      </span>
                    </marquee> */}
                  </div>
                )}
                <div className="see-all">
                  {/* <button
                    className="see-all-btn font-poppins-semibold"
                    onClick={handleBiomarkerModalShow}
                  >
                    See list of Biomarkers
                  </button> */}
                </div>
                <div
                  className="d-flex gap-4"
                  title="To generate the health score, we require the results of 56 specific biomarkers."
                >
                  <div className="scoringNresults">
                    <div className="cus-hover-dailog">Complete Biomarkers Data To View Score</div>
                    <div
                      className={`hexagon-box 
                      ${healthScore?.healthScore <= 45 ? 'Fourth'
                          : healthScore?.healthScore <= 70 ? 'second'
                            : 'first'
                        }
                      `}
                      style={{
                        filter:
                          healthScore?.key
                            ? ""
                            : "grayscale(100%)",
                        opacity: healthScore?.key
                          ? 1
                          : 0.4,
                      }}
                    >


                      <p>
                        Health <br /> Score
                      </p>
                      <span>{healthScore?.healthScore}</span>
                    </div>
                  </div>
                  <div className="scoringNresults">
                    <div className="cus-hover-dailog cus-hover-dailog-2">Complete Biomarkers Data To View Score</div>
                    <div
                      className={`hexagon-box 
                      ${heartScore?.heartScore <= 4.5 ? 'Fourth'
                          : heartScore?.heartScore <= 7.0 ? 'second'
                            : 'first'
                        }
                      `}
                      style={{
                        filter:
                          heartScore?.key
                            ? ""
                            : "grayscale(100%)",
                        opacity: heartScore?.key
                          ? 1
                          : 0.4,
                      }}
                    >


                      <p>
                        Heart <br /> Score
                      </p>
                      <span>{heartScore?.heartScore}</span>
                    </div>
                  </div>
                </div>
                <div className="recenttestcustomer recent-two mt-5 mb-5">
                  <div className="d-flex gap-2 mob-hexagons">
                    <div className="scoringNresults">
                      <div className="hexagon-box second">

                        {customerPercentages?.lifestyleData
                          ?.restingHeartRate ? (
                          <>
                            <span>{`${customerPercentages?.lifestyleData?.restingHeartRate}`}</span>
                            <br />
                            <span>RHR</span>
                          </>
                        ) : (
                          <>
                            <span>0</span>
                            <br />
                            <span>RHR</span>
                          </>
                        )}
                      </div>

                    </div>
                    <div className="scoringNresults">
                      <div className="hexagon-box Fourth">
                        <p>
                          {sleepHours(
                            customerPercentages?.lifestyleData?.hoursOfSleep
                          )}
                        </p>
                        {/* test */}
                        <span>Sleep</span>
                      </div>
                    </div>
                    <div className="scoringNresults">
                      <div className="hexagon-box first">
                        <p>
                          {customerPercentages?.lifestyleData?.underStress ? (
                            <p>{`${customerPercentages?.lifestyleData?.underStress} `}</p>
                          ) : (
                            <p>0</p>
                          )}
                          Stress
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="d-flex gap-2 mob-hexagons mt-4">
                    <div className="scoringNresults">
                      <div className="hexagon-box second">
                        <p>
                          {stepOptionFind(
                            customerPercentages?.lifestyleData?.stepsPerDay
                          )}
                        </p>
                        <span>Steps</span>
                      </div>
                    </div>
                    <div className="scoringNresults">
                      <div className="hexagon-box first">
                        <p>
                          {customerPercentages?.lifestyleData?.lastBP ? (
                            <p>{`${customerPercentages?.lifestyleData?.lastBP} `}</p>
                          ) : (
                            <p>0</p>
                          )}
                          BPM
                        </p>
                      </div>
                    </div>
                    <div className="scoringNresults">
                      <div className="hexagon-box first">
                        <p>
                          {customerPercentages?.lifestyleData?.exercise ? (
                            <p>{`${customerPercentages?.lifestyleData?.exercise} `}</p>
                          ) : (
                            <p>0</p>
                          )}
                          Exercise
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>

      {/* modal  */}
      {show ? (
        <Modal
          className="deletedmodalpractit Biomarkers-list-container"
          show={handleBiomarkerModalShow}
          onHide={handleBiomarkerModalClose}
          size="lg"
          aria-labelledby="contained-modal-title-vcenter"
          centered
        >
          <i
            onClick={handleBiomarkerModalClose}
            className="fa-solid fa-xmark closehandlebtndelet"
          ></i>

          <Modal.Body>
            <h3 className="biomarkers-heading">Biomarkers</h3>
            <div className="latest-order-box-parent ">
              <div className="Biomarkers-thead">
                <ul className="order-list biomarker-list">
                  <li>
                    <a>S.No</a>
                  </li>
                  <li>
                    <a>Biomarkers</a>
                  </li>
                  {/* <li>
                    <a>Optimal</a>
                  </li> */}
                  <li>
                    <a>Status</a>
                  </li>
                </ul>
              </div>
              {allBioMarkers?.BiomarkerResults &&
                allBioMarkers?.BiomarkerResults.length > 0
                ? allBioMarkers?.BiomarkerResults.slice()
                  .reverse()
                  .map((item, index) => (
                    <div key={index} className="sec-order-box Biomarkers-td">
                      <ul className="sec-order-list biomarker-lists">
                        <li>
                          <span>{index + 1}</span>
                        </li>
                        <li>
                          <span>{item?.Biomarker}</span>
                        </li>
                        {/* <li>
                          <span>{item?.MatchingStatus == 0 ? 'Abnormal' : item?.MatchingStatus == 1 ? 'Desirable' : 'null'}</span>
                        </li> */}

                        <li>
                          <div className="act-inact d-flex justify-content-evenly">
                            {item?.isTested === 0 ? (
                              <span
                                className="tested"
                                style={{ color: "red" }}
                              >
                                Not Tested
                              </span>
                            ) : (
                              <span
                                className="tested"
                                style={{ color: "green" }}
                              >
                                Tested
                              </span>
                            )}
                          </div>
                        </li>
                      </ul>
                    </div>
                  ))
                : []}
            </div>
          </Modal.Body>
        </Modal>
      ) : null}
    </div>
  );
}

export default CustomerDashboard;
