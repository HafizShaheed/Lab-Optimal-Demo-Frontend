import React, { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import Header from "../Components/Header/Header";
import Sidebarcustomer from "./Components/Sidebarcustomer";
import healthscore from "../../src/assets/images/healthscore.png";
import { CanvasJSChart } from "canvasjs-react-charts";
import axios from 'axios'
import { useSelector } from 'react-redux'
import formatDate, { getCookie, flattenObject, getRole } from "../assets/helpers/Helpers";
import LineGraph from "../Components/LineGraph";
import HealthRangeSlider from "../Admin/Components/HealthRangeSlider";
import DynamicSvg from "./Components/circlgraph";
import Sidebar from "../Components/Sidebar";
import PractitionerSIdebar from "../Practitioner/Component/PractitionerSIdebar";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";
import RelatedArticle from "./Components/RelatedArticle";
function CustomerVitalsReport() {
  const [dataPoints, setDataPoints] = useState([]);
  let token = getCookie();
  let { role } = getRole();
  let config = {
    headers: {
      Authorization: `${token}`,
      "Content-Type": "application/json",
    },
  };
  const { currentUser } = useSelector(state => state?.currentUser);
  let userDob = currentUser.dob;
  let userGender = currentUser.gender;

  const [biomarkerDetails, setBiomarkerDetails] = useState({});
  const [biomarkerHistory, setBiomarkerHistory] = useState([]);
  const [additionalSections, setAdditionalSections] = useState([]);
  const allKeys = ["deviation", "test_Testosterone", "specialist", "recommendation", "methods_Increase", "methods_Decrease"];
  const location = useLocation();
  let { bioId, data } = location.state || { bioId: null, data: null };

  const navigate = useNavigate();



  // Generate some dummy data points initially
  useEffect(() => {
    const initialDataPoints = [];
    for (let i = 0; i < 10; i++) {
      initialDataPoints.push({ x: i, y: Math.random() * 100 }); // Random y-values
    }
    setDataPoints(initialDataPoints);
  }, []);

  // Update data points at regular intervals
  useEffect(() => {
    let xVal = dataPoints.length;
    const updateInterval = 10000000;

    const interval = setInterval(() => {
      setDataPoints((prevDataPoints) => {
        const newDataPoints = [...prevDataPoints];
        newDataPoints.push({ x: xVal, y: Math.random() * 100 }); // Random y-value
        if (newDataPoints.length > 20) {
          newDataPoints.shift();
        }
        xVal++;
        return newDataPoints;
      });
    }, updateInterval);

    return () => clearInterval(interval);
  }, [dataPoints]);

  const [ratioGraph, setRatioGraph] = useState(false);

  const calculateAge = (dobString) => {
    // Parse the DOB string into a Date object
    const dob = new Date(dobString);

    // Get the current date
    const now = new Date();

    // Calculate the difference in years
    let age = now.getFullYear() - dob.getFullYear();

    // Adjust the age if the birthday hasn't occurred yet this year
    if (now.getMonth() < dob.getMonth() || (now.getMonth() === dob.getMonth() && now.getDate() < dob.getDate())) {
      age--;
    }

    return age;
  };

  useEffect(() => {
    if (bioId) {
      (async () => {
        try {
          const res = await axios.get(`${process.env.REACT_APP_BASE_URL}/customer/fetch-biomarker-by-id/${bioId}/${currentUser.id}`, config);


          const ratioGraphRes = await axios.get(`${process.env.REACT_APP_BASE_URL}/customer/calculate-ratio/${currentUser.id}/${bioId}`, config);

          setRatioGraph(ratioGraphRes.data?.data);

          if (res.status === 200) {
            let myBiomarker = res?.data?.biomarker
            setBiomarkerDetails(myBiomarker);
            const allHeadings = ["Why do deviations occur and what does this mean?", `How to test ${myBiomarker.name}?`, "What specialist is required?", "General recommendations:", "Methods to increase:", "Methods to decrease"];
            let addSections = [];
            allKeys.forEach((key, index) => {

              if (myBiomarker[allKeys[index]]) {
                let newSection = {
                  id: index + 1,
                  backendKey: allKeys[index],
                  heading: allHeadings[index],
                  para: myBiomarker[allKeys[index]],
                }
                addSections.push(newSection)
              }
            })
            setAdditionalSections(addSections)

            let history = res?.data?.history;
            const combinedArray = Object.values(history).flat();
            setBiomarkerHistory(combinedArray)
          }
        } catch (error) {
          console.error("ERROR", error);
        }
      })();
    }
    else {
      navigate(-1);
    }
  }, [bioId]);

  return (
    <>
      <div className="dashboards customer-dashboard" style={{ overflowX: "initial" }}>
        <Header />
        <div className="container-1600">
          <div className="left-right-bar">
            {role === 1
              ? <Sidebar />
              : role === 2
                ? <PractitionerSIdebar />
                : <Sidebarcustomer />
            }
            <section className="admin-side-side cust-vital-report-height">
              <div>
                <div className="row ">
                  <div className="col-lg-6">
                    <h1
                      className="mean-admin-title"
                      style={{ fontWeight: "600" }}
                    >
                      {biomarkerDetails?.name}
                    </h1>
                    <p className="cholesterol-detail-inner">

                      {biomarkerDetails?.description}
                    </p>

                    <div className="vital-heading-para-main">
                      {additionalSections.map(section => {
                        return <div className="vital-heading-para-inner" key={section.id}>
                          <h3 className="vital-para-head">{section?.heading}</h3>
                          <p className="vital-para">{section?.para}</p>
                        </div>
                      })}


                      {/* <div className="vital-heading-para-inner">
                        <h3 className="vital-para-head">Why do deviations occur and what does this mean?</h3>
                        <p className="vital-para">
                          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim.
                        </p>
                      </div> */}
                    </div>
                  </div>

                  <div className="col-lg-6 ">
                    <div className="cust-head-left ">
                      <div className="vital-report-bar">
                        <h3 className="report-bar-head">
                          {" "}
                          <span> {`${data?.result} ${biomarkerDetails?.units?.unit}`}</span>
                        </h3>

                        <HealthRangeSlider
                          finalResult={data?.resultPerc || 0}
                          opt_Min={data?.optimalMinPerc || 0}
                          opt_Max={data?.optimalMaxPerc || 0}
                        />


                      </div>
                      <div className="vital-chart-main">

                        <div id="chartContainer" className="vitals-report-chart">
                          <LineGraph
                            customerID={currentUser.id}
                            biomarkerID={bioId}
                          />
                        </div>

                        {/* <div id="chartContainer" className="vitals-report-chart">
                          <CanvasJSChart
                            options={{
                              title: {
                                text: "Dynamic Data",
                                fontSize: 20,
                              },
                              data: [
                                {
                                  type: "line",
                                  dataPoints: dataPoints,
                                },
                              ],
                            }}
                          />
                        </div> */}

                        <div className="vital-result-detail">
                          <div className="vital-result-inner">
                            <h4>Result History</h4>

                            {biomarkerHistory.map((item, index) => {
                              return <div className="inner-detail" key={index}>
                                <span>{item.createdAt}</span>
                                <span>{item.result}</span>
                              </div>
                            })}




                            {/* <div className="inner-detail">
                              <span>17 Jan "23</span>
                              <span>1.00</span>
                            </div> */}

                          </div>
                        </div>
                        <div className="vital-stats-outer">
                          <div className="vital-stats-inner">
                            {/* fahad */}
                            <h4 className="vital-stat-head">Statistics</h4>
                            <div className="vital-stat-detail"><span>Statistics: {userGender}, {calculateAge(userDob)} years of ages</span></div>
                          </div>
                          <div className="outer-three-cond">
                            <div className="inner-three-cond">
                              <span>Abnormal</span>
                              <div className="cond-circle-outer"> <div className="inner-cond-circle"></div><span className="percent-health-score">
                                {`${ratioGraph?.abnormalPercentage?.toFixed(2) || '0'}%`}
                              </span></div>
                            </div>
                            <div className="inner-three-cond">
                              <span>Need improvement</span>
                              <div className="cond-circle-outer">
                                <div style={{ backgroundColor: '#feb117' }} className="inner-cond-circle"></div><span className="percent-health-score">
                                  {`${ratioGraph?.atRiskPercentage?.toFixed(2) || '0'}%`}
                                </span></div>
                            </div>
                            <div className="inner-three-cond">
                              <span>Optimal</span>
                              <div className="cond-circle-outer"> <div style={{ backgroundColor: '#20c200' }} className="inner-cond-circle"></div><span className="percent-health-score">
                                {`${ratioGraph?.desirablePercentage?.toFixed(2) || '0'}%`}
                              </span></div>
                            </div>

                          </div>

                        </div>
                        <div className="circle-container">
                          {ratioGraph &&
                            <DynamicSvg ratioGraph={ratioGraph} />
                          }
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <RelatedArticle />
            </section>
          </div>


        </div>
      </div>
    </>
  );
}

export default CustomerVitalsReport;
