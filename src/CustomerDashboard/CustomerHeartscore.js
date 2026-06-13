import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Header from "../Components/Header/Header";
import Sidebarcustomer from "./Components/Sidebarcustomer";
import HealthAndHeartGrapgh from "./Components/HealthAndHeartGrapgh";
import { useSelector } from "react-redux";
import { getCookie } from "../assets/helpers/Helpers";
import { CircularProgress } from "@mui/material";
import axios from "axios";
function CustomerHeartscore() {
  const token = getCookie();
  let config = {
    headers: {
      Authorization: `${token}`,
    },
  };
  const navigate = useNavigate();
  const { currentUser } = useSelector(store => store.currentUser);
  let { gender, dob } = currentUser;

  const [isLoader, setIsLoader] = useState(false);
  const [dateFormate, setDateFormate] = useState('');
  const [heartScoreState, setHeartScoreState] = useState(false);

  useEffect(() => {
    if (dob) {
      const dateObject = new Date(dob);
      const formattedDateString = dateObject.toISOString().slice(0, 10);
      setDateFormate(formattedDateString);
    }
  }, [dob]);

  useEffect(() => {
    if (token) {
      (async () => {
        if (gender && dateFormate) {
          setIsLoader(true);
          try {
            const response = await axios.get(`${process.env.REACT_APP_BASE_URL}/customer/calculate-heart-score/${gender}/${dateFormate}`, config);
            setHeartScoreState(response.data);
          }
          catch (err) {
            console.error("ERROR", err);
          }
          setIsLoader(false);
        }
      })();
    }
    else {
      navigate('/login');
    }
  }, [gender, dateFormate]);
  return (
    <>
      <div className="dashboards customer-dashboard">
        <Header />
        <div className="container-1600">
          <div className="left-right-bar">
            <Sidebarcustomer />
            <section className="admin-side-side  equal-height-cust-3">
              {isLoader &&
                <div className="text-center">
                  <CircularProgress style={{ color: '#4f6367' }} />
                </div>
              }
              <div className="ml-4 ">
                <div className="row " style={{ position: "relative" }}>
                  <Link to={-1}><i className="fa-solid fa-chevron-left back-btn-icon"> </i> </Link>
                  <div className="col-lg-6">
                    <h1
                      className="mean-admin-title"
                      style={{ fontWeight: "600" }}
                    >
                      Heart Score
                    </h1>
                    <p>
                      Lorem ipsum dolor sit amet, consectetur adipiscing elit,
                      sed do eiusmod tempor incididunt ut labore et dolore magna
                      aliqua. Ut enim ad minim veniam, quis nostrud exercitation
                      ullamco laboris nisi ut aliquip ex ea commodo consequat.
                    </p>
                    <p>
                      Lorem ipsum dolor sit amet, consectetur adipiscing elit,
                      sed do eiusmod tempor incididunt ut labore et dolore magna
                      aliqua. Ut enim ad minim veniam, quis nostrud exercitation
                      ullamco laboris nisi ut aliquip ex ea commodo consequat.
                    </p>
                  </div>
                  {/* <div className="col-lg-2"> </div> */}
                  <div className="col-lg-6">
                    {heartScoreState &&
                      <HealthAndHeartGrapgh data={heartScoreState} />
                    }
                    {/* <div className="borderbg p-3 d-flex justify-content-between flex-column">
                      <h2>Heart Score</h2>

                      <div>
                        <p className="heartrating">8</p>
                        <span>
                          <i className="fa fa-heart"></i>
                        </span>
                      </div>
                    </div> */}
                    <div className="d-flex justify-content-center mt-3 opacity-0">

                      <Link
                        className="biomarkeraddbtn blue text-white"
                        to="/CustomerHeartscore"
                      >
                        See More
                      </Link>
                    </div>
                  </div>
                </div>

                <div className="row mb-5 HealthScoree">
                  <div className="col-lg-6">
                    <div className="left-detail mb-4">
                      <div className="left-inner-details">
                        <h2>Vitals</h2>
                        <p>
                          Lorem ipsum dolor sit amet, consectetur adipiscing
                          elit, sed do eiusmod tempor incididunt ut labore et
                          dolore magna aliqua
                        </p>
                        <div className="vite-score">
                          <div className="first-inner">
                            <span>Markers</span>
                            <span>Weightage</span>
                          </div>
                          <div className="rest-inner">
                            <span>Resting Heart Rate</span>
                            <span>0.5555</span>
                          </div>
                          <div className="rest-inner">
                            <span>Blood Pressure</span>
                            <span>0.5555</span>
                          </div>
                          <div className="rest-inner">
                            <span>Sleep hrs</span>
                            <span>0.5555</span>
                          </div>
                          <div className="rest-inner">
                            <span>Exercise</span>
                            <span>0.5555</span>
                          </div>
                          <div className="rest-inner">
                            <span>BF% </span>
                            <span>0.5555</span>
                          </div>
                          <div className="rest-inner">
                            <span>Blood Pressure </span>
                            <span>0.5555</span>
                          </div>
                          <div className="rest-inner">
                            <span>Stress </span>
                            <span>0.5555</span>
                          </div>
                          <div className="rest-inner">
                            <span>Steps </span>
                            <span>0.5555</span>
                          </div>

                        </div>
                      </div>
                    </div>

                  </div>
                  <div className="col-lg-6">
                    <div className="left-detail mb-4">
                      <div className="left-inner-details">
                        <h2>Biomarkers</h2>
                        <p>
                          Lorem ipsum dolor sit amet, consectetur adipiscing
                          elit, sed do eiusmod tempor incididunt ut labore et
                          dolore magna aliqua
                        </p>
                        <div className="vite-score">
                          <div className="first-inner">
                            <span>Markers</span>
                            <span>Weightage</span>
                          </div>
                          <div className="rest-inner">
                            <span>Total Cholesterol</span>
                            <span>0.5555</span>
                          </div>
                          <div className="rest-inner">
                            <span>HDL</span>
                            <span>0.5555</span>
                          </div>
                          <div className="rest-inner">
                            <span>LDL</span>
                            <span>0.5555</span>
                          </div>
                          <div className="rest-inner">
                            <span>Triglycerides</span>
                            <span>0.5555</span>
                          </div>
                          <div className="rest-inner">
                            <span>Apolopprotein B (ApoB)</span>
                            <span>0.5555</span>
                          </div>
                          <div className="rest-inner">
                            <span>Sodium</span>
                            <span>0.5555</span>
                          </div>
                          <div className="rest-inner">
                            <span>Potassium</span>
                            <span>0.5555</span>
                          </div>
                          <div className="rest-inner">
                            <span>Albumin</span>
                            <span>0.5555</span>
                          </div>
                          <div className="rest-inner">
                            <span>Creatinine</span>
                            <span>0.5555</span>
                          </div>
                          <div className="rest-inner">
                            <span>Fasting Glucose</span>
                            <span>0.5555</span>
                          </div>
                          <div className="rest-inner">
                            <span>HbA1C</span>
                            <span>0.5555</span>
                          </div>
                        </div>
                      </div>
                    </div>

                  </div>
                </div>
              </div>
            </section>
          </div>
        </div>
      </div>
    </>
  );
}

export default CustomerHeartscore;
