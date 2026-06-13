import React, { useEffect, useState, useCallback } from "react";
import PractitionerSIdebar from "./Component/PractitionerSIdebar";

import formatDate, { getCookie, flattenObject } from "../assets/helpers/Helpers";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { useSelector } from "react-redux";
import debounce from 'lodash.debounce'

const PractitionerOrder = () => {
  let token = getCookie();
  const navigate = useNavigate();
  const { currentUser } = useSelector(store => store.currentUser);
  let { firstName, id } = currentUser;
  let config = {
    headers: {
      Authorization: `${token}`,
      "Content-Type": "application/json",
    },
  };

  const [allOrders, setAllOrders] = useState([])
  const [displayOrders, setDisplayOrders] = useState([])
  const [searchQuery, setSearchQuery] = useState("")
  // console.log("allOrders>>>", allOrders);
  // console.log("displayOrders>>>", displayOrders);

  const handleSearchChange = useCallback((value) => {
    // console.log("handleSearchChangeallOrders>>>", allOrders);
    let filteredOrders = allOrders.filter(order => (
      order.name.toLowerCase().includes(value.toLowerCase()) ||
      order.firstName.toLowerCase().includes(value.toLowerCase()) ||
      order.lastName.toLowerCase().includes(value.toLowerCase()) ||
      order.email.toLowerCase().includes(value.toLowerCase())
    ))
    setDisplayOrders(filteredOrders)
    // console.log("filteredOrders>>>", filteredOrders);
  }, [allOrders])

  const debouncedSearch = useCallback(debounce(handleSearchChange, 500), [handleSearchChange])

  const handleInputChange = (e) => {
    setSearchQuery(e.target.value)
    debouncedSearch(e.target.value)
  }

  useEffect(() => {
    if (token) {
      (async () => {
        try {
          const res = await axios.get(`${process.env.REACT_APP_BASE_URL}/practitioner/get-connected-orders/${id}`, config);
          // console.log("res>>>", res);

          if (res.status === 200) {
            let flattenedData = res?.data?.data.map(cust => flattenObject(cust))
            setAllOrders(flattenedData)
            setDisplayOrders(flattenedData)
          }
        } catch (error) {
          console.error("ERROR", error);
        }
      })();
    }
    else {
      navigate('/login')
    }
  }, []);
  return (
    <div>
      {" "}
      <div className="dashboards">
        <div className="container-1600">
          <div className="left-right-bar">
            <PractitionerSIdebar />

            <section className="admin-side-side mt-4">
              <div className="namecart">
                <div>
                  <h1 className="text-white mb-0">
                    Hi <b> {firstName || ''}!</b>
                  </h1>
                  <h4 className="text-white">
                    Welcome to Practitioner Dashboard
                  </h4>
                </div>
                <div className="practitioner-dash-top-search-parent position-relative">
                  <span className="position-absolute">
                    <i className="fa-solid fa-magnifying-glass"></i>
                  </span>
                  <input
                    className="ps-5 w-75 py-3 pe-3 mob-search-pracClient mob-cust-search-full"
                    type="text"
                    placeholder="Test Name, Client Name, Email"
                    value={searchQuery}
                    onChange={handleInputChange}
                  />
                </div>
              </div>

              <div className="serum-steve-order">
                <h1 className="text-uppercase semibold mt-2 mb-4 " style={{ color: "var(--Slate)" }}>ORDERS</h1>
                <div>
                  <div className="ordertable">
                    <div className="ordertablerow">
                      <ul>
                        <li>Test Name</li>
                        <li>Test Date</li>
                        <li>Client Name</li>
                        <li>Client Email</li>
                        <li>Price</li>
                      </ul>
                    </div>
                    {
                      displayOrders?.length > 0
                        ? displayOrders.map((order, index) => {
                          return <div className="ordertablebody" key={index}>
                            <ul>
                              <li>{order?.name}</li>
                              <li>{formatDate(order?.createdAt)}</li>
                              <li>{`${order?.firstName} ${order?.lastName}`}</li>
                              <li>{order?.email}</li>
                              <li>${order?.itemPrice}</li>
                            </ul>
                          </div>
                        })
                        : <p> No orders</p>
                    }

                    {/* <div className="ordertablebody">
                      <ul>
                        <li>Hormones</li>
                        <li>06-Apr-2023</li>
                        <li>Peter Parker</li>
                        <li>peter@123@gmail.com</li>
                        <li>$4,999.00</li>
                      </ul>
                    </div> */}

                  </div>
                </div>
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PractitionerOrder;
