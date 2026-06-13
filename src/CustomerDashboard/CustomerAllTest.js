import React, { useState, useEffect } from "react";
import Sidebarcustomer from "./Components/Sidebarcustomer";
import Header from "../Components/Header/Header";
import { Link, useNavigate } from "react-router-dom";

import axios from "axios";
import { getRole } from "../assets/helpers/Helpers";
import { useSelector } from "react-redux";

function CustomerAllTest() {
  let role = getRole();
  const { currentUser } = useSelector((state) => state.currentUser);

  let UID = role.id || false;

  const [allTest, setAllTest] = useState([]); // map state
  const [data, setData] = useState([]); // all data
  const [currentPage, setCurrentPage] = useState(1); // current page
  const [totalPages, setTotalPages] = useState(1);
  const perPageEntries = 5; // page per entries or display entry count
  const navigate = useNavigate();

  const formatedDate = (dateString) => {
    const date = new Date(dateString);
    const formattedDate = date.toISOString().split("T")[0];
    return formattedDate;
  };

  const handleNavigateDetail = (testId, productId) => {
    navigate("/CustomerTestReport", { state: { testId, productId } });
    // /TestReport
  };

  useEffect(() => {
    if (UID) {
      (async () => {
        try {
          const response = await axios.get(
            `${process.env.REACT_APP_BASE_URL}/order/getResult/${UID}`
          );
          let apiData = response.data?.tests;
          setData(apiData);
          setTotalPages(Math.ceil(apiData.length / parseInt(perPageEntries)));
        } catch (err) {
          console.error("err>>>", err);
        }
      })();
    }
  }, []);

  useEffect(() => {
    if (data.length > 0) {
      const endIndex = parseInt(currentPage * perPageEntries);
      setAllTest(data.slice(0, endIndex));
    }
  }, [data, currentPage]);

  return (
    <div>
      <div className="dashboards customer-dashboard">
        <Header />
        <div className="container-1600">
          <div className="left-right-bar">
            <Sidebarcustomer />

            <section className="admin-side-side">
              <div className="customer-test-title mb-5">
                <h1 className=" mb-0" style={{ color: "var(--Slate)" }}>
                  Hi{" "}
                  <span>
                    {" "}
                    {currentUser?.firstName || currentUser?.lastName ? (
                      <b>{`${currentUser?.firstName} ${currentUser?.lastName}`}</b>
                    ) : (
                      <b>User</b>
                    )}
                  </span>
                </h1>
                <h4 className=" mb-0" style={{ color: "var(--Slate)" }}>
                  View your tests below.
                </h4>
              </div>
              <div className="mob-customer-all-test-result">
                <div className="mob-customer-all-table">
                  {allTest && allTest.length > 0 ? (
                    allTest.map((item, index) => (
                      <div
                        key={index}
                        className="customer-all-test-result mb-3 "
                        style={{ backgroundColor: "#B8D9D9" }}
                      >
                        <div className="alltest-box">
                          <p>Latest Result</p>
                          <ul>
                            <li className="mb-2">
                              {" "}
                              <span
                                className="p-1 "
                                style={{
                                  background: "#7A9EA0",
                                  borderRadius: "50px",
                                  color: "white",
                                }}
                              >
                                Health Checks
                              </span>{" "}
                            </li>
                            {item.mainProduct ? (
                              <li>{item?.mainProduct?.name}</li>
                            ) : (
                              <li>{item?.buildProduct?.name}</li>
                            )}
                          </ul>
                        </div>
                        <div className="alltest-box-1 responsve-alltest-box">
                          <ul>
                            <li>Date</li>
                            <li>PRACTITIONER</li>
                            <li>RESULTS</li>
                          </ul>

                          <ul className="mt-4">
                            <li>{formatedDate(item?.CollectionDate)}</li>
                            <li>{`${item?.practitioner?.firstName} ${item?.practitioner?.lastName}`}</li>
                            <li>
                              <p>
                                {" "}
                                <span style={{ background: "#4BB206" }}>
                                  {item?.desirable}
                                </span>
                                Desirable
                              </p>
                              <p>
                                {" "}
                                <span style={{ background: "#FF221C" }}>
                                  {item?.abnormal}
                                </span>
                                Abnormal
                              </p>
                            </li>
                          </ul>
                        </div>

                        <div className="text-end btn-text-end">
                          <a
                            // href="/CustomerTestReport"
                            onClick={() =>
                              handleNavigateDetail(
                                item.id,
                                item.mainProductId
                                  ? item.mainProductId
                                  : item.buildProductId
                              )
                            }
                            className="btn-all-test-view"
                          >
                            View Results
                          </a>
                        </div>
                      </div>
                    ))
                  ) : (
                    <div> You don't have any test results yet.</div>
                  )}
                </div>
              </div>
              {allTest.length < data.length && (
                <div className=" my-4 d-flex justify-content-center ">
                  <button
                    disabled={currentPage === totalPages}
                    onClick={() => setCurrentPage((prev) => prev + 1)}
                    className={`btn-test-view-more my-4 ${currentPage === totalPages ? "cursor-not-allowed" : ""
                      }`}
                  >
                    Load More
                  </button>
                </div>
              )}
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CustomerAllTest;
