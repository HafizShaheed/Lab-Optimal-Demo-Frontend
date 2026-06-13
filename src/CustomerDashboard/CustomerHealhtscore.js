import React, { useEffect, useState } from "react";
import Header from "../Components/Header/Header";
import Sidebarcustomer from "./Components/Sidebarcustomer";
import { Link, useNavigate } from "react-router-dom";
import HealthAndHeartGrapgh from "./Components/HealthAndHeartGrapgh";
import { useSelector } from "react-redux";
import { getCookie } from "../assets/helpers/Helpers";
import { CircularProgress } from "@mui/material";
import axios from "axios";
function CustomerHealhtscore() {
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
  const [healthScoreState, setHealthScoreState] = useState(false);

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
            const response = await axios.get(`${process.env.REACT_APP_BASE_URL}/customer/calculate-health-score/${gender}/${dateFormate}`, config);
            setHealthScoreState(response.data);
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
            <section className="admin-side-side equal-height-cust-2">
              {isLoader &&
                <div className="text-center">
                  <CircularProgress style={{ color: '#4f6367' }} />
                </div>
              }
              <div className="ml-4 ">

                <div className="row mt-2 " style={{ position: "relative" }}>
                  <Link to={-1}><i className="fa-solid fa-chevron-left back-btn-icon"> </i> </Link>

                  <div className="back-btn-cont">
                  </div>
                  <div className="col-lg-6 ">
                    <h1
                      className="mean-admin-title"
                      style={{ fontWeight: "600" }}
                    >
                      Health Score: <span className="healthscore-score">93</span>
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
                    {healthScoreState &&
                      <HealthAndHeartGrapgh data={healthScoreState} />
                    }
                    <div className="d-flex justify-content-center mt-3 opacity-0">
                      <a className="biomarkeraddbtn blue text-white">
                        See More
                      </a>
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
                            <span>1.7</span>
                          </div>
                          <div className="rest-inner">
                            <span>Blood Pressure</span>
                            <span>1.7</span>
                          </div>
                          <div className="rest-inner">
                            <span>Sleep hrs</span>
                            <span>1.7</span>
                          </div>
                          <div className="rest-inner">
                            <span>Exercise</span>
                            <span>1.7</span>
                          </div>
                          <div className="rest-inner">
                            <span>BF% </span>
                            <span>1.7</span>
                          </div>
                          <div className="rest-inner">
                            <span>Blood Pressure </span>
                            <span>1.7</span>
                          </div>
                          <div className="rest-inner">
                            <span>Stress </span>
                            <span>1.7</span>
                          </div>
                          <div className="rest-inner">
                            <span>Steps </span>
                            <span>1.7</span>
                          </div>

                        </div>
                      </div>
                    </div>

                    <div className="left-detail mb-4">
                      <div className="left-inner-details">
                        <h2>Sleep</h2>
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
                            <span>Magnesium</span>
                            <span>1.7</span>
                          </div>
                          <div className="rest-inner">
                            <span>RBC Magnesium</span>
                            <span>1.7</span>
                          </div>
                          <div className="rest-inner">
                            <span>Vitamin D</span>
                            <span>1.7</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="left-detail mb-4">
                      <div className="left-inner-details">
                        <h2>Inflammation </h2>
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
                            <span>hsCRP</span>
                            <span>1.7</span>
                          </div>
                          <div className="rest-inner">
                            <span>White blood cell count (WBC)</span>
                            <span>1.7</span>
                          </div>
                          <div className="rest-inner">
                            <span>Neutrophils</span>
                            <span>1.7</span>
                          </div>
                          <div className="rest-inner">
                            <span>Basophils</span>
                            <span>1.7</span>
                          </div>
                          <div className="rest-inner">
                            <span>Eosinphils</span>
                            <span>1.7</span>
                          </div>
                          <div className="rest-inner">
                            <span>Lymphocytes</span>
                            <span>1.7</span>
                          </div>

                          <div className="rest-inner">
                            <span>Monocytes</span>
                            <span>1.7</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="left-detail mb-4">
                      <div className="left-inner-details">
                        <h2>Endurance</h2>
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
                            <span>Ferritin</span>
                            <span>1.7</span>
                          </div>
                          <div className="rest-inner">
                            <span>Hematocrit</span>
                            <span>1.7</span>
                          </div>
                          <div className="rest-inner">
                            <span>Hemoglobin</span>
                            <span>1.7</span>
                          </div>
                          <div className="rest-inner">
                            <span>Iron</span>
                            <span>1.7</span>
                          </div>
                          <div className="rest-inner">
                            <span>Total iron binding capacity (TIBC)</span>
                            <span>1.7</span>
                          </div>
                          <div className="rest-inner">
                            <span>Transferrin saturation</span>
                            <span>1.7</span>
                          </div>

                          <div className="rest-inner">
                            <span>Mean cell hemoglobin</span>
                            <span>1.7</span>
                          </div>

                          <div className="rest-inner">
                            <span>Mean cell hemoglobin concentration</span>
                            <span>1.7</span>
                          </div>

                          <div className="rest-inner">
                            <span>Mean corpuscular volume</span>
                            <span>1.7</span>
                          </div>

                          <div className="rest-inner">
                            <span>RBC count</span>
                            <span>1.7</span>
                          </div>

                          <div className="rest-inner">
                            <span> Red cell distribution width</span>
                            <span>1.7</span>
                          </div>
                          <div className="rest-inner">
                            <span>Mean platelet volume</span>
                            <span>1.7</span>
                          </div>
                          <div className="rest-inner">
                            <span>Platelets</span>
                            <span>1.7</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="col-lg-6">
                    <div className="left-detail mb-4">
                      <div className="left-inner-details">
                        <h2>Heart Health </h2>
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
                            <span>Apolipoprotein B (ApoB)</span>
                            <span>1.7</span>
                          </div>
                          <div className="rest-inner">
                            <span>HDL</span>
                            <span>1.7</span>
                          </div>
                          <div className="rest-inner">
                            <span>LDL</span>
                            <span>1.7</span>
                          </div>
                          <div className="rest-inner">
                            <span>Triglycerides</span>
                            <span>1.7</span>
                          </div>
                          <div className="rest-inner">
                            <span>Total Cholesterol</span>
                            <span>1.7</span>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="left-detail mb-4">
                      <div className="left-inner-details">
                        <h2>Hormone Balance </h2>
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
                            <span>Estradiol</span>
                            <span>1.7</span>
                          </div>
                          <div className="rest-inner">
                            <span>Progesterone</span>
                            <span>1.7</span>
                          </div>
                          <div className="rest-inner">
                            <span>TSH</span>
                            <span>1.7</span>
                          </div>
                          <div className="rest-inner">
                            <span>Calcium</span>
                            <span>1.7</span>
                          </div>
                          <div className="rest-inner">
                            <span>Cortisol</span>
                            <span>1.7</span>
                          </div>
                          <div className="rest-inner">
                            <span>DHEAS</span>
                            <span>1.7</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="left-detail mb-4">
                      <div className="left-inner-details">
                        <h2>Metabolism  </h2>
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
                            <span>Insulin</span>
                            <span>1.7</span>
                          </div>
                          <div className="rest-inner">
                            <span>Glucose</span>
                            <span>1.7</span>
                          </div>
                          <div className="rest-inner">
                            <span>Hemoglobin A1c (HbA1c)</span>
                            <span>1.7</span>
                          </div>
                          <div className="rest-inner">
                            <span>ALT</span>
                            <span>1.7</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="left-detail mb-4">
                      <div className="left-inner-details">
                        <h2>Recovery</h2>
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
                            <span>Albumin</span>
                            <span>1.7</span>
                          </div>
                          <div className="rest-inner">
                            <span>AST</span>
                            <span>1.7</span>
                          </div>
                          <div className="rest-inner">
                            <span>Creatine Kinase</span>
                            <span>1.7</span>
                          </div>
                          <div className="rest-inner">
                            <span>GGT</span>
                            <span>1.7</span>
                          </div>
                          <div className="rest-inner">
                            <span>Potassium</span>
                            <span>1.7</span>
                          </div>
                          <div className="rest-inner">
                            <span>Sodium</span>
                            <span>1.7</span>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="left-detail mb-4">
                      <div className="left-inner-details">
                        <h2>Fitness</h2>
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
                            <span>Testosterone</span>
                            <span>1.7</span>
                          </div>
                          <div className="rest-inner">
                            <span>Free testosterone</span>
                            <span>1.7</span>
                          </div>
                          <div className="rest-inner">
                            <span>Sex-hormone binding globulin</span>
                            <span>1.7</span>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="left-detail mb-4">
                      <div className="left-inner-details">
                        <h2>Cognition </h2>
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
                            <span>Vitamin B12 </span>
                            <span>1.7</span>
                          </div>
                          <div className="rest-inner">
                            <span>Folate</span>
                            <span>1.7</span>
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

export default CustomerHealhtscore;
