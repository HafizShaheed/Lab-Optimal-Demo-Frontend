import React, { useEffect, useState } from "react";
import Modal from 'react-bootstrap/Modal';
import { CircularProgress } from "@mui/material";
import formatDate, { getCookie } from "../../assets/helpers/Helpers";

import { useLocation, useNavigate } from "react-router-dom";
import axios from "axios";
function PractitionerBiomarker() {
  const token = getCookie();
  const location = useLocation();
  const navigate = useNavigate();
  let UID = location.state?.id;

  const [show, setShow] = useState(false);

  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

  const [isLoader, setIsLoader] = useState(false);
  const [vitalsRecord, setVitalsRecord] = useState(false);
  const [biomarkersRecords, setBiomarkersRecord] = useState([]);
  const [statusRecords, setStatusRecords] = useState({});

  let sleepRecord = [
    { id: 1, option: "Less than 6 hrs" },
    { id: 2, option: "6 - 7 hrs" },
    { id: 3, option: "7 - 8.5 hrs" },
    { id: 4, option: "8.5 - 10 hrs" },
    { id: 5, option: "More than 10 hrs" },
  ];

  let stepsRecord = [
    { id: 1, option: "4- Sedentary - working at a desk, not walking much" },
    { id: 2, option: "Lightly active - 1.5-3k steps per day" },
    { id: 3, option: "Moderately active - 3-10k steps per day" },
    { id: 4, option: "Strenuous work - More than 10k steps per day" },
  ]

  const checkSleep = id => {
    let data = sleepRecord.find(v => v.id === Number(id || 0));
    if (data) {
      return data.option;
    }
    else {
      return '-';
    }
  };

  const checkSteps = id => {
    let data = stepsRecord.find(v => v.id === Number(id || 0));
    if (data) {
      return data.option;
    }
    else {
      return '-';
    }
  }

  let config = {
    headers: {
      Authorization: `${token}`,
    },
  };

  const checkPercentages = (value) => {
    const sum = Object.values(statusRecords).reduce((acc, curr) => acc + curr, 0); // sum of all test count
    let per = value / sum * 100; // calculate percentage
    return per && per > 0 ? `${per}%` : '0%'; // return calculated percentages if exist
  }

  useEffect(() => {
    if (UID) {
      (async () => {
        if (UID) {
          setIsLoader(true);
          try {
            const fetchVitals = axios.get(`${process.env.REACT_APP_BASE_URL}/customer/fetch-vitals/${UID}`, config);
            const fetchBiomarkers = axios.get(`${process.env.REACT_APP_BASE_URL}/customer/fetch-biomarkers/${UID}`, config);
            const fetchStatuses = axios.get(`${process.env.REACT_APP_BASE_URL}/customer/fetch-status-id/${UID}`, config);

            const [fetchVitalsResponse, fetchBiomarkerResponse, fetchStatusResponse] = await Promise.all([fetchVitals, fetchBiomarkers, fetchStatuses]);
            console.log('fahad', fetchVitalsResponse.data?.data)
            setVitalsRecord(fetchVitalsResponse.data?.data);
            setBiomarkersRecord(fetchBiomarkerResponse.data?.testedBiomarkers)
            setStatusRecords(fetchStatusResponse.data?.statuses?.statusCounts);
          } catch (err) {
            console.error("ERROR", err);
          }
          setIsLoader(false);
        }
      })();
    }
    else {
      navigate(-1);
    }
  }, []);

  return (
    <div>
      <h1
        className="mean-admin-title"
        style={{ fontWeight: "600" }}
      >
        Biomarker
      </h1>

      {isLoader ?
        <div className="text-center"><CircularProgress style={{ color: '#4f6367' }} /></div>
        : null}
      {!statusRecords?.abnormal && !statusRecords?.atRisk && !statusRecords?.desirable
        ?
        <div className="bio-result-colors" style={{ gridTemplateColumns: '33.33% 33.33% 33.33%' }}>
          <div>
            <div class="w-100" >
              <p class="m-0">0</p>
              <span style={{ background: "red", width: "100%", height: "4px", display: "block" }}></span>
              <p class="m-0">Abnormal</p>
            </div>
          </div>

          <div>
            <div class="w-100">
              <p class="m-0">0</p>
              <span style={{ background: "#FFAA00", width: "100%", height: "4px", display: "block" }}></span>
              <p class="m-0">Need improvement:</p>
            </div>
          </div>
          <div>
            <div class="w-100">
              <p class="m-0">0</p>
              <span style={{ background: "#31FF00", width: "100%", height: "4px", display: "block" }}></span>
              <p class="m-0">Optimal</p>
            </div>
          </div>
        </div>
        :
        <div className="bio-result-colors" style={{ gridTemplateColumns: `${checkPercentages(statusRecords?.abnormal)} ${checkPercentages(statusRecords?.atRisk)} ${checkPercentages(statusRecords?.desirable)}` }}>
          <div className={statusRecords?.abnormal && statusRecords?.abnormal > 0 ? 'd-block' : 'd-none'}>
            <div class="w-100" >
              <p class="m-0">{statusRecords?.abnormal || 0}</p>
              <span style={{ background: "red", width: "100%", height: "4px", display: "block" }}></span>
              <p class="m-0">Abnormal</p>
            </div>
          </div>

          <div className={statusRecords?.atRisk && statusRecords?.atRisk > 0 ? 'd-block' : 'd-none'}>
            <div class="w-100">
              <p class="m-0">{statusRecords?.atRisk || 0}</p>
              <span style={{ background: "#FFAA00", width: "100%", height: "4px", display: "block" }}></span>
              <p class="m-0">Need improvement:</p>
            </div>
          </div>
          <div className={statusRecords?.desirable && statusRecords?.desirable > 0 ? 'd-block' : 'd-none'}>
            <div class="w-100">
              <p class="m-0">{statusRecords?.desirable || 0}</p>
              <span style={{ background: "#31FF00", width: "100%", height: "4px", display: "block" }}></span>
              <p class="m-0">Optimal</p>
            </div>
          </div>
        </div>
      }



      <div className="vitals-data mt-5">
        <div className="vitals-data mt-5">
          <h2>Vitals</h2>
          {/* vitals */}
          <div className="vital-inner mt-2">
            <ul className="mb-3">
              <li>
                <span>
                  <div className={`bar-graph ${"desirable" === "desirable" ? 'desirableGreen' :
                    "abnormal" === "abnormal" ? 'abnormalRed' :
                      'atRiskYellow'}`}>
                    <div className="bar-handle">
                      <p style={"desirable" === "desirable" ? { background: '#20c200', top: '7%' } :
                        "abnormal" === "abnormal" ? { background: 'red', top: '55%' } :
                          { background: '#feb117', top: '35%' }
                      }></p>
                    </div>
                    <span></span>
                    <span></span>
                    <span></span>
                    <span></span>
                    <span></span>
                    <span></span>
                    <span></span>
                    <span></span>
                    <span></span>
                    <span></span>
                    <span></span>
                    <span></span>
                    <span></span>
                    <span></span>
                  </div>
                  <span>Resting Heart Rate</span>
                </span>
              </li>
              <li>
                <span>{`${vitalsRecord?.restingHeartRate ? vitalsRecord.restingHeartRate + 'RHR' : '-'}`}</span>
              </li>
              <li>
                <span>{vitalsRecord?.updatedAt ? formatDate(vitalsRecord?.updatedAt) : ''}</span>
              </li>
            </ul>
            <ul className="mb-3">
              <li>
                <span>
                  <div className={`bar-graph ${"desirable" === "desirable" ? 'desirableGreen' :
                    "abnormal" === "abnormal" ? 'abnormalRed' :
                      'atRiskYellow'}`}>
                    <div className="bar-handle">
                      <p style={"desirable" === "desirable" ? { background: '#20c200', top: '7%' } :
                        "abnormal" === "abnormal" ? { background: 'red', top: '55%' } :
                          { background: '#feb117', top: '35%' }
                      }></p>
                    </div>
                    <span></span>
                    <span></span>
                    <span></span>
                    <span></span>
                    <span></span>
                    <span></span>
                    <span></span>
                    <span></span>
                    <span></span>
                    <span></span>
                    <span></span>
                    <span></span>
                    <span></span>
                    <span></span>
                  </div>
                  <span>Sleep</span>
                </span>
              </li>
              <li>
                <span>{checkSleep(vitalsRecord?.hoursOfSleep)}</span>
              </li>
              <li>
                <span>{vitalsRecord?.updatedAt ? formatDate(vitalsRecord?.updatedAt) : ''}</span>
              </li>
            </ul>
            <ul className="mb-3">
              <li>
                <span>
                  <div className={`bar-graph ${"desirable" === "desirable" ? 'desirableGreen' :
                    "abnormal" === "abnormal" ? 'abnormalRed' :
                      'atRiskYellow'}`}>
                    <div className="bar-handle">
                      <p style={"desirable" === "desirable" ? { background: '#20c200', top: '7%' } :
                        "abnormal" === "abnormal" ? { background: 'red', top: '55%' } :
                          { background: '#feb117', top: '35%' }
                      }></p>
                    </div>
                    <span></span>
                    <span></span>
                    <span></span>
                    <span></span>
                    <span></span>
                    <span></span>
                    <span></span>
                    <span></span>
                    <span></span>
                    <span></span>
                    <span></span>
                    <span></span>
                    <span></span>
                    <span></span>
                  </div>
                  <span>Steps</span>
                </span>
              </li>
              <li>
                <span>{checkSteps(vitalsRecord?.stepsPerDay)}</span>
              </li>
              <li>
                <span>{vitalsRecord?.updatedAt ? formatDate(vitalsRecord?.updatedAt) : ''}</span>
              </li>
            </ul>
            <ul className="mb-3">
              <li>
                <span>
                  <div className={`bar-graph ${"desirable" === "desirable" ? 'desirableGreen' :
                    "abnormal" === "abnormal" ? 'abnormalRed' :
                      'atRiskYellow'}`}>
                    <div className="bar-handle">
                      <p style={"desirable" === "desirable" ? { background: '#20c200', top: '7%' } :
                        "abnormal" === "abnormal" ? { background: 'red', top: '55%' } :
                          { background: '#feb117', top: '35%' }
                      }></p>
                    </div>
                    <span></span>
                    <span></span>
                    <span></span>
                    <span></span>
                    <span></span>
                    <span></span>
                    <span></span>
                    <span></span>
                    <span></span>
                    <span></span>
                    <span></span>
                    <span></span>
                    <span></span>
                    <span></span>
                  </div>
                  <span>Blood Pressure</span>
                </span>
              </li>
              <li>
                <span>{`${vitalsRecord?.lastBP ? vitalsRecord.lastBP + 'BPM' : '-'}`}</span>
              </li>
              <li>
                <span>{vitalsRecord?.updatedAt ? formatDate(vitalsRecord?.updatedAt) : ''}</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
      <div className="vitals-data mt-5">
        <h2>Biochemistry tests (blood)</h2>
        {/* biomarker */}
        <div className="vital-inner mt-2">
          {biomarkersRecords && biomarkersRecords.length > 0
            ?
            biomarkersRecords.map((item, index) => (
              <ul key={index} className="mb-3">
                <li>
                  <span>
                    <div className={`bar-graph ${item?.status === "desirable" ? 'desirableGreen' :
                      item?.status === "abnormal" ? 'abnormalRed' :
                        'atRiskYellow'}`}>
                      <div className="bar-handle">
                        <p style={item?.status === "desirable" ? { background: '#20c200', top: '7%' } :
                          item?.status === "abnormal" ? { background: 'red', top: '55%' } :
                            { background: '#feb117', top: '35%' }
                        }></p>
                      </div>
                      <span></span>
                      <span></span>
                      <span></span>
                      <span></span>
                      <span></span>
                      <span></span>
                      <span></span>
                      <span></span>
                      <span></span>
                      <span></span>
                      <span></span>
                      <span></span>
                      <span></span>
                      <span></span>
                    </div>
                    {item?.name || ''}
                  </span>
                </li>
                <li>
                  <span>{`${item?.result} ${item?.unit}`}</span>
                </li>
                <li>
                  <span>{item?.createdAt ? formatDate(item?.createdAt) : ''}</span>
                  <div style={{
                    background:
                      item?.status === "desirable" ? '#20c200' :
                        item?.status === "abnormal" ? 'red' :
                          '#feb117'
                  }} className="colordot"></div>
                </li>
              </ul>
            ))
            :
            <p>No Biomarker tests</p>
          }
          {/* fahad */}
        </div>
      </div>


      <div className="Modal-Main">
        <Modal aria-labelledby="contained-modal-title-vcenter" centered className="cust-modal-main" show={show} onHide={handleClose}    >
          <div className="close-icon">
            <i className="fa-solid fa-xmark closehandlebtndelet" onClick={handleClose}></i>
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
  );
}

export default PractitionerBiomarker;
