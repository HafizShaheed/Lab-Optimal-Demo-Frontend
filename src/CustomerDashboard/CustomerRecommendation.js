import React, { useState, useEffect, useRef } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import Header from "../Components/Header/Header";
import Sidebarcustomer from "./Components/Sidebarcustomer";
import healthscore from "../../src/assets/images/healthscore.png";
import recicon from "../assets/images/rec-icon.png";
import plusicon from "../assets/images/plus-sign-icon.svg";
import { useSelector, useDispatch } from "react-redux";
import formatDate, {
  getCookie,
  flattenObject,
  TruncatedText,
  sortRecommendedBiomarkers,
  faCircleXmark,
  utcTimeChange,
} from "../assets/helpers/Helpers";
import axios from "axios";
import { DtPicker } from "react-calendar-datetime-picker";
import "react-calendar-datetime-picker/dist/style.css";
import { DtCalendar } from "react-calendar-datetime-picker";

import DateTimePicker from "react-datetime-picker";
import "react-datetime-picker/dist/DateTimePicker.css";
import "react-calendar/dist/Calendar.css";
import "react-clock/dist/Clock.css";
import { CircularProgress } from "@mui/material";
import Deletepopup from "../Components/Popups/Deletepopup";
import ErrorPopup from "../Components/Popups/ErrorPopup";
import adminproductimg from "../assets/images/adminproductimg.png";
import { getTestedBiomarkers } from "../assets/Store/reducers/TestedBiomarkers";

