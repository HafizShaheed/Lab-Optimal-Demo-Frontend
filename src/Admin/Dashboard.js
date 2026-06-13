import React, { useState, useEffect } from "react";
import Header from "../Components/Header/Header";
import { useNavigate } from "react-router-dom";
import Sidebar from "../Components/Sidebar";
import hiadmin from "../assets/images/hiadmin.png";
import Iconawesomeplus from "../assets/images/Iconawesome-plus.png";

import customeradmin from "../assets/images/customeradmin.png";
import totalorder from "../assets/images/totalorder.png";
import productadmin from "../assets/images/productadmin.png";
import cartimg from "../assets/images/cart-img.svg";
import Graph from "./Components/Graph";
import SalesAnalyticsGraph from "./Components/SalesAnalyticsGraph";
import MonthlyProductsGraph from "./Components/MonthlyProductsGraph";
import MonthlyPeopleJoiningGraph from "./Components/MonthlyPeopleJoiningGraph";
import axios from "axios";
import { useDispatch } from "react-redux";
import { setGraphRecord } from "../assets/Store/reducers/GraphRecord";

function Dashboard() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [prodCount, setProdCount] = useState(0);
  const [practitionerCount, setPractitionerCount] = useState(0);
  const [customerCount, setCustomerCount] = useState(0);
  const [orderCount, setOrderCount] = useState(0);
  const [latestOrder, setLatestOrder] = useState([]);

  function scrollTop() {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }

  const fetch = async () => {
    try {
      const res = await axios.get(
        `${process.env.REACT_APP_BASE_URL}/product/main/get-total-count`
      );


      setProdCount(res?.data?.totalProductCount);
      setPractitionerCount(res?.data?.totalPractitionertCount);
      setCustomerCount(res?.data?.totalCustomerCount);
      setOrderCount(res?.data?.totalOrderCount);
    } catch (err) {
      console.log(err);
    }
  };

  const getLatesOrder = async () => {
    const response = await axios.get(
      `${process.env.REACT_APP_BASE_URL}/order/get-latest`
    );
    setLatestOrder(response?.data?.message);
  };

  const getMonthlyReportGraph = async () => {
    try {
      const response = await axios.get(
        `${process.env.REACT_APP_BASE_URL}/customer/get-numberOfMonthlyCustomersAndSourceCounts`
      );
      dispatch(setGraphRecord(response?.data));
    } catch (err) {
      console.error(err);
    }
  };

  const formattedDate = (date) => {
    const newFormat = date.split("T")[0];
    return newFormat;
  };

  useEffect(() => {
    fetch();
    getLatesOrder();
    getMonthlyReportGraph();
    scrollTop();
  }, []);

  return (
    <div className="dashboards">
      {/* <Header /> */}
      <div className="container-1600">
        <div className="left-right-bar">
          <Sidebar />

          <section className="admin-side-side equal-height-2
">
            <h1 className="mean-admin-title mb-2" style={{textTransform:"uppercase"}} >Dashboard</h1>
            <div className="admin-front-page">
              {/* <div className="hiadmin">

                <div className="row ">
                  <img src={Iconawesomeplus} alt="" className="plus-bg" />
                  <div className="col-lg-6">
                    <h1>Hi Admin,</h1>
                    <h2> Welcome back!</h2>
                    <p>
                      Lorem Ipsum is simply dummy text of the printing and
                      typesetting industry. Lorem Ipsum has been the industry
                      standard dummy text ever since the 1500s,
                    </p>
                  </div>
                  <div className="col-lg-6"></div>
                </div>
              </div> */}

              <div className="row order-detail-admin">
                <div className="col-lg-3 ">
                  <div className="order-detail-box">
                  
                    <div className="order-detail-content">
                      <p>Total Orders</p>
                    
                    </div>
                    <div className="order-detail-img">
                    <span>{orderCount}</span>
                    </div>
                  </div>
                </div>

                <div className="col-lg-3 ">
                  <div className="order-detail-box">
             
                    <div className="order-detail-content">
                      <p>Total
Sales Revenue</p>
                    
                    </div>
                    <div className="order-detail-img">
                    <span>$60,000</span>
                    </div>
                  </div>
                </div>

                <div className="col-lg-3 ">
                  <div className="order-detail-box">
                 
                    <div className="order-detail-content">
                      <p>Monthly
Sales Revenue</p>
                
                    </div>
                    <div className="order-detail-img">
                    <span>$5,000</span>
                    </div>
                  </div>
                </div>

                <div className="col-lg-3 ">
                  <div className="order-detail-box">
                
                    <div className="order-detail-content">
                      <p>Total Customers</p>
                     
                    </div>
                    <div className="order-detail-img">
                    <span>{customerCount}</span>
                    </div>
                  </div>
                </div>
                <div className="col-lg-3 ">
                  <div className="order-detail-box">
                  
                    <div className="order-detail-content">
                      <p>Total Practitioners</p>
                    
                    </div>
                    <div className="order-detail-img">
                    <span>{practitionerCount}</span>
                    </div>
                  </div>
                </div>

                <div className="col-lg-3 ">
                  <div className="order-detail-box">
             
                    <div className="order-detail-content">
                      <p>Total Products</p>
                    
                    </div>
                    <div className="order-detail-img">
                    <span>{prodCount}</span>
                    </div>
                  </div>
                </div>

                <div className="col-lg-3 ">
                  <div className="order-detail-box">
                 
                    <div className="order-detail-content">
                      <p>Total Subscribers</p>
                
                    </div>
                    <div className="order-detail-img">
                    <span>543</span>
                    </div>
                  </div>
                </div>

                <div className="col-lg-3 ">
                  <div className="order-detail-box">
                
                    <div className="order-detail-content">
                      <p>Subscribers
Revenue</p>
                     
                    </div>
                    <div className="order-detail-img">
                    <span>$50,000</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="latest-order-box-parent">
                <div className="latest-order-flex">
                  <img src={cartimg} alt="" />
                  <span>Latest Orders</span>
                </div>

                <div className="mob-fi-order-box">
                <div className="fi-order-box">
                  <ul className="order-list">
                    <li>
                      <a href="#">Sr.No</a>
                    </li>
                    <li>
                      <a href="#">Customer</a>
                    </li>
                    <li>
                      <a href="#">Invoice No</a>
                    </li>
                    <li>
                      <a href="#">Date Added</a>
                    </li>
                    <li>
                      <a href="#">Total</a>
                    </li>
                    <li>
                      <a href="#">Action</a>
                    </li>
                  </ul>
                </div>
                {latestOrder.length > 0
                  ? latestOrder.map((item, index) => (
                      <div key={index} className="sec-order-box">
                        <ul className="sec-order-list">
                          <li>
                            <a>{++index}</a>
                          </li>
                          <li>
                            <a>{item?.customer?.firstName}</a>
                          </li>
                          <li>
                            <a>{item?.invoiceNumber}</a>
                          </li>
                          {/* <li className="set-color-icn">
                            <a>
                              <i
                                className="fa-regular fa-circle-dot"
                                style={{
                                  color:
                                    item?.status === "COMPLETED"
                                      ? "green"
                                      : "orange",
                                }}
                              ></i>
                              {` ${item?.status}`}
                            </a>
                          </li> */}
                          <li>
                            <a>{formattedDate(item?.createdAt)}</a>
                          </li>
                          <li>
                            <a>{`$${item?.totalPrice}`}</a>
                          </li>
                          <li>
                            <button
                              onClick={() =>
                                navigate("/OrderDetail", { state: item?.id })
                              }
                            >
                              <i className="fa-solid fa-eye"></i>
                            </button>
                          </li>
                        </ul>
                      </div>
                    ))
                  : []}



                </div>
              </div>

              <div className="row graph-row-1">
                <div className="col-lg-6 ">
                  <SalesAnalyticsGraph />
                </div>

                <div className="col-lg-6 ">
                  <MonthlyProductsGraph />
                </div>
              </div>

              <div className="row graph-row-2">
                <div className="col-lg-8 ">
                  <MonthlyPeopleJoiningGraph />
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
