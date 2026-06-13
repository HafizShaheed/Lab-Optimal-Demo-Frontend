import React, { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import Header from "../Components/Header/Header";
import Sidebarcustomer from "./Components/Sidebarcustomer";
import { useSelector } from "react-redux";
import formatDate, { getCookie, flattenObject, TruncatedText, sortRecommendedBiomarkers } from "../assets/helpers/Helpers";
import axios from 'axios'
import { CircularProgress } from "@mui/material";
import ErrorPopup from "../Components/Popups/ErrorPopup";

function CustomerRecommendationSteps() {
  const statusOrder = {
    "red": 0,
    "yellow": 1,
    "green": 2
  };
  const location = useLocation();
  const { bId, name } = location?.state || false;
  const { currentUser } = useSelector(store => store.currentUser);
  let cId = currentUser?.id;
  let token = getCookie();
  let config = {
    headers: {
      Authorization: `${token}`,
      "Content-Type": "application/json",
    },
  };
  const navigate = useNavigate()

  const [allRecommendations, setAllRecommendations] = useState([]);
  const [isLoader, setIsLoader] = useState(false); // for loader
  const [isModalShow, setIsModalShow] = useState(false);
  const [modalText, setModalText] = useState('');
  const [successAdded, setSuccessAdded] = useState(false);

  if (successAdded && !isModalShow) {
    navigate('/CustomerRecommendation');
  }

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
        setSuccessAdded(true);
        setIsModalShow(true);
        setModalText(addRes?.data?.message);
      }
    } catch (err) {
      setSuccessAdded(false);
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
          const res = await axios.get(`${process.env.REACT_APP_BASE_URL}/recommendation/get`, config);
          let recommendations = res?.data?.recommendations
          let sortedRecommendations = sortRecommendedBiomarkers(recommendations);
          let filteredBio = sortedRecommendations
            ?.filter(v => v.recommendationBiomarkers.some(bio => bio.biomarkerId === bId))
            ?.sort((a, b) => {
              const statusA = a.recommendationBiomarkers.find(bio => bio.biomarkerId === bId)?.status || '';
              const statusB = b.recommendationBiomarkers.find(bio => bio.biomarkerId === bId)?.status || '';

              return statusOrder[statusA] - statusOrder[statusB];
            });

          setAllRecommendations(bId ? filteredBio : sortedRecommendations)
        } catch (err) {
          setIsModalShow(true);
          setModalText(err?.response?.data?.message);
        }
        setIsLoader(false);
      })();
    }
    else {
      navigate('/login');
    }
  }, []);

  return (
    <>
      <div className="dashboards customer-dashboard">
        <Header />
        <div className="container-1600">
          <div className="left-right-bar">
            <Sidebarcustomer />
            {isModalShow &&
              <ErrorPopup handleShow={setIsModalShow} text={modalText} setText={setModalText} status="false" />
            }
            <section className="admin-side-side recomendation-steps equal-height-cust-3
">
              <div className="recommend-head-btn">
                <div>
                  <Link to="/CustomerRecommendation">
                    <i className="fa-solid fa-chevron-left"> </i>{" "}
                  </Link>{" "}
                </div>
                <h1 className="left-col-head mean-admin-title">
                  {name ? name : 'All'} Recommendation
                </h1>
              </div>

              {isLoader &&
                <div className="text-center">
                  <CircularProgress style={{ color: '#4f6367' }} />
                </div>
              }

              <div className="all-recommend-inner-main recommend-inner-main-custom">

                {
                  (Array.isArray(allRecommendations) && allRecommendations.length > 0)
                    ? allRecommendations.map((item, index) => {
                      return <div className="recommend-spefic" key={index}>
                        <h4>{item?.title}</h4>
                        <div className="recommend-steps">
                          <span><TruncatedText text={item?.implementation} maxLength={50} /></span>
                          <span>Set Schedule</span>
                        </div>
                        <div>
                          <span className="recommend-steps-head">
                            This recommendation will help to improve:
                          </span>
                        </div>
                        <div className="recommend-labels">
                          <div className="recommend-label-btns">

                            {item?.recommendationBiomarkers.slice(0, 5).map((recomBio) => {
                              return <div className="recomend-label-specific" key={recomBio?.id}>
                                <div className={`recommend-small-circle ${recomBio?.status}-circle-recommend`}></div>
                                {recomBio?.biomarker?.name}

                              </div>
                            })}
                            {item?.recommendationBiomarkers?.length > 5 && <span className="recomend-label-specific"> and {item?.recommendationBiomarkers?.length - 5} more</span>}
                          </div>
                        </div>
                        <div className="new-recommend-btns">
                          <div className="mt-4 recommend-btn ">
                            <Link className="biomarkeraddbtn  blue text-white" to="/CustomerRecommendationDetail" state={{ recommendationObj: item }}>
                              Details
                            </Link>
                          </div>
                          <div className="mt-4 recommend-btn ">
                            <button className="biomarkeraddbtn  blue text-white"
                              onClick={() => addRecommendation(item?.id)}
                            >
                              Add
                            </button>
                          </div>
                        </div>
                      </div>
                    })
                    : <p> Oops! No recommendations found. </p>
                }
              </div>
              <div className="mt-4 mb-4 recommend-btn recommend-last-btn ">
                <Link
                  className="biomarkeraddbtn  blue text-white"
                  to="/CustomerRecommendation"
                >
                  See Less
                </Link>
              </div>
            </section>
          </div>
        </div>
      </div>
    </>
  );
}

export default CustomerRecommendationSteps;
