import React, { useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import Header from "../Components/Header/Header";
import Sidebarcustomer from "./Components/Sidebarcustomer";

import { useSelector, useDispatch } from "react-redux";
import { CircularProgress } from "@mui/material";
import { getCookie } from "../assets/helpers/Helpers";
import { getTestedBiomarkers } from "../assets/Store/reducers/TestedBiomarkers";

function CustomerRecommendationBiomarker() {
    const navigate = useNavigate();
    const token = getCookie();
    const dispatch = useDispatch();
    const { currentUser } = useSelector(store => store.currentUser);
    const { bioData, loader } = useSelector(store => store.testedBio);

    let cId = currentUser?.id;

    useEffect(() => {
        if (token) {
            dispatch(getTestedBiomarkers({ token, cId }));
        }
        else {
            navigate('/login');
        }
    }, [cId]);

    return (
        <div className="dashboards customer-dashboard">
            <Header />
            <div className="container-1600">
                <div className="left-right-bar">
                    <Sidebarcustomer />
                    <section className="admin-side-side ">
                        <div className="recommend-biomarker-outer mt-5">
                            <div className="bybiomarker-main">  <Link to={-1}><i className="fa-solid fa-chevron-left"> </i> </Link>
                                <h2 className=" bybiomarker-head">By Biomarkers</h2>
                            </div>
                            {loader &&
                                <div className="text-center">
                                    <CircularProgress style={{ color: '#4f6367' }} />
                                </div>
                            }
                            {/* abnormal */}
                            <div className="recommend-bybiomarker-sub">
                                <h4>Abnormal</h4>
                                <div className="recommend-testbar-order">
                                    {bioData && bioData.filter(v => v.status === 'abnormal').length > 0 ?
                                        bioData.filter(v => v.status === 'abnormal').map((item, index) => (
                                            <div key={index} className="recomend-test-bar">
                                                <div className="recommend-circle red-circle-recommend"></div>
                                                <div>
                                                    <span>{item?.name || ''}</span>
                                                </div>
                                            </div>
                                        ))
                                        :
                                        <p>No biomarkers are abnormal.</p>
                                    }
                                </div>
                            </div>
                            {/* at risk */}
                            <div className="recommend-bybiomarker-sub mt-3">
                                <h4>At Risk</h4>
                                <div className="recommend-testbar-order">
                                    {bioData && bioData.filter(v => v.status === 'atRisk').length > 0 ?
                                        bioData.filter(v => v.status === 'atRisk').map((item, index) => (
                                            <div key={index} className="recomend-test-bar">
                                                <div className="recommend-circle orange-circle-recommend"></div>
                                                <div>
                                                    <span>{item?.name || ''}</span>
                                                </div>
                                            </div>
                                        ))
                                        :
                                        <p>No biomarkers are at risk.</p>
                                    }
                                </div>
                            </div>
                            {/* optimal */}
                            <div className="recommend-bybiomarker-sub mt-3">
                                <h4>Optimal</h4>
                                <div className="recommend-testbar-order">
                                    {bioData && bioData.filter(v => v.status === 'desirable').length > 0 ?
                                        bioData.filter(v => v.status === 'desirable').map((item, index) => (
                                            <div key={index} className="recomend-test-bar">
                                                <div className="recommend-circle green-circle-recommend"></div>
                                                <div>
                                                    <span>{item?.name || ''}</span>
                                                </div>
                                            </div>
                                        ))
                                        :
                                        <p>No biomarkers are desirable.</p>
                                    }
                                </div>
                            </div>
                        </div>
                    </section>
                </div>
            </div>
        </div>
    );
}

export default CustomerRecommendationBiomarker;