function CustomerRecommendation() {
  const dispatch = useDispatch();
  const { currentUser } = useSelector((store) => store.currentUser);
  const { bioData, loader } = useSelector(store => store.testedBio);
  let cId = currentUser?.id;
  let token = getCookie();
  let config = {
    headers: {
      Authorization: `${token}`,
      "Content-Type": "application/json",
    },
  };
  const navigate = useNavigate();

  const [allRecommendations, setAllRecommendations] = useState([]);

  // integration
  const calendarRef = useRef(null);
  const [remainingSlots, setRemainingSlots] = useState(6);
  const [boool, setBoool] = useState(false);
  const [isLoader, setIsLoader] = useState(false); // for loader
  const [custRecommendation, setCustRecommendation] = useState([]); // recommendation for customer
  const [isModalShow, setIsModalShow] = useState(false); // for alert modal
  const [modalText, setModalText] = useState(""); // for alert modal text
  const [isDeleteModal, setIsDeleteModal] = useState(false); // for delete modal show
  const [deleteRecomId, setDeleteRecomId] = useState(false); // recommendation delete id
  const [openCalender, setOpenCalender] = useState(Array(custRecommendation.length).fill(false)); // for calender open
  const [selectedDate, setSelectedDate] = useState(false);

  // Date Picker show and Hide

  const handleOpenCalender = (index) => {
    setOpenCalender(prevState => {
      const newState = [...prevState];
      newState[index] = true;
      return newState;
    });
  };
  const handleCloseCalender = (index) => {
    setOpenCalender(prevState => {
      const newState = [...prevState];
      newState[index] = false;
      return newState;
    });
  };

  const remiderSet = async (index, rId) => {
    if (selectedDate) {
      try {
        const remainderRes = await axios.post(
          `${process.env.REACT_APP_BASE_URL}/recommendation/add-customer-recomendation/reminder`,
          {
            customerId: cId,
            recommendationId: rId,
            schedularTime: `${selectedDate?.year}-${selectedDate?.month}-${selectedDate?.day} ${selectedDate?.hour}:${selectedDate?.minute}:00`
          },
          config,
        );
        if (remainderRes?.status) {
          setBoool(!boool);
          setSelectedDate(false);
          handleCloseCalender(index);
          setIsModalShow(true);
          setModalText(remainderRes?.data?.message);
        }
      }
      catch (err) {
        setIsModalShow(true);
        setModalText(err?.response?.data?.error);
      }
    }
  };

  // Date Picker show and Hide

  const handleDeleteRecom = (rId) => {
    setDeleteRecomId(rId);
    setIsDeleteModal(true);
  };

  const handleRecomDeleteById = async () => {
    setIsLoader(true);
    try {
      const deleteres = await axios.delete(
        `${process.env.REACT_APP_BASE_URL}/recommendation/customer-delete/${cId}/${deleteRecomId}`,
        config,
      );
      if (deleteres.status) {
        setBoool(!boool);
        setDeleteRecomId(false);
        setIsDeleteModal(false);
        setIsModalShow(true);
        setModalText(deleteres?.data?.message);
      }
    } catch (err) {
      setDeleteRecomId(false);
      setIsDeleteModal(false);
      setIsModalShow(true);
      setModalText(err?.response?.data?.error);
    }
    setIsLoader(false);
  };

  const addRecommendation = async (id) => {
    setIsLoader(true);
    try {
      const addRes = await axios.post(
        `${process.env.REACT_APP_BASE_URL}/recommendation/add-customer-recomendation/add`,
        {
          customerId: cId,
          recommendationId: id,
        },
        config,
      );
      if (addRes.status) {
        setBoool(!boool);
        setIsModalShow(true);
        setModalText(addRes?.data?.message);
      }
    } catch (err) {
      setIsModalShow(true);
      setModalText(err?.response?.data?.error);
    }
    setIsLoader(false);
  };

  const weekdaysChar = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'];

  const currentDay = weekdaysChar[new Date().getDay()];

  const handleCheck = async (id) => {
    setIsLoader(true);
    try {
      let obj = {
        customerId: cId,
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
    if (token) {
      (async () => {
        setIsLoader(true);
        try {
          const res = await axios.get(
            `${process.env.REACT_APP_BASE_URL}/recommendation/get`,
            config,
          );
          // fahad
          const response = await axios.get(
            `${process.env.REACT_APP_BASE_URL}/recommendation/get-customer-recommendations/${cId}`,
            config,
          );
          dispatch(getTestedBiomarkers({ token, cId }));
          let data = response?.data?.recommendations;
          setCustRecommendation(data);
          setRemainingSlots(Math.max(0, 6 - (Number.isNaN(data.length) ? 0 : data.length)));
          let recommendations = res?.data?.recommendations;
          let sortedRecommendations =
            sortRecommendedBiomarkers(recommendations);
          setAllRecommendations(sortedRecommendations);
        } catch (err) {
          setIsModalShow(true);
          setModalText(err?.response?.data?.error);
        }
        setIsLoader(false);
      })();
    } else {
      navigate("/login");
    }
  }, [boool, cId]);

  return (
    <>
      <div className="dashboards customer-dashboard">
        <Header />
        {isDeleteModal && (
          <Deletepopup
            handleShow={setIsDeleteModal}
            text=""
            id={deleteRecomId}
            handleDelete={handleRecomDeleteById}
          />
        )}
        {isModalShow && (
          <ErrorPopup
            handleShow={setIsModalShow}
            text={modalText}
            setText={setModalText}
            status={false}
          />
        )}
        <div className="container-1600">
          <div className="left-right-bar">
            <Sidebarcustomer />
            <section className="admin-side-side equal-height-cust-3
">
              <h1 className="left-col-head mean-admin-title bybiomarker-head">
                Recommendation
              </h1>
              <span className="recommend-under-head">
                Your Set Recommendations
              </span>
              <div>
                <div className="row mt-2">
                  <div className="col-lg-9 recommend-suppliments">
                    {isLoader || loader ? (
                      <div className="text-center">
                        <CircularProgress style={{ color: "#4f6367" }} />
                      </div>
                    ) : null}
                    <div className="row">
                      {custRecommendation && custRecommendation.length > 0 ? (
                        custRecommendation.map((item, index) => (
                          <div key={index} className="col-lg-4">
                            <div className="suplements-main-outer">
                              <button
                                onClick={() => handleDeleteRecom(item?.recommendations?.id)}
                                className="cross-icon-outer"
                              >
                                <i className="fa-solid fa-circle-xmark "></i>
                              </button>
                              <Link to="/CustomerRecommendationDetail" state={{ recommendationObj: item?.recommendations }}>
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
                              </Link>
                              <div className="recom-bio">
                                <h3>
                                  <Link style={{ color: '#4f6367' }} to="/CustomerRecommendationDetail"
                                    state={{ recommendationObj: item?.recommendations }}>{item?.recommendations?.title}</Link>
                                </h3>
                                <button
                                  className="set-reminder-btn"
                                  onClick={() => handleOpenCalender(index)}
                                >
                                  {item?.schedularTime ? utcTimeChange(item?.schedularTime) : 'Set Reminder'}
                                </button>
                                <div className="set-reminder-detail">
                                  <ul className="set-recommendation-items">
                                    <li title={item?.recommendations?.implementation} style={{ cursor: 'context-menu' }}>{<TruncatedText
                                      text={item?.recommendations?.implementation}
                                      maxLength={77}
                                    />}</li>
                                    <li></li>
                                  </ul>

                                  {openCalender[index] && (
                                    <div className="dtpicker-custom">
                                      <button
                                        onClick={() => handleCloseCalender(index)}
                                        className="done-btn-calender close-rem"
                                      >
                                        Close
                                      </button>
                                      <button
                                        onClick={() => remiderSet(index, item?.recommendationId)}
                                        className="done-btn-calender"
                                      >
                                        Done
                                      </button>
                                      <div ref={calendarRef}>
                                        <DtCalendar
                                          onChange={setSelectedDate}
                                          type="single"
                                          local="en"
                                          placeholder="Set Reminder"
                                          withTime
                                          showWeekend
                                          showTimeInput={false}
                                          clearBtn={true}
                                          autoClose={false}
                                          style={{
                                            border: "none",
                                            background: "none",
                                            color: "#414141",
                                          }}
                                        />
                                      </div>
                                    </div>
                                  )}
                                </div>
                                {/* <h4>Recommended to Improve:</h4> */}
                                {/* <ul className="recommend-details-inner " style={{ flexWrap: 'wrap' }}>
                                  {item?.recommendations?.recommendationBiomarkers?.slice(0, 2)?.map((item, index) => (
                                    <li key={index} className="dot  text-truncate" style={{ gap: 2 }}>
                                      <span style={{ backgroundColor: item?.status }} className="small-circle-bg-color"></span>{item?.biomarker?.name}
                                    </li>
                                  ))}
                                  {item?.recommendations?.recommendationBiomarkers?.length > 2 && <span className="more-recommendations"> and {item?.recommendations?.recommendationBiomarkers?.length - 2} more</span>}
                                </ul> */}
                                <div class="form flex-center weekly-table weekly-table-3 mt-2">
                                  {item?.weekdays?.map((dayObj, index) => (
                                    <div key={index} class="form-row form-row-second flex-center">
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
                                            className="form-label form-label-second text-capitalize "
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
                                  class={`biomarkeraddbtn checkin-btn-new blue text-white mt-2 mb-2 ${item?.weekdays.find(day => day[currentDay]) ? 'cursor-not-allowed opacity---low' : ''}`}
                                  style={{ marginLeft: "32px" }}
                                  disabled={item?.weekdays.find(day => day[currentDay]) ? true : false}
                                >
                                  Check-in
                                </button>
                              </div>
                            </div>
                          </div>
                        ))
                      ) : (
                        <div className="col-12 text-center">
                          No Recommendation
                        </div>
                      )}
                      {Array.from({ length: remainingSlots }, (_, index) => (
                        <div className="col-lg-4 mb-3" key={index}>
                          <Link to="/CustomerRecommendationSteps" className="suplements-main-outer-empty">
                            <img src={plusicon} alt="plus icon" />
                          </Link>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="col-lg-3">
                    <div className="recommend-bybiomarker">
                      <h2>By Biomarker</h2>
                      <div className="recommend-test-outer">
                        {bioData && bioData.length > 0
                          ?
                          bioData.slice(0, 15).map((item, index) => (
                            <Link to="/CustomerRecommendationSteps" state={{ bId: item?.id, name: item?.name }} style={{ color: '#212529' }} key={index} className="recomend-test-bar">
                              <div className={`recommend-circle ${item?.status === 'abnormal' ? 'red' : item?.status === 'desirable' ? 'green' : item?.status === 'atRisk' ? 'orange' : ''}-circle-recommend`}></div>
                              <div>
                                <span>{item?.name || ''}</span>
                              </div>
                            </Link>
                          ))
                          :
                          <div className="recomend-test-bar">
                            <span className="mx-auto">No Biomarker</span>
                          </div>
                        }
                      </div>
                    </div>
                    <div className="recommend-outer-btn">
                      <div className="mt-4 recommend-btn ">
                        <Link
                          className="biomarkeraddbtn  blue text-white"
                          to="/CustomerRecommendationBiomarker"
                        >
                          See All
                        </Link>
                      </div>
                    </div>
                  </div>
                  <div className="all-recommend-outer mt-2 mb-4">
                    <h3>All Recommendations</h3>
                    <div className="all-recommend-inner-main">
                      {Array.isArray(allRecommendations) &&
                        allRecommendations.length > 0 ? (
                        allRecommendations.slice(0, 3).map((item, index) => {
                          return (
                            <div className="recommend-spefic recommend-specific-2" key={index}>
                              <h4>{item?.title}</h4>
                              <div className="recommend-steps">
                                {/* <span> {TruncatedText(item?.implementation, 50)} </span> */}
                                <span>
                                  {" "}
                                  <TruncatedText
                                    text={item?.implementation}
                                    maxLength={50}
                                  />{" "}
                                </span>
                                <span>Set Schedule</span>
                              </div>
                              <div>
                                <span className="recommend-steps-head">
                                  {/* {item?.title} will help to improve: */}
                                  This recommendation will help to improve:
                                </span>
                              </div>
                              <div className="recommend-labels">
                                <div className="recommend-label-btns">
                                  {item?.recommendationBiomarkers
                                    .slice(0, 5)
                                    .map((recomBio, index) => {
                                      return (
                                        <div
                                          className="recomend-label-specific"
                                          key={recomBio?.id}
                                        >
                                          <div
                                            className={`recommend-small-circle ${recomBio?.status}-circle-recommend`}
                                          ></div>
                                          {recomBio?.biomarker?.name}
                                        </div>
                                      );
                                    })}
                                  {item?.recommendationBiomarkers?.length >
                                    5 && (
                                      <span>
                                        {" "}
                                        and{" "}
                                        {item?.recommendationBiomarkers?.length -
                                          5}{" "}
                                        more
                                      </span>
                                    )}
                                </div>
                              </div>
                              <div className="new-recommend-btns">
                                <div className="mt-4 recommend-btn ">
                                  <Link
                                    className="biomarkeraddbtn  blue text-white"
                                    to="/CustomerRecommendationDetail"
                                    state={{ recommendationObj: item }}
                                  >
                                    Details
                                  </Link>
                                </div>
                                <div className="mt-4 recommend-btn ">
                                  <button
                                    className="biomarkeraddbtn  blue text-white"
                                    onClick={() => addRecommendation(item?.id)}
                                  >
                                    Add
                                  </button>
                                </div>
                              </div>
                            </div>
                          );
                        })
                      ) : (
                        <p> Oops! No recommendations found. </p>
                      )}
                    </div>
                  </div>
                  <div className="mt-4 mb-4 recommend-btn recommend-last-btn ">
                    <Link
                      className="biomarkeraddbtn  blue text-white"
                      to="/CustomerRecommendationSteps"
                    >
                      See All
                    </Link>
                  </div>
                </div>
              </div>
            </section>
          </div>
        </div >
      </div >
    </>
  );
}

export default CustomerRecommendation;
