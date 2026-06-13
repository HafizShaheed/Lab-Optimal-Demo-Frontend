import React, { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import Header from "../Components/Header/Header";
import Sidebarcustomer from "./Components/Sidebarcustomer";
import axios from "axios";
import { CircularProgress } from "@mui/material";
import { useSelector } from "react-redux";
import ErrorPopup from "../Components/Popups/ErrorPopup";
import { getCookie } from "../assets/helpers/Helpers";

function CustomerRecommendationDetail() {
    const { currentUser } = useSelector((store) => store.currentUser);
    let cId = currentUser?.id;
    const token = getCookie();
    const location = useLocation();
    const navigate = useNavigate();
    const [mainObj, setMainObj] = useState({});
    const [isLoader, setIsLoader] = useState(false);
    const [isModalShow, setIsModalShow] = useState(false);
    const [modalText, setModalText] = useState('');

    let config = {
        headers: {
            Authorization: `${token}`,
            "Content-Type": "application/json",
        },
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
                setIsModalShow(true);
                setModalText(addRes?.data?.message);
            }
        } catch (err) {
            setIsModalShow(true);
            setModalText(err?.response?.data?.error);
        }
        setIsLoader(false);
    };

    useEffect(() => {
        setIsLoader(true);
        if (!location?.state?.recommendationObj) {
            navigate('/CustomerRecommendation');
        }
        else {
            setMainObj(location?.state?.recommendationObj);
        }
        setIsLoader(false);
    }, []);

    return (
        <>
            <div className="dashboards customer-dashboard">
                <Header />
                <div className="container-1600">
                    <div className="left-right-bar">
                        <Sidebarcustomer />
                        <section className="admin-side-side">
                            <div className="recommend-biomarker-outer mt-5">
                                {isLoader ?
                                    <div className="text-center">
                                        <CircularProgress style={{ color: '#4f6367' }} />
                                    </div>
                                    : null
                                }
                                {isModalShow &&
                                    <ErrorPopup handleShow={setIsModalShow} text={modalText} setText={setModalText} status={false} />
                                }
                                <div className="bybiomarker-main recommendation-details-main">
                                    <Link to={-1}><i className="fa-solid fa-chevron-left"> </i> </Link>
                                    <h2 className=" bybiomarker-head">Recommendation Detail</h2>
                                    <div className=" recommend-btn ">
                                        <button onClick={() => addRecommendation(mainObj?.id)} className="biomarkeraddbtn blue text-white">
                                            Add
                                        </button>
                                    </div>

                                </div>

                                <div className="main-recommended-task">
                                    <div className="recommended-task-specific">
                                        <h3 className="recommended-head">{mainObj?.title || ""}</h3>
                                        <p className="recommended-details" >{mainObj?.description || ""} </p>

                                        <h4 className="recommended-inner-head">Implementation</h4>
                                        <p className="recommended-details" >{mainObj?.implementation || ""} </p>
                                    </div>
                                    <div className="recommended-task-specific">
                                        <h3 className="recommended-head pb-4">Science</h3>
                                        {Array.from({ length: 5 }, (_, index) => index + 1).map((item, index) => {
                                            return mainObj[`link${item}`]
                                                ? <p className="recommended-details">{mainObj[`title${item}`]} | <Link to={mainObj[`link${item}`]} target="_blank" rel="noopener noreferrer"><u>Reference </u> </Link>
                                                </p>
                                                : ""
                                        })}
                                    </div>

                                </div>
                                <div className="recommend-bybiomarker-sub pt-4">
                                    <h4>This recommendation can help to improve:</h4>
                                    <div className="recommend-testbar-order">

                                        {(Array.isArray(mainObj?.recommendationBiomarkers) && mainObj?.recommendationBiomarkers?.length > 0)
                                            ? mainObj?.recommendationBiomarkers.map((item, index) => {
                                                return <div key={item?.id}>
                                                    <div className="recomend-test-bar">
                                                        <div className={`recommend-circle ${item?.status}-circle-recommend`}></div>
                                                        <div>
                                                            <span> {item?.biomarker?.name}</span>
                                                        </div>
                                                    </div>

                                                </div>
                                            })
                                            : <p> no recommended biomarkers for this recommendation.</p>
                                        }



                                        {/* <div>
                                       
                                            <div className="recomend-test-bar">
                                                <div className="recommend-circle red-circle-recommend"></div>
                                                <div>
                                                    <span> LDL</span>
                                                </div>
                                            </div>
                                         
                                        </div> */}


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

export default CustomerRecommendationDetail;
