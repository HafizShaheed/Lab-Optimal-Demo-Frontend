import React, { useEffect, useState } from "react";
import healthscore from "../../src/assets/images/healthscore.png";
import Header from "../Components/Header/Header";
import Sidebarcustomer from "./Components/Sidebarcustomer";
import { Link, useNavigate } from "react-router-dom";

import axios from "axios";
import { useSelector } from "react-redux";
import formatDate, { TruncatedText, getCookie } from "../assets/helpers/Helpers";
import { CircularProgress } from "@mui/material";
import ErrorPopup from "../Components/Popups/ErrorPopup";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";
import adminproductimg from "../assets/images/adminproductimg.png";
// Make sure to import CanvasJSReact

function CustomerOverview() {
  const navigate = useNavigate();
  const token = getCookie();
  const { currentUser } = useSelector(store => store.currentUser);
  let UID = currentUser?.id;

  // modal state
  const [isModalShow, setIsModalShow] = useState(false);
  const [modalText, setModalText] = useState('');

  // integration

  const [vitalArr, setVitalArr] = useState([
    {
      title: 'Resting Heart Rate',
      value: '',
      id: 'v1',
      updatedAt: ''
    },
    {
      title: 'Sleep',
      value: '',
      id: 'v2',
      updatedAt: ''
    },
    {
      title: 'Steps',
      value: '',
      id: 'v3',
      updatedAt: ''
    },
    {
      title: 'Blood Pressure',
      value: '',
      id: 'v4',
      updatedAt: ''
    },
  ]);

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

  const [vitalsRecord, setVitalsRecord] = useState(false);
  const [biomarkersRecords, setBiomarkersRecord] = useState([]);

  const [statusRecords, setStatusRecords] = useState({});
  const [favouritesRecord, setFavouritesRecord] = useState([]);
  const [vitalFav, setVitalFav] = useState([]);
  const [vitalFavDisplay, setVitalFavDisplay] = useState([]);
  const [displayFav, setDisplayFav] = useState([]);
  const [heartData, setHeartData] = useState({});
  const [healthData, setHealthData] = useState({});

  const [isLoader, setIsLoader] = useState(false);
  const [custRecommendation, setCustRecommendation] = useState([]);
  const [boool, setBoool] = useState(false);

  const checkPercentages = (value) => {
    const sum = Object.values(statusRecords).reduce((acc, curr) => acc + curr, 0); // sum of all test count
    let per = value / sum * 100; // calculate percentage
    return per && per > 0 ? `${per}%` : '0%'; // return calculated percentages if exist
  };

  const handleFavourite = async (id, action) => {
    if (id) {
      setIsLoader(true);
      try {
        const response = await axios.post(`${process.env.REACT_APP_BASE_URL}/customer/add-to-favorites/${action}`, {
          customerId: UID,
          biomarkerId: id,
        },
          config);
        setIsModalShow(true);
        if (response.data?.message === 'Favorite added') {
          setFavouritesRecord([...favouritesRecord, id]);
        } else if (response.data?.message === 'Vital added to favorites') {
          setVitalFav([...vitalFav, id]);
        } else if (response.data?.message === 'Vital Favorite removed') {
          setVitalFav(vitalFav.filter(item => item !== id));
        }
        else if (response.data?.message === 'Favorite removed') {
          setFavouritesRecord(favouritesRecord.filter(item => item !== id));
        }
        else { }
        setModalText(response.data?.message);
      }
      catch (err) {
        console.error("ERROR", err);
      }
      setIsLoader(false);
    }
    else {
      console.error("ERROR ID not found")
    }
  };

  const checkIsFav = (id) => {
    let data = favouritesRecord.includes(id) || vitalFav.includes(id);
    if (!data) {
      return 'fa-regular fa-star';
    }
    else {
      return 'fa-solid fa-star';
    }
  };

  const checkForToolTip = (id) => {
    let data = favouritesRecord.includes(id) || vitalFav.includes(id);
    if (!data) {
      return 'Add To Favourite';
    }
    else {
      return 'Remove To Favourite';
    }
  };

  const weekdaysChar = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'];

  const currentDay = weekdaysChar[new Date().getDay()];

  const handleCheck = async (id) => {
    setIsLoader(true);
    try {
      let obj = {
        customerId: UID,
        recommendationId: id,
        currentDay
      };
      let checkInRes = await axios.post(
        `${process.env.REACT_APP_BASE_URL}/recommendation/add-check-in`,
        obj,
        config,
      );
      if (checkInRes?.status) {
        setBoool(!boool);
      }
    }
    catch (err) {
      setIsModalShow(true);
      setModalText(err?.response?.data?.error);
    }
    setIsLoader(false);
  };

  useEffect(() => {
    (async () => {
      if (UID) {
        setIsLoader(true);
        try {
          const customerRes = await axios.get(
            `${process.env.REACT_APP_BASE_URL}/recommendation/get-customer-recommendations/${UID}`,
            config,
          );
          setCustRecommendation(customerRes?.data?.recommendations);
        }
        catch (err) {
          console.error("ERROR", err);
        }
        setIsLoader(false);
      }
    })();
  }, [boool, UID]);

  useEffect(() => {
    let myArr = biomarkersRecords.filter(v => favouritesRecord.includes(v.id));
    setDisplayFav(myArr);
  }, [biomarkersRecords, favouritesRecord]);

  useEffect(() => {
    let myArr = vitalArr.filter(v => vitalFav.includes(v.id));
    setVitalFavDisplay(myArr);
  }, [vitalArr, vitalFav]);

  useEffect(() => {
    if (vitalsRecord) {
      setVitalArr(prev => [
        { ...prev[0], updatedAt: vitalsRecord.updatedAt, value: vitalsRecord.restingHeartRate ? vitalsRecord.restingHeartRate + ' RHR' : '-' },
        { ...prev[1], updatedAt: vitalsRecord.updatedAt, value: checkSleep(vitalsRecord.hoursOfSleep) },
        { ...prev[2], updatedAt: vitalsRecord.updatedAt, value: checkSteps(vitalsRecord.stepsPerDay) },
        { ...prev[3], updatedAt: vitalsRecord.updatedAt, value: vitalsRecord.lastBP ? vitalsRecord.lastBP + ' BPM' : '-' }
      ]);
    }
  }, [vitalsRecord]);

  useEffect(() => {
    (async () => {
      if (UID) {
        setIsLoader(true);
        try {
          const fetchVitals = axios.get(`${process.env.REACT_APP_BASE_URL}/customer/fetch-vitals/${UID}`, config);
          const fetchBiomarkers = axios.get(`${process.env.REACT_APP_BASE_URL}/customer/fetch-biomarkers/${UID}`, config);
          const fetchStatuses = axios.get(`${process.env.REACT_APP_BASE_URL}/customer/fetch-status-id/${UID}`, config);
          const fetchFav = axios.get(`${process.env.REACT_APP_BASE_URL}/customer/fetch-favourites/${UID}`, config);
          const heartScore = axios.get(`${process.env.REACT_APP_BASE_URL}/customer/calculate-heart-score/${UID}`, config);
          const healthScore = axios.get(`${process.env.REACT_APP_BASE_URL}/customer/calculate-health-score/${UID}`, config);

          const [fetchVitalsResponse, fetchBiomarkerResponse, fetchStatusResponse, fetchFavRes, heartScoreRes, healthScoreRes] = await Promise.all([fetchVitals, fetchBiomarkers, fetchStatuses, fetchFav, heartScore, healthScore]);

          setVitalsRecord(fetchVitalsResponse.data?.data);
          setStatusRecords(fetchStatusResponse.data?.statuses?.statusCounts);
          setBiomarkersRecord(fetchBiomarkerResponse.data?.testedBiomarkers);
          setFavouritesRecord(fetchFavRes.data?.data);
          setVitalFav(fetchFavRes.data?.dataVitals);
          setHeartData(heartScoreRes.data);
          setHealthData(healthScoreRes.data);
        } catch (err) {
          console.error("ERROR", err);
        }
        setIsLoader(false);
      }
    })();
  }, [UID]);

  var settings1 = {
    dots: true,
    infinite: false,
    autoplay: false,
    autoplaySpeed: 2500,
    Speed: 2500,
    slidesToShow: 3,
    slidesToScroll: 1,
    initialSlide: 0,

    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 1,
          infinite: true,
          dots: true,
        },
      },
      {
        breakpoint: 600,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1,
          initialSlide: 2,
        },
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        },
      },
    ],
  };

  return (
    <>
      <div className="dashboards customer-dashboard">
        <Header />
        {isModalShow &&
          <ErrorPopup handleShow={setIsModalShow} text={modalText} setText={setModalText} status={true} />
        }
        <div className="container-1600">
          <div className="left-right-bar">
            <Sidebarcustomer />
            <section className="admin-side-side equal-height-cust-3">
              <div>
                <h1 className="mean-admin-title" style={{ fontWeight: "600" }}>
                  Biomarker
                </h1>

                {isLoader ?
                  <div className="text-center"><CircularProgress style={{ color: '#4f6367' }} /></div>
                  : null}

                <div className="row">
                  <div className="col-lg-4">
                    <div className="borderbg">
                      <div className={`circleprobarbiomarkers ${healthData?.key ? '' : 'overlaybg'}`}>
                        <div className="meter">
                          <div className="meter-hov">
                            <p>
                              Please provide more data to generate your health
                              score.
                            </p>
                          </div>
                          <img src={healthscore} />
                          <div
                            className="polygon-shap-score"
                            style={{
                              transform:
                                `translate(12px, -109px) rotate(${healthData?.healthScore * 3 + 300}deg)`,
                            }}
                          ></div>
                          <h4>
                            Health Score <br /> <span>
                              {healthData?.healthScore ? parseInt(healthData?.healthScore) : 0}</span>
                          </h4>
                          {/* <p className="per-results">
                            {healthData?.healthScore <= 45 ?
                              'Bad'
                              : healthData?.healthScore <= 70 ?
                                'Normal'
                                : 'Excellent'
                            }
                          </p> */}

                        </div>
                        <div className="d-flex justify-content-center  seemore-heart">
                          <Link
                            className=" text-white"
                            to="/CustomerHealhtscore"

                          >
                            See More
                          </Link>
                        </div>
                      </div>
                    </div>

                  </div>

                  <div className="col-lg-4">
                    <div className="borderbg p-3 d-flex justify-content-between flex-column mob-abnormal">
                      <div className="biomarkerbar mob-biomarkerbar pb-3">
                        <p className="d-flex justify-content-between m-0 mob-needimprov">
                          Abnormal : <span>{statusRecords?.abnormal}</span>
                        </p>
                        <span
                          className="probar"
                          style={{ width: checkPercentages(statusRecords?.abnormal) }}
                        ></span>
                      </div>
                      <div className="biomarkerbar mob-biomarkerbar pb-3">
                        <p className="d-flex justify-content-between m-0 mob-needimprov">
                          Need improvement: <span>{statusRecords?.atRisk}</span>
                        </p>
                        <span
                          className="probar"
                          style={{ width: checkPercentages(statusRecords?.atRisk), backgroundColor: "#FFAA00" }}
                        ></span>
                      </div>
                      <div className="biomarkerbar mob-biomarkerbar pb-3">
                        <p className="d-flex justify-content-between m-0 mob-needimprov">
                          Optimal: <span>{statusRecords?.desirable}</span>
                        </p>
                        <span
                          className="probar"
                          style={{ width: checkPercentages(statusRecords?.desirable), backgroundColor: "#31FF00" }}
                        ></span>
                      </div>
                    </div>
                  </div>
                  <div className="col-lg-4 heartscore">
                    <div className={` borderbg p-3 d-flex justify-content-between flex-column mob-heart-score ${heartData?.key ? '' : 'overlaybg'}`}>
                      <div >
                        <h2>Heart Score</h2>

                        <div >
                          <p className="heartrating">{heartData?.heartScore ? parseInt(heartData?.heartScore) : 0}</p>
                          <span style={{ backgroundSize: `${heartData?.heartScore + 9}%` }}>
                            <i className="fa fa-heart"></i>
                          </span>
                        </div>
                        <div className="d-flex justify-content-center mt-3 seemore-heart">
                          <Link
                            className=""
                            to="/CustomerHeartscore"
                          >
                            See More
                          </Link>
                        </div>
                      </div >
                    </div>

                  </div>
                </div>

                <div className="cust-overview-slider">
                  <div className="vitals-data vital-data-cust mt-5">
                    <h2>Recommendations</h2>
                    <div>
                      <Link to="/CustomerRecommendation">
                        <a
                          class="biomarkeraddbtn blue text-white mt-4 mb-2"
                        >
                          Update
                        </a>
                      </Link>
                    </div>
                  </div>
                  {custRecommendation && custRecommendation?.length > 0 ?
                    <Slider {...settings1}>
                      {custRecommendation.map((item, index) => (
                        <div key={index}>
                          <div className="recom-bio-slider">
                            {/* <Link to="/CustomerRecommendationDetail" state={{ recommendationObj: item?.recommendations }}> */}
                            {item?.recommendations?.imgPath ?
                              <img
                                src={`${process.env.REACT_APP_BASE_URL}/recommendation-images/${item?.recommendations?.imgPath}`}
                                className="w-100"
                              />
                              :
                              <img
                                src={adminproductimg}
                                className="w-100"
                              />
                            }
                            {/* </Link> */}
                            <div className="recom-bio">
                              <h3>
                                <Link style={{ color: '#4f6367' }} to="/CustomerRecommendationDetail"
                                  state={{ recommendationObj: item?.recommendations }}>{item?.recommendations?.title}</Link>
                              </h3>
                              <ul>
                                <li title={item?.recommendations?.implementation} style={{ cursor: 'context-menu' }}>{<TruncatedText
                                  text={item?.recommendations?.implementation}
                                  maxLength={40}
                                />}</li>
                                {/* <li>4.5 Rating</li> */}
                              </ul>
                              {/* <h4>Recommended to Improve:</h4>
                              <ul style={{ flexWrap: 'wrap' }}>
                                {item?.recommendations?.recommendationBiomarkers?.slice(0, 4)?.map((item, index) => (
                                  <li key={index} className="dot" style={{ gap: 2 }}>
                                    <span style={{ backgroundColor: item?.status }} className="small-circle-bg-color"></span>{item?.biomarker?.name}
                                  </li>
                                ))}
                                <li>
                                  {item?.recommendations?.recommendationBiomarkers?.length > 4 && <span className="andmoreitem"> and {item?.recommendations?.recommendationBiomarkers?.length - 4} more</span>}

                                </li>

                              </ul> */}
                              <div class="form flex-center weekly-table  weekly-table-2 weekly-4 mt-2">
                                {item?.weekdays?.map((dayObj, index) => (
                                  <div key={index} class="form-row flex-center">
                                    {Object.entries(dayObj).map(([dayName, isChecked]) => ( // Accessing key-value pairs of the day object
                                      <React.Fragment key={dayName}>
                                        <input
                                          type="checkbox"
                                          name="day"
                                          id={`${dayName}${item?.recommendationId}`}
                                          className="form-input"
                                          disabled={true}
                                          checked={isChecked}
                                        />
                                        <label
                                          htmlFor={`${dayName}${item?.recommendationId}`}
                                          className="form-label form-label-second text-capitalize weekly-4-time form-label-third"
                                        >
                                          {dayName.substring(0, 3)} {/* Displaying abbreviated day name */}
                                        </label>
                                      </React.Fragment>
                                    ))}
                                  </div>
                                ))}
                              </div>
                              <button
                                onClick={() => handleCheck(item?.recommendationId)}
                                class={`biomarkeraddbtn blue text-white mt-2 mb-2 ${item?.weekdays.find(day => day[currentDay]) ? 'cursor-not-allowed opacity---low' : ''}`}
                                style={{}}
                                disabled={item?.weekdays.find(day => day[currentDay]) ? true : false}
                              >
                                Check-in
                              </button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </Slider>
                    :
                    <p>No Recommendation</p>
                  }
                </div>

                <div className="vitals-data  mt-5">
                  <h2>Favorites</h2>
                  <div className="vital-inner mob-vital-inner-2">
                    {displayFav && displayFav.length > 0
                      &&
                      displayFav.map((item, index) => (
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
                              <span role="button" onClick={() => navigate('/Customervitalsreport', { state: { bioId: item?.id, data: item } })}>{item?.name || ''}</span>
                            </span>
                          </li>
                          <li>
                            <span>{`${item?.resultValue || ''} ${item?.unit || ''}`}</span>
                          </li>
                          <li>
                            <span>{item?.createdAt ? formatDate(item?.createdAt) : ''}</span>
                            <div
                              className="colordot"
                              style={{
                                background:
                                  item?.status === "desirable" ? '#20c200' :
                                    item?.status === "abnormal" ? 'red' :
                                      '#feb117'
                              }}
                            ></div>
                            <i role="button" onClick={() => handleFavourite(item?.id, 'add')} className="fa-solid fa-star">
                              <div className="tooltipvital">Remove To Favourite</div>
                            </i>
                          </li>
                        </ul>
                      ))
                    }
                    {vitalFavDisplay && vitalFavDisplay.length > 0
                      &&
                      vitalFavDisplay.map((item, index) => (
                        <ul key={index} className="mb-3">
                          <li>
                            <span>
                              <div className={`bar-graph desirableGreen`}>
                                <div className="bar-handle">
                                  <p style={{ background: '#20c200', top: '7%' }}></p>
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
                              <span>{item?.title}</span>
                            </span>
                          </li>
                          <li>
                            <span>{item?.value}</span>
                          </li>
                          <li>
                            <span>{item?.updatedAt ? formatDate(item?.updatedAt) : ''}</span>
                            <div className="tool-hover">
                              <i role="button" onClick={() => handleFavourite(item?.id, 'vital')} className={checkIsFav(item?.id)}>
                                <div className="tooltipvital">{checkForToolTip(item?.id)}</div>
                              </i>
                            </div>
                          </li>
                        </ul>
                      ))
                    }
                  </div>
                </div>

                <div className="vitals-data mob-vitals-data-2 mt-5">
                  <h2>Vitals </h2>
                  <div className="vital-inner mt-2">
                    {/* fahad */}
                    {vitalArr.map((item, index) => (
                      <ul key={index} className="mb-3">
                        <li>
                          <span>
                            <div className={`bar-graph desirableGreen`}>
                              <div className="bar-handle">
                                <p style={{ background: '#20c200', top: '7%' }}></p>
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
                            <span>{item?.title}</span>
                          </span>
                        </li>
                        <li>
                          <span>{item?.value}</span>
                        </li>
                        <li>
                          <span>{item?.updatedAt ? formatDate(item?.updatedAt) : ''}</span>
                          <div className="tool-hover">
                            <i role="button" onClick={() => handleFavourite(item?.id, 'vital')} className={checkIsFav(item?.id)}>
                              <div className="tooltipvital">{checkForToolTip(item?.id)}</div>
                            </i>
                          </div>
                        </li>
                      </ul>
                    ))}
                  </div>
                </div>

                <div className="vitals-data mt-5 mb-4">
                  <h2>Biochemistry tests (blood) </h2>
                  <div className="vital-inner mob-vital-inner-3 mt-2">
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
                              <span role="button" onClick={() => navigate('/Customervitalsreport', { state: { bioId: item?.id, data: item } })}>{item?.name || ''}</span>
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


                            <div className="tool-hover">

                              <i role="button" onClick={() => handleFavourite(item?.id, 'add')} className={checkIsFav(item?.id)}>
                                <div className="tooltipvital">{checkForToolTip(item?.id)}</div>
                              </i>
                            </div>
                          </li>
                        </ul>
                      ))
                      :
                      <p className="text-center mb-0">No Biomarker tests</p>
                    }
                    {/* fahad */}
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

export default CustomerOverview;
