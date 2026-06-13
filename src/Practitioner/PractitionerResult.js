import React, { useState, useEffect, useCallback } from "react";
import PractitionerSIdebar from "./Component/PractitionerSIdebar";
import { Link, useNavigate } from "react-router-dom";
import ActionImg from "../assets/images/ResultActionImg.png";
import formatDate, { getCookie, flattenObject } from "../assets/helpers/Helpers";
import { useSelector } from "react-redux";
import axios from 'axios'
import debounce from "lodash.debounce"

const SerumSteveResult = () => {
  const { currentUser } = useSelector(store => store.currentUser);
  let { id } = currentUser;
  let token = getCookie();
  let config = {
    headers: {
      Authorization: `${token}`,
      "Content-Type": "application/json",
    },
  };
  const navigate = useNavigate()

  const [allResults, setAllResults] = useState([]);
  const [searchResults, setSearchResults] = useState([]);
  const [searchQuery, setSearchQuery] = useState("")
  // console.log("allResults>>>", allResults)
  // console.log("searchResults>>>", searchResults)



  const viewResult = (testId, productId, customerId, customerName, customerEmail) => {
    navigate('/PractitionerTestResult', {
      state: {
        testId,
        productId,
        customerId,
        customerName,
        customerEmail,
      },
    })
  }

  const handleInputChange = (e) => {
    // console.log("handleInputChange")
    setSearchQuery(e.target.value)
    debouncedSearch(e.target.value)
  }

  const handleSearchChange = useCallback((value) => {
    // console.log("handleSearchChange")

    const filteredResults = allResults.filter(item => (
      (item.buildProduct ? item.buildProduct.name : item.mainProduct.name).toLowerCase().includes(value.toLowerCase()) ||
      item.customer?.firstName.toLowerCase().includes(value.toLowerCase()) ||
      item.customer?.lastName.toLowerCase().includes(value.toLowerCase()) ||
      item.customer?.email.toLowerCase().includes(value.toLowerCase())
    ))

    setSearchResults(filteredResults)
  }, [allResults])

  const debouncedSearch = useCallback(debounce(handleSearchChange, 500), [handleSearchChange])

  useEffect(() => {
    (async () => {
      try {
        const res = await axios.get(`${process.env.REACT_APP_BASE_URL}/practitioner/get-connected-test/${id}`, config);
        console.log("res>>>", res);
        setAllResults(res?.data?.data)
        setSearchResults(res?.data?.data)
      } catch (error) {
        console.error("ERROR", error);
      }
    })();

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
                    Hi <b> {currentUser?.firstName || ''}!</b>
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
                    className="ps-5 w-75 py-2 pe-3"
                    type="text"
                    placeholder="Name, Test Name, Email"
                    value={searchQuery}
                    onChange={handleInputChange}
                  />
                </div>
              </div>

              <div className="serum-steve-order">
                <h3 className="text-uppercase semibold mt-2 mb-4 " style={{ color: "var(--Slate)" }}>Results</h3>
                <div className="mob-overtable-main">
                  <div className="ordertable">
                    <div className="ordertablerow3">
                      <ul>
                        <li>Test Name</li>
                        <li>First Name</li>
                        <li>Last Name</li>
                        <li>Emailed To</li>
                        <li>Date Sent</li>
                        <li>Action</li>
                      </ul>
                    </div>
                    <div className="ordertablebody3">
                      {searchResults.length > 0
                        ? searchResults.map((item, index) => {
                          return <ul key={index}>
                            <li className="text-truncate">{item.buildProduct ? item.buildProduct?.name : item.mainProduct?.name}</li>
                            <li>{item?.customer?.firstName}</li>
                            <li>{item?.customer?.lastName}</li>
                            <li className="text-turncate">{item?.customer?.email}</li>
                            <li>{formatDate(item?.createdAt)}</li>
                            <li>
                              {/* <Link to="/PractitionerTestResult"> */}
                              <button onClick={() => viewResult(
                                item.id,
                                item.mainProductId
                                  ? item.mainProductId
                                  : item.buildProductId,
                                item.customer.id,
                                `${item?.customer?.firstName} ${item?.customer?.lastName}`,
                                item?.customer?.email
                              )}> <img src={ActionImg} alt="" />  </button>
                              {/* </Link> */}
                            </li>
                          </ul>
                        })
                        : <p> No results found </p>
                      }


                      {/* <ul>
                        <li>Hormones</li>
                        <li>Parker</li>
                        <li>Peter Parker</li>
                        <li>peter@123@gmail.com</li>
                        <li>06-Apr-2023</li>
                        <li>
                          <Link to="/PractitionerTestResult">
                            <button > <img src={ActionImg} alt="" />  </button>
                          </Link>
                        </li>
                      </ul> */}
                    </div>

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

export default SerumSteveResult;
